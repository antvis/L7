import { Model } from '@luma.gl/engine';
import { Buffer, type RenderPass } from '@luma.gl/core';
import type { Viewport, WebMercatorViewport } from '../../engine';
import type { DataTable } from '../../source';
import { assert } from '../../utils/assert';
import type { Layer, LayerContext, PickInfo, PickableLayerOptions } from '../layer';
import {
  extractPositions,
  readPaths,
  OVER_BLEND,
  projectionUniforms,
  PROJECT_GLSL,
  resolveAccessor,
  resolveColors,
  resolveFloats,
  resolveLayerId,
  resolveOpacity,
  resolvePickable,
  resolveVisible,
  type AccessorValue,
  type ColorValue,
} from '../utils';
import { parseColor } from '../../utils/color';
import { buildTextAtlas, centeredBaseline, totalAdvance } from './atlas';
import { ResourceTracker } from '../utils/resource-tracker';
import { pickSymbol, placeSymbols, wrapText, type CollisionSymbol, type ScreenPair, type SymbolBounds } from '../utils/symbol-layout';
import { projectLabelPath } from '../utils/path-label';
import type { Point } from '../utils/geometry';

// UV corner sequence: 6 vertices (2 triangles) per character
const CHAR_UVS = new Float32Array([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1]);

