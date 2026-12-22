import { Model } from '@luma.gl/engine';
import type { Device, RenderPass, Texture } from '@luma.gl/core';
import {
  CartesianViewport,
  GlobeViewport,
  WebMercatorViewport,
  type RenderViewport,
  type Viewport,
} from '../../engine';
import { tableFromGeoJSON, type DataTable, type FeatureId } from '../../source';
import type { FeatureHighlight, FeatureState, FeatureStyleOptions, Layer, LayerContext, MeshPick, PickInfo } from '../layer';
import {
  buildPolygonMesh,
  containsProjectedPolygon,
  resolveAccessor,
  resolveColors,
  resolveFloats,
  type ColorValue,
  type AccessorValue,
} from '../utils';
import { readPolygons, type Point } from '../utils';
import {
  OVER_BLEND,
  loadImage,
  PROJECT_GLSL,
  projectionUniforms,
  resolveLayerId,
  resolveOpacity,
  resolvePickable,
  resolveVisible,
} from '../utils';
import { ResourceTracker } from '../utils/resource-tracker';
import { FeatureStyles } from '../utils/feature-styles';
import { LineLayer } from '../line';
import type { ScreenPair } from '../utils/symbol-layout';
import type { PolygonMesh } from '../utils/polygon';
import { meshPickPoint, meshTriangleDepth, meshVertexClip } from '../utils/mesh-pick';