// SDF atlas base font size (scaled per feature size in the shader)
const ATLAS_FONT_SIZE = 24;
const VERTEX = `#version 300 es
#ifndef LINE_PLACEMENT
in vec2 a_pos;
#endif
in vec4 a_rect;   // [x, y, w, h] relative to the anchor (atlas font size)
in vec2 a_uv;     // corner 0/1
in vec4 a_tlbr;   // atlas UV
in vec3 a_transform;
#ifdef LINE_PLACEMENT
in vec3 a_path;
#endif
in vec4 a_color;
#ifdef COLLISION
in float a_visible;
#endif
out vec2 v_uv;
out vec4 v_color;
#ifdef LABEL_BACKGROUND
flat out vec2 v_background_size;
#endif
${PROJECT_GLSL}
void main(void) {
#ifdef COLLISION
  if (a_visible == 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
#endif
  vec2 px = a_rect.xy + a_uv * a_rect.zw;
#ifdef LINE_PLACEMENT
  mat2 rotation = mat2(a_path.x, a_path.y, -a_path.y, a_path.x);
  vec3 screen = vec3((rotation * px * a_transform.z + a_transform.xy) * u_dpr, a_path.z);
#else
  vec3 screen = projectToScreen(a_pos);
  screen.xy += (px * a_transform.z + a_transform.xy) * u_dpr;
#endif
  gl_Position = screenToNdc(screen);
  v_uv = mix(a_tlbr.xy, a_tlbr.zw, a_uv);
  v_color = a_color;
#ifdef LABEL_BACKGROUND
  v_background_size = a_rect.zw * a_transform.z;
  if (a_tlbr.x < 0.0) v_uv = -1.0 - a_uv;
#endif
}
`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 v_uv;
in vec4 v_color;
uniform sampler2D u_atlas;
uniform vec4 u_outline;
#ifdef LABEL_BACKGROUND
flat in vec2 v_background_size;
uniform vec4 u_background_border_color;
uniform vec2 u_background_shape;
#endif
out vec4 fragColor;
void main(void) {
#ifdef LABEL_BACKGROUND
  if (v_uv.x < 0.0) {
    vec2 halfSize = v_background_size * 0.5;
    float radius = min(u_background_shape.x, min(halfSize.x, halfSize.y));
    vec2 q = abs((-v_uv - 1.5) * v_background_size) - halfSize + radius;
    float distance = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
    float border = u_background_shape.y;
    vec4 color = border > 0.0
      ? mix(v_color, u_background_border_color, smoothstep(-border - 0.5, -border + 0.5, distance))
      : v_color;
    float alpha = color.a * (1.0 - smoothstep(-0.75, 0.0, distance));
    if (alpha <= 0.0) discard;
    fragColor = vec4(color.rgb, alpha);
    return;
  }
#endif
  float d = texture(u_atlas, v_uv).r;
  // In tiny-sdf encoding, higher values are inside the glyph; the current cutoff puts the edge at 0.75
  float fill = smoothstep(0.65, 0.85, d);
  // Stroke ring: one band outside the edge (≈2px at atlas size); degenerates to the plain glyph when u_outline.a = 0
  float ring = smoothstep(0.45, 0.75, d);
  float hasOutline = step(0.001, u_outline.a);
  float alpha = mix(fill, max(fill, ring), hasOutline);
  vec4 col = mix(u_outline, v_color, fill);
  fragColor = vec4(col.rgb, col.a * alpha);
}
`;

export interface TextBackgroundStyle {
  color: ColorValue;
  /** Horizontal and vertical padding in CSS pixels. Defaults to [6, 3]. */
  padding?: ScreenPair;
  borderRadius?: number;
  borderColor?: ColorValue;
  borderWidth?: number;
}

export interface TextOptions extends PickableLayerOptions {
  /** Text content; per-feature mapping supported */
  text: AccessorValue<string>;
  /** Font size (px), defaults to 14; per-feature mapping supported */
  fontSize?: AccessorValue<number>;
  /** Font family, defaults to sans-serif */
  fontFamily?: string;
  /** Font weight, defaults to normal */
  fontWeight?: string;
  /** Hex color or RGBA 0-1 tuple, defaults to #333333; per-feature mapping supported */
  fill?: AccessorValue<ColorValue>;
  /** Stroke color (halo; a dark halo keeps text readable over imagery/heatmap backgrounds), defaults to none; v1 layer-level constant */
  haloColor?: ColorValue;
  /** Background for point labels; the background bounds participate in collision detection and picking. */
  background?: TextBackgroundStyle;
  /** Normalized anchor [x, y] from top-left [0, 0] to bottom-right [1, 1]; defaults to center. */
  anchor?: AccessorValue<ScreenPair>;
  /** CSS-pixel offset [x, y]; positive right and down. */
  offset?: AccessorValue<ScreenPair>;
  /** Maximum line width in CSS pixels. By default only explicit line breaks are applied. */
  wrapWidth?: number;
  /** Line height as a multiple of the font size. */
  lineHeight?: number;
  /** point uses the point anchor; line lays out a single line of text along LineString / MultiLineString paths. */
  placement?: 'point' | 'line';
  /** Hides overlapping text within the layer. Off by default. */
  collision?: boolean;
  collisionGroup?: string;
  /** Alternative anchors tried in order when the default anchor collides. */
  anchorCandidates?: readonly ScreenPair[];
  /** Collision priority; higher values win. Ties follow data order. */
  collisionPriority?: AccessorValue<number>;
}

/** Text layer: tiny-sdf builds the SDF atlas, one screen-space quad per character (same approach as deck.gl TextLayer). */
export class TextLayer implements Layer {
  readonly id: string;
  readonly data: DataTable;
  readonly visible: boolean;
  readonly pickable: boolean;
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
  private readonly texts: string[];
  private readonly charSet: string[];
  private readonly fontFamily: string;
  private readonly fontWeight: string;
  private readonly positions: Float32Array;
  private readonly sizes: Float32Array;
  private readonly colors: Float32Array;
  private readonly anchors: ScreenPair[];
  private readonly offsets: ScreenPair[];
  private readonly maxWidth: number;
  private readonly lineHeight: number;
  private readonly paths?: Point[][][];
  private readonly pathGlyphs: { advance: number; bounds: SymbolBounds }[] = [];
  private readonly pathWidths: Float32Array;
  private pathViewport?: Viewport;
  private pathTransforms?: Float32Array;
  private pathBuffer?: Buffer;
  private readonly anchorCandidates?: readonly ScreenPair[];
  private anchorOffsets: ScreenPair[][] = [];
  private transforms?: Float32Array;
  private transformBuffer?: Buffer;
  private readonly collisionOrder?: number[];
  readonly collisionGroup?: string;
  readonly getCollisionSymbols?: (viewport: Viewport) => CollisionSymbol[];
  private readonly glyphOffsets: Uint32Array;
  private collisionViewport?: Viewport;
  private visibleBounds: (SymbolBounds | undefined)[] = [];
  private visibility?: Float32Array;
  private visibilityBuffer?: Buffer;
  private bounds: (SymbolBounds | undefined)[] = [];
  /** Stroke color (halo); [0,0,0,0] means no stroke */
  private readonly outline: [number, number, number, number];
  private readonly background?: {
    color: ReturnType<typeof parseColor>;
    padding: ScreenPair;
    borderColor: ReturnType<typeof parseColor>;
    shape: ScreenPair;
  };
  private readonly resources = new ResourceTracker();
  private model: Model | null = null;

  constructor(data: DataTable, options: TextOptions) {
    this.id = resolveLayerId(options, 'text-layer');
    this.data = data;
    this.visible = resolveVisible(options);
    this.pickable = resolvePickable(options);
    this.onHover = options.onHover;
    this.onClick = options.onClick;
    this.fontFamily = options.fontFamily ?? 'sans-serif';
    this.fontWeight = options.fontWeight ?? 'normal';
    this.texts = resolveAccessor<string>(data, options.text);
    assert(this.texts.every((text) => typeof text === 'string'), 'text.text must resolve to strings');
    this.paths = options.placement === 'line' ? readPaths(data) : undefined;
    this.positions = this.paths ? new Float32Array(data.length * 2) : extractPositions(data);
    this.pathWidths = new Float32Array(this.paths ? data.length : 0);
    if (this.paths) this.texts = this.texts.map((text) => text.replace(/[\r\n]+/g, ' '));
    this.sizes = resolveFloats(data, options.fontSize ?? 14);
    this.colors = resolveColors(data, options.fill ?? '#333333', resolveOpacity(options));
    this.anchors = resolveAccessor<ScreenPair>(data, options.anchor ?? [0.5, 0.5]);
    this.offsets = resolveAccessor<ScreenPair>(data, options.offset ?? [0, 0]);
    this.maxWidth = options.wrapWidth ?? Infinity;
    this.lineHeight = options.lineHeight ?? 1.2;
    this.anchorCandidates = this.paths ? undefined : options.anchorCandidates;
    this.collisionGroup = options.collisionGroup;
    const collision = options.collision || this.collisionGroup !== undefined || this.anchorCandidates?.length;
    this.glyphOffsets = new Uint32Array(collision || this.paths ? data.length + 1 : 0);
    if (collision) {
      const priority = resolveFloats(data, options.collisionPriority ?? 0);
      this.collisionOrder = Array.from(priority.keys()).sort((a, b) => priority[b] - priority[a]);
      if (this.collisionGroup !== undefined || this.anchorCandidates?.length) {
        this.getCollisionSymbols = (viewport) => {
          this.updatePathLayout(viewport);
          return this.bounds.flatMap((bounds, index) =>
            bounds && this.colors[index * 4 + 3] > 0 ? [{
              index, bounds, position: [this.positions[index * 2], this.positions[index * 2 + 1]] as const,
              priority: priority[index], featureId: this.paths ? undefined : data.featureIds?.[index],
              alternatives: this.anchorOffsets[index]?.map(([x, y]) => [bounds[0] + x, bounds[1] + y, bounds[2] + x, bounds[3] + y]),
            }] : []);
        };
      }
    }
    this.outline = parseColor(options.haloColor ?? '#00000000');
    if (options.background && !this.paths) {
      const { color, padding = [6, 3], borderRadius = 4, borderWidth = 0, borderColor = color } = options.background;
      this.background = { color: parseColor(color), padding, borderColor: parseColor(borderColor), shape: [borderRadius, borderWidth] };
      this.background.color[3] *= resolveOpacity(options);
      this.background.borderColor[3] *= resolveOpacity(options);
    }
    // All characters used by the text (atlas generated on demand)
    this.charSet = [...new Set(this.texts.join('').replace(/[\r\n]/g, ''))];
  }

  /** The SDF atlas depends on canvas 2D, so build is async (Map awaits it). */
  async build({ device }: LayerContext): Promise<void> {
    if (this.charSet.length === 0) return;
    this.resources.destroy();
    this.collisionViewport = undefined;
    this.pathViewport = undefined;
    this.pathGlyphs.length = 0;
    const atlas = buildTextAtlas(this.charSet, {
      fontSize: ATLAS_FONT_SIZE,
      fontFamily: this.fontFamily,
      fontWeight: this.fontWeight,
    });
    const texture = this.resources.add(device.createTexture({
      id: `${this.id}-atlas`,
      data: atlas.texture,
      width: atlas.width,
      height: atlas.height,
      sampler: { magFilter: 'linear', minFilter: 'linear' },
    }));

    // Per-character layout: horizontal placement by advance, vertical alignment by glyph bounds.
    const pos: number[] = [];
    const rect: number[] = [];
    const tlbr: number[] = [];
    const transforms: number[] = [];
    const color: number[] = [];
    this.bounds = [];
    this.anchorOffsets = [];
    for (let f = 0; f < this.texts.length; f++) {
      if (this.glyphOffsets.length) this.glyphOffsets[f] = transforms.length / 3;
      const text = this.texts[f];
      if (!text) continue;
      const scale = this.sizes[f] / ATLAS_FONT_SIZE;
      const [anchorX, anchorY] = this.anchors[f];
      const [offsetX, offsetY] = this.offsets[f];
      const [r, g, b, a] = [
        this.colors[f * 4],
        this.colors[f * 4 + 1],
        this.colors[f * 4 + 2],
        this.colors[f * 4 + 3],
      ];
      const lines = this.paths ? [text] : wrapText(text, this.maxWidth / scale, (character) => atlas.cells.get(character)!.advance);
      const lineStep = this.lineHeight * ATLAS_FONT_SIZE;
      const baseline = centeredBaseline(text, atlas.cells, anchorY) - (lines.length - 1) * lineStep * anchorY;
      if (this.paths) this.pathWidths[f] = totalAdvance(text, atlas.cells) * scale;
      if (this.anchorCandidates?.length) {
        const width = Math.max(...lines.map((line) => totalAdvance(line, atlas.cells)));
        const height = centeredBaseline(text, atlas.cells, 0) - centeredBaseline(text, atlas.cells, 1) + (lines.length - 1) * lineStep;
        this.anchorOffsets[f] = this.anchorCandidates.map(([x, y]) => [(anchorX - x) * width * scale, (anchorY - y) * height * scale]);
      }
      const bounds: SymbolBounds = [Infinity, Infinity, -Infinity, -Infinity];
      const backgroundOffset = rect.length;
      if (this.background) {
        pos.push(this.positions[f * 2], this.positions[f * 2 + 1]);
        rect.push(0, 0, 0, 0);
        tlbr.push(-1, 0, 0, 0);
        transforms.push(offsetX, offsetY, scale);
        color.push(...this.background.color);
      }
      for (const [lineIndex, line] of lines.entries()) {
        let cursor = this.paths ? 0 : -totalAdvance(line, atlas.cells) * anchorX;
        for (const ch of line) {
          const gr = atlas.cells.get(ch)!;
          const shift = this.paths ? -gr.advance / 2 : cursor;
          const x = shift + gr.glyphLeft - atlas.buffer;
          const y = baseline + lineIndex * lineStep - gr.glyphTop - atlas.buffer;
          const u0 = gr.x / atlas.width;
          const v0 = gr.y / atlas.height;
          const u1 = (gr.x + gr.width) / atlas.width;
          const v1 = (gr.y + gr.height) / atlas.height;
          if (!this.paths) pos.push(this.positions[f * 2], this.positions[f * 2 + 1]);
          rect.push(x, y, gr.width, gr.height);
          tlbr.push(u0, v0, u1, v1);
          transforms.push(offsetX, offsetY, scale);
          color.push(r, g, b, a);
          if (this.paths) this.pathGlyphs.push({
            advance: (cursor + gr.advance / 2) * scale,
            bounds: [(x + atlas.buffer) * scale, (y + atlas.buffer) * scale,
              (x + gr.width - atlas.buffer) * scale, (y + gr.height - atlas.buffer) * scale],
          });
          if (gr.glyphHeight > 0) {
            bounds[0] = Math.min(bounds[0], (x + atlas.buffer) * scale + offsetX);
            bounds[1] = Math.min(bounds[1], (y + atlas.buffer) * scale + offsetY);
            bounds[2] = Math.max(bounds[2], (x + gr.width - atlas.buffer) * scale + offsetX);
            bounds[3] = Math.max(bounds[3], (y + gr.height - atlas.buffer) * scale + offsetY);
          }
          cursor += gr.advance;
        }
      }
      if (bounds[0] !== Infinity) {
        if (this.background && scale > 0) {
          const [x, y] = this.background.padding;
          bounds[0] -= x;
          bounds[1] -= y;
          bounds[2] += x;
          bounds[3] += y;
          rect[backgroundOffset] = (bounds[0] - offsetX) / scale;
          rect[backgroundOffset + 1] = (bounds[1] - offsetY) / scale;
          rect[backgroundOffset + 2] = (bounds[2] - bounds[0]) / scale;
          rect[backgroundOffset + 3] = (bounds[3] - bounds[1]) / scale;
        }
        this.bounds[f] = bounds;
      }
    }

    if (this.glyphOffsets.length) this.glyphOffsets[this.texts.length] = transforms.length / 3;
    if (this.collisionOrder) {
      this.visibility = new Float32Array(transforms.length / 3);
      this.visibilityBuffer = this.resources.add(device.createBuffer({
        data: this.visibility, usage: Buffer.VERTEX | Buffer.COPY_DST,
      }));
    }

    const transformData = Float32Array.from(transforms);
    if (this.paths || this.anchorCandidates?.length) this.transforms = transformData;
    this.transformBuffer = this.resources.add(device.createBuffer({
      data: transformData, ...(this.transforms && { usage: Buffer.VERTEX | Buffer.COPY_DST }),
    }));
    if (this.paths) {
      this.pathTransforms = new Float32Array(transforms.length);
      this.pathBuffer = this.resources.add(device.createBuffer({
        data: this.pathTransforms, usage: Buffer.VERTEX | Buffer.COPY_DST,
      }));
    }
    this.model = this.resources.add(new Model(device, {
      id: this.id,
      vs: VERTEX,
      fs: FRAGMENT,
      defines: {
        ...(this.visibilityBuffer && { COLLISION: true }),
        ...(this.pathBuffer && { LINE_PLACEMENT: true }),
        ...(this.background && { LABEL_BACKGROUND: true }),
      },
      topology: 'triangle-list',
      isInstanced: true,
      bufferLayout: [
        ...(!this.paths ? [{ name: 'a_pos', stepMode: 'instance', format: 'float32x2' } as const] : []),
        { name: 'a_rect', stepMode: 'instance', format: 'float32x4' },
        { name: 'a_uv', stepMode: 'vertex', format: 'float32x2' },
        { name: 'a_tlbr', stepMode: 'instance', format: 'float32x4' },
        { name: 'a_transform', stepMode: 'instance', format: 'float32x3' },
        ...(this.pathBuffer ? [{ name: 'a_path', stepMode: 'instance', format: 'float32x3' } as const] : []),
        { name: 'a_color', stepMode: 'instance', format: 'float32x4' },
        ...(this.visibilityBuffer ? [{ name: 'a_visible', stepMode: 'instance', format: 'float32' } as const] : []),
      ],
      vertexCount: 6,
      instanceCount: transforms.length / 3,
      attributes: {
        ...(!this.paths && { a_pos: this.resources.add(device.createBuffer({ data: Float32Array.from(pos) })) }),
        a_rect: this.resources.add(device.createBuffer({ data: Float32Array.from(rect) })),
        a_uv: this.resources.add(device.createBuffer({ data: CHAR_UVS })),
        a_tlbr: this.resources.add(device.createBuffer({ data: Float32Array.from(tlbr) })),
        a_transform: this.transformBuffer,
        ...(this.pathBuffer && { a_path: this.pathBuffer }),
        a_color: this.resources.add(device.createBuffer({ data: Float32Array.from(color) })),
        ...(this.visibilityBuffer && { a_visible: this.visibilityBuffer }),
      },
      bindings: { u_atlas: texture },
      parameters: OVER_BLEND,
    }));
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const model = this.model;
    if (!model) return;
    this.updatePathLayout(viewport);
    this.updateCollision(viewport);
    (model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms = {
      ...projectionUniforms(viewport as WebMercatorViewport),
      u_outline: this.outline,
      ...(this.background && { u_background_border_color: this.background.borderColor, u_background_shape: this.background.shape }),
    };
    model.draw(renderPass);
  }

  pick(pixel: [number, number], viewport: Viewport): number | null {
    this.updatePathLayout(viewport);
    this.updateCollision(viewport);
    if (this.paths) return this.pickPath(pixel, viewport);
    if (this.collisionOrder) {
      return pickSymbol(this.positions, this.visibleBounds, pixel, viewport);
    }
    return pickSymbol(this.positions, this.bounds, pixel, viewport);
  }

  destroy(): void {
    this.resources.destroy();
    this.model = null;
    this.bounds = [];
    this.visibleBounds = [];
    this.visibility = undefined;
    this.visibilityBuffer = undefined;
    this.transforms = undefined;
    this.transformBuffer = undefined;
    this.anchorOffsets = [];
    this.collisionViewport = undefined;
    this.pathViewport = undefined;
    this.pathBuffer = undefined;
    this.pathTransforms = undefined;
  }

  private updateCollision(viewport: Viewport): void {
    if (!this.collisionOrder || !this.visibility || this.collisionViewport === viewport) return;
    this.visibleBounds = placeSymbols(this.positions, this.bounds, this.collisionOrder, viewport);
    this.writeCollision(viewport);
  }

  applyCollisionSymbols(visible: ReadonlyMap<number, number>, viewport: Viewport): void {
    this.visibleBounds = this.bounds.map((bounds, index) => {
      const placement = visible.get(index);
      if (!bounds || placement === undefined) return;
      const [x, y] = this.anchorOffsets[index]?.[placement - 1] ?? [0, 0];
      if (this.transforms && !this.paths) {
        const [offsetX, offsetY] = this.offsets[index];
        for (let glyph = this.glyphOffsets[index]; glyph < this.glyphOffsets[index + 1]; glyph++) {
          this.transforms[glyph * 3] = offsetX + x;
          this.transforms[glyph * 3 + 1] = offsetY + y;
        }
      }
      return [bounds[0] + x, bounds[1] + y, bounds[2] + x, bounds[3] + y];
    });
    if (this.transforms && !this.paths) this.transformBuffer?.write(this.transforms);
    this.writeCollision(viewport);
  }

  private writeCollision(viewport: Viewport): void {
    if (!this.visibility) return;
    this.collisionViewport = viewport;
    for (let index = 0; index < this.texts.length; index++) {
      this.visibility.fill(this.visibleBounds[index] ? 1 : 0, this.glyphOffsets[index], this.glyphOffsets[index + 1]);
    }
    this.visibilityBuffer?.write(this.visibility);
  }

  private updatePathLayout(viewport: Viewport): void {
    if (!this.paths || !this.transforms || !this.pathTransforms || this.pathViewport === viewport) return;
    this.pathViewport = viewport;
    this.bounds = [];
    for (let f = 0; f < this.paths.length; f++) {
      const start = this.glyphOffsets[f];
      const end = this.glyphOffsets[f + 1];
      if (start === end) continue;
      const path = projectLabelPath(this.paths[f], this.pathWidths[f], viewport);
      if (!path) {
        for (let glyph = start; glyph < end; glyph++) this.pathTransforms[glyph * 3 + 2] = 2;
        continue;
      }
      this.positions.set(path.anchor, f * 2);
      const [anchorX, anchorY] = viewport.project([this.positions[f * 2], this.positions[f * 2 + 1]]);
      const [offsetX, offsetY] = this.offsets[f];
      const bounds: SymbolBounds = [Infinity, Infinity, -Infinity, -Infinity];
      for (let glyph = start; glyph < end; glyph++) {
        const { advance, bounds: [left, top, right, bottom] } = this.pathGlyphs[glyph];
        const { x, y, cos, sin, depth } = path.at(advance);
        const tx = x + offsetX * cos - offsetY * sin;
        const ty = y + offsetX * sin + offsetY * cos;
        this.transforms[glyph * 3] = tx;
        this.transforms[glyph * 3 + 1] = ty;
        this.pathTransforms.set([cos, sin, depth], glyph * 3);
        if (bottom <= top) continue;
        const cx = tx - anchorX / viewport.dpr + (left + right) / 2 * cos - (top + bottom) / 2 * sin;
        const cy = ty - anchorY / viewport.dpr + (left + right) / 2 * sin + (top + bottom) / 2 * cos;
        const rx = (right - left) / 2 * Math.abs(cos) + (bottom - top) / 2 * Math.abs(sin);
        const ry = (right - left) / 2 * Math.abs(sin) + (bottom - top) / 2 * Math.abs(cos);
        bounds[0] = Math.min(bounds[0], cx - rx);
        bounds[1] = Math.min(bounds[1], cy - ry);
        bounds[2] = Math.max(bounds[2], cx + rx);
        bounds[3] = Math.max(bounds[3], cy + ry);
      }
      if (bounds[0] !== Infinity) this.bounds[f] = bounds;
    }
    this.transformBuffer?.write(this.transforms);
    this.pathBuffer?.write(this.pathTransforms);
  }

  private pickPath(pixel: Point, viewport: Viewport): number | null {
    const [x, y] = pixel.map((value) => value / viewport.dpr);
    const bounds = this.collisionOrder ? this.visibleBounds : this.bounds;
    for (let f = 0; f < bounds.length; f++) {
      if (!bounds[f]) continue;
      for (let glyph = this.glyphOffsets[f]; glyph < this.glyphOffsets[f + 1]; glyph++) {
        const index = glyph * 3;
        const [cos, sin] = this.pathTransforms!.subarray(index, index + 2);
        const dx = x - this.transforms![index];
        const dy = y - this.transforms![index + 1];
        const localX = dx * cos + dy * sin;
        const localY = -dx * sin + dy * cos;
        const [left, top, right, bottom] = this.pathGlyphs[glyph].bounds;
        if (bottom > top && localX >= left && localX <= right && localY >= top && localY <= bottom) return f;
      }
    }
    return null;
  }
}