const VERTEX = `#version 300 es
in vec4 a_pos;
in vec4 a_color;
in float a_shade;
out vec4 v_color;
${PROJECT_GLSL}
void main(void) {
  gl_Position = projectPosition(a_pos.xy, a_pos.z, a_pos.w);
  v_color = vec4(a_color.rgb * a_shade, a_color.a);
}
`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec4 v_color;
#ifdef PATTERN
uniform sampler2D u_pattern;
uniform vec2 u_pattern_size;
uniform vec2 u_pattern_viewport;
#endif
out vec4 fragColor;
void main(void) {
  if (v_color.a < 0.0) discard;
#ifdef PATTERN
  vec2 pixel = vec2(gl_FragCoord.x, u_pattern_viewport.x - gl_FragCoord.y);
  fragColor = v_color * texture(u_pattern, pixel / (u_pattern_size * u_pattern_viewport.y));
#else
  fragColor = v_color;
#endif
}
`;

export interface PolygonOptions extends FeatureStyleOptions {
  /** Hex color or RGBA 0-1 tuple; per-feature mapping supported */
  fill?: AccessorValue<ColorValue>;
  /** Planar outline width in CSS pixels. */
  strokeWidth?: AccessorValue<number>;
  stroke?: AccessorValue<ColorValue>;
  /** Image URL of the repeating fill pattern. */
  fillPatternUrl?: string;
  /** Pattern size in CSS pixels. Defaults to the image's own dimensions. */
  fillPatternSize?: ScreenPair;
  /** Extruded top elevation (meters), defaults to 0; the base stays at Z=0. */
  elevation?: AccessorValue<number>;
  /** Whether to generate the top face and side walls; enabled by default when elevation is set. */
  extruded?: boolean;
}

/** Polygon layer: Polygon / MultiPolygon → earcut triangulated fill (same approach as deck.gl SolidPolygonLayer). */
export class PolygonLayer implements Layer {
  readonly id: string;
  readonly data: DataTable;
  readonly visible: boolean;
  readonly pickable: boolean;
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
  /** Per-feature polygons (longitude/latitude), reused by CPU picking */
  private readonly polygons: Point[][][][];
  private readonly styles: FeatureStyles;
  private readonly elevations: Float32Array;
  private readonly extruded: boolean;
  private readonly outline?: LineLayer;
  private readonly patternUrl?: string;
  private patternSize?: ScreenPair;
  private pattern?: Texture;
  private readonly resources = new ResourceTracker();
  private device: Device | null = null;
  private invalidate?: () => void;
  private projection: Viewport['projection'];
  private mesh?: Pick<PolygonMesh, 'positions' | 'featureIndexes'>;
  private projectedMesh?: { viewport: Viewport; vertices: Float64Array };
  private bboxes?: Float64Array;
  private model: Model | null = null;

  constructor(data: DataTable, options: PolygonOptions = {}) {
    this.id = resolveLayerId(options, 'polygon-layer');
    this.data = data;
    this.visible = resolveVisible(options);
    this.pickable = resolvePickable(options);
    this.onHover = options.onHover;
    this.onClick = options.onClick;
    this.polygons = readPolygons(data);
    this.extruded = options.extruded ?? options.elevation !== undefined;
    const opacity = resolveOpacity(options);
    this.patternUrl = this.extruded ? undefined : options.fillPatternUrl;
    this.patternSize = options.fillPatternSize;
    this.styles = new FeatureStyles(data, options.featureId, resolveColors(data,
      options.fill ?? (this.patternUrl ? '#ffffff' : '#1890ff'), opacity), opacity);
    this.elevations = resolveFloats(data, options.elevation ?? 0);
    if (!this.extruded && options.strokeWidth !== undefined) {
      const widths = resolveFloats(data, options.strokeWidth);
      const colors = resolveAccessor(data, options.stroke ?? '#000000');
      const outlineData = tableFromGeoJSON({
        type: 'FeatureCollection',
        features: this.polygons.map((polygon, index) => ({
          id: this.styles.idAt(index),
          geometry: { type: 'MultiLineString', coordinates: polygon.flat() },
        })),
      });
      this.outline = new LineLayer(outlineData, {
        id: this.id + '-outline', opacity,
        strokeWidth: (_, index) => widths[index],
        stroke: (_, index) => colors[index],
      });
    }
  }

  build(context: LayerContext, signal?: AbortSignal): void | Promise<void> {
    const { device, viewport, invalidate } = context;
    this.device = device;
    this.invalidate = invalidate;
    if (this.patternUrl && this.data.length > 0) {
      return loadImage(this.patternUrl, signal).then((image) => {
        signal?.throwIfAborted();
        this.pattern?.destroy();
        this.pattern = device.createTexture({
          id: this.id + '-pattern', data: image, width: image.width, height: image.height,
          sampler: { addressModeU: 'repeat', addressModeV: 'repeat', magFilter: 'linear', minFilter: 'linear' },
        });
        this.patternSize ??= [image.width, image.height];
        this.buildModel(device, viewport.projection);
        this.outline?.build(context);
      });
    }
    this.buildModel(device, viewport.projection);
    this.outline?.build(context);
  }

  private buildModel(device: Device, projection: Viewport['projection']): void {
    this.resources.destroy();
    this.styles.detach();
    this.model = null;
    this.projection = projection;
    const mesh = buildPolygonMesh(this.polygons, this.elevations, this.extruded, projection);
    this.mesh = this.extruded ? { positions: mesh.positions, featureIndexes: mesh.featureIndexes } : undefined;
    this.projectedMesh = undefined;
    if (mesh.positions.length === 0) return;
    const offsets = new Uint32Array(this.data.length + 1);
    for (const index of mesh.featureIndexes) offsets[index + 1]++;
    for (let index = 1; index < offsets.length; index++) offsets[index] += offsets[index - 1];
    this.model = this.resources.add(new Model(device, {
      id: this.id,
      vs: VERTEX,
      fs: FRAGMENT,
      defines: this.pattern ? { PATTERN: true } : {},
      ...(this.pattern && { bindings: { u_pattern: this.pattern } }),
      topology: 'triangle-list',
      bufferLayout: [
        { name: 'a_pos', stepMode: 'vertex', format: 'float32x4' },
        { name: 'a_color', stepMode: 'vertex', format: 'float32x4' },
        { name: 'a_shade', stepMode: 'vertex', format: 'float32' },
      ],
      vertexCount: mesh.featureIndexes.length,
      attributes: {
        a_pos: this.resources.add(device.createBuffer({ data: mesh.positions })),
        a_color: this.resources.add(this.styles.build(device, offsets)),
        a_shade: this.resources.add(device.createBuffer({ data: mesh.shades })),
      },
      parameters: {
        ...OVER_BLEND,
        depthWriteEnabled: this.extruded,
        depthCompare: 'less-equal',
      },
    }));
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    if (this.device && viewport.projection !== this.projection) this.buildModel(this.device, viewport.projection);
    const model = this.model;
    if (!model) return;
    (model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms = {
      ...projectionUniforms(viewport),
      ...(this.pattern && { u_pattern_size: this.patternSize, u_pattern_viewport: [viewport.height, viewport.dpr] }),
    };
    model.draw(renderPass);
    this.outline?.draw(renderPass, viewport);
  }

  /** Screen-space even-odd rule: all rings count together, holes cancel out automatically. */
  pick(pixel: [number, number], viewport: Viewport): number | null {
    const hit = this.pickDepth(pixel, viewport);
    if (hit !== undefined) return hit?.featureIndex ?? null;
    const outline = this.outline?.pick(pixel, viewport);
    if (outline != null) return outline;
    if (this.polygons.length === 0) return null;
    const prototype = Object.getPrototypeOf(viewport);
    const builtin =
      prototype === WebMercatorViewport.prototype ||
      prototype === CartesianViewport.prototype ||
      prototype === GlobeViewport.prototype;
    let x = 0;
    let y = 0;
    let useBounds = false;
    if (builtin) {
      [x, y] = viewport.unproject(pixel);
      const finite = Number.isFinite(x) && Number.isFinite(y);
      if (viewport.projection === 'globe' && !finite) return null;
      useBounds = finite;
      if (useBounds && viewport.projection !== 'globe') {
        const [px, py] = viewport.project([x, y]);
        useBounds = Math.abs(px - pixel[0]) <= 1 && Math.abs(py - pixel[1]) <= 1;
      }
    }
    const bounds = useBounds ? this.featureBounds() : undefined;
    const wraps = viewport.projection === 'globe' || (viewport instanceof WebMercatorViewport && viewport.wrapLongitude);
    for (let f = this.polygons.length - 1; f >= 0; f--) {
      if (!this.styles.visibleAt(f)) continue;
      if (bounds) {
        const o = f * 4;
        if (y + 1e-9 < bounds[o + 1] || y - 1e-9 > bounds[o + 3]) continue;
        const minX = bounds[o];
        const maxX = bounds[o + 2];
        if (!wraps) {
          if (x + 1e-9 < minX || x - 1e-9 > maxX) continue;
        } else if (maxX - minX <= 180) {
          const lng = x + 360 * Math.round(((minX + maxX) / 2 - x) / 360);
          if (lng + 1e-9 < minX || lng - 1e-9 > maxX) continue;
        }
      }
      let inside = false;
      for (const rings of this.polygons[f]) {
        if (containsProjectedPolygon(rings, pixel, viewport)) inside = !inside;
      }
      if (inside) return f;
    }
    return null;
  }

  private featureBounds(): Float64Array {
    if (this.bboxes) return this.bboxes;
    const bounds = new Float64Array(this.polygons.length * 4);
    for (let f = 0; f < this.polygons.length; f++) {
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      for (const polygon of this.polygons[f]) {
        for (const ring of polygon) {
          for (const [x, y] of ring) {
            if (x < minX) minX = x;
            if (y < minY) minY = y;
            if (x > maxX) maxX = x;
            if (y > maxY) maxY = y;
          }
        }
      }
      const o = f * 4;
      bounds[o] = minX;
      bounds[o + 1] = minY;
      bounds[o + 2] = maxX;
      bounds[o + 3] = maxY;
    }
    return (this.bboxes = bounds);
  }

  pickDepth(pixel: Point, viewport: Viewport): MeshPick | null | undefined {
    if (!this.mesh || !('viewProjectionMatrix' in viewport)) return undefined;
    const { positions, featureIndexes } = this.mesh;
    if (this.projectedMesh?.viewport !== viewport) {
      const vertices = new Float64Array(featureIndexes.length * 4);
      for (let index = 0; index < featureIndexes.length; index++) {
        const offset = index * 4;
        vertices.set(meshVertexClip(viewport as RenderViewport,
          [positions[offset], positions[offset + 1]], positions[offset + 2], 0, 0, positions[offset + 3]), offset);
      }
      this.projectedMesh = { viewport, vertices };
    }
    const { vertices } = this.projectedMesh;
    const point = meshPickPoint(pixel, viewport);
    let index: number | null = null;
    let depth = Infinity;
    for (let triangle = featureIndexes.length - 3; triangle >= 0; triangle -= 3) {
      const feature = featureIndexes[triangle];
      if (!this.styles.visibleAt(feature)) continue;
      const candidate = meshTriangleDepth(vertices, triangle * 4, point);
      if (candidate < depth) {
        depth = candidate;
        index = feature;
      }
    }
    return index === null ? null : { featureIndex: index, depth };
  }

  getFeatureId(index: number): FeatureId {
    return this.styles.idAt(index);
  }

  hasStableFeatureId(id: FeatureId): boolean {
    return this.styles.hasStableId(id);
  }

  setFeatureStates(updates: ReadonlyMap<FeatureId, FeatureState | null>): void {
    this.styles.set(updates, 'fill');
    this.outline?.setFeatureStates(updates);
    this.invalidate?.();
  }

  setFeatureHighlights(updates: ReadonlyMap<FeatureId, FeatureHighlight | null>): void {
    this.styles.set(updates, 'fill', true);
    this.outline?.setFeatureHighlights(updates);
    this.invalidate?.();
  }

  destroy(): void {
    this.outline?.destroy();
    this.resources.destroy();
    this.pattern?.destroy();
    this.pattern = undefined;
    this.styles.detach();
    this.device = null;
    this.invalidate = undefined;
    this.model = null;
    this.mesh = undefined;
    this.projectedMesh = undefined;
    this.bboxes = undefined;
  }
}
