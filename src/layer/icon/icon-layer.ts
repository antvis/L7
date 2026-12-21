import { Model } from '@luma.gl/engine';
import { Buffer, type RenderPass } from '@luma.gl/core';
import type { Viewport, WebMercatorViewport } from '../../engine';
import type { DataTable } from '../../source';
import { assert } from '../../utils/assert';
import type { Layer, LayerContext, PickInfo, PickableLayerOptions } from '../layer';
import {
  buildIconFrames,
  extractPositions,
  OVER_BLEND,
  loadImage,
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
  type IconMapping,
} from '../utils';
import { ResourceTracker } from '../utils/resource-tracker';
import { pickSymbol, transformedBounds, type CollisionSymbol, type ScreenPair, type SymbolBounds } from '../utils/symbol-layout';

// UV corner sequence: 6 vertices per point (2 triangles)
const ICON_UVS = new Float32Array([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1]);

const VERTEX = `#version 300 es
in vec2 a_pos;
in vec2 a_uv;
in vec4 a_uv_rect;
in vec3 a_layout;
in vec4 a_transform;
in float a_size;
in vec4 a_color;
#ifdef COLLISION
in float a_visible;
#endif
out vec2 v_uv;
out vec4 v_color;
${PROJECT_GLSL}
void main(void) {
#ifdef COLLISION
  if (a_visible == 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
#endif
  vec3 screen = projectToScreen(a_pos);
  vec2 size = vec2(a_layout.x, 1.0) * a_size;
  vec2 p = (a_uv - a_layout.yz) * size;
  float c = a_transform.z;
  float s = a_transform.w;
  screen.xy += (vec2(c * p.x - s * p.y, s * p.x + c * p.y) + a_transform.xy) * u_dpr;
  gl_Position = screenToNdc(screen);
  v_uv = mix(a_uv_rect.xy, a_uv_rect.zw, a_uv);
  v_color = a_color;
}
`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 v_uv;
in vec4 v_color;
uniform sampler2D u_icon;
out vec4 fragColor;
void main(void) {
  vec4 c = texture(u_icon, v_uv);
  fragColor = vec4(c.rgb * v_color.rgb, c.a * v_color.a);
}
`;

export interface IconOptions extends PickableLayerOptions {
  /** URL of a single icon or an icon atlas. */
  iconUrl: string;
  /** Pixel regions and anchors of icons inside the atlas. Defaults to the whole image when omitted. */
  iconMapping?: Record<string, IconMapping>;
  /** iconMapping key used per feature. */
  iconKey?: AccessorValue<string>;
  /** Icon height (px), defaults to 16; width keeps the sprite aspect ratio. */
  height?: AccessorValue<number>;
  /** Icon tint (multiplicative blending); defaults to untinted white; per-feature mapping supported */
  tint?: AccessorValue<ColorValue>;
  /** Normalized anchor [x, y] from top-left [0, 0] to bottom-right [1, 1]; defaults to the atlas anchor. */
  anchor?: AccessorValue<ScreenPair>;
  /** CSS-pixel offset [x, y], positive right and down. */
  offset?: AccessorValue<ScreenPair>;
  /** Rotation angle around the anchor in degrees, clockwise. */
  rotation?: AccessorValue<number>;
  collision?: boolean;
  collisionGroup?: string;
  collisionPriority?: AccessorValue<number>;
}

/** Icon point layer: Point → screen-space texture quads with per-feature size/tint. */
export class IconLayer implements Layer {
  readonly id: string;
  readonly data: DataTable;
  readonly visible: boolean;
  readonly pickable: boolean;
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
  private readonly iconUrl: string;
  private readonly iconMapping?: Record<string, IconMapping>;
  private readonly iconNames: string[];
  private readonly positions: Float32Array;
  private readonly sizes: Float32Array;
  private readonly colors: Float32Array;
  private readonly anchors?: ScreenPair[];
  private readonly transforms: Float32Array;
  private bounds?: SymbolBounds[];
  private visibleBounds?: (SymbolBounds | undefined)[];
  private visibilityBuffer?: Buffer;
  readonly collisionGroup?: string;
  readonly getCollisionSymbols?: () => CollisionSymbol[];
  private readonly resources = new ResourceTracker();
  private model: Model | null = null;

  constructor(data: DataTable, options: IconOptions) {
    this.id = resolveLayerId(options, 'icon-layer');
    this.data = data;
    assert(options.iconUrl, 'Icon layer requires iconUrl');
    assert(
      !options.iconMapping || Object.keys(options.iconMapping).length > 0,
      'iconMapping must not be empty',
    );
    this.iconUrl = options.iconUrl;
    this.iconMapping = options.iconMapping;
    const defaultIcon = options.iconMapping ? Object.keys(options.iconMapping)[0] : '__single__';
    this.iconNames = resolveAccessor(data, options.iconKey ?? defaultIcon);
    assert(this.iconNames.every((name) => typeof name === 'string' && name.length > 0), 'icon.iconKey must resolve to non-empty strings');
    this.visible = resolveVisible(options);
    this.pickable = resolvePickable(options);
    this.onHover = options.onHover;
    this.onClick = options.onClick;
    this.positions = extractPositions(data);
    this.collisionGroup = options.collisionGroup;
    this.sizes = resolveFloats(data, options.height ?? 16);
    this.colors = resolveColors(data, options.tint ?? '#ffffff', resolveOpacity(options));
    this.anchors = options.anchor === undefined ? undefined : resolveAccessor(data, options.anchor);
    const offsets = resolveAccessor<ScreenPair>(data, options.offset ?? [0, 0]);
    const rotations = resolveFloats(data, options.rotation ?? 0);
    this.transforms = new Float32Array(data.length * 4);
    offsets.forEach(([x, y], index) => {
      const radians = rotations[index] * Math.PI / 180;
      this.transforms.set([x, y, Math.cos(radians), Math.sin(radians)], index * 4);
    });
    if (options.collision || this.collisionGroup !== undefined) {
      const priorities = resolveFloats(data, options.collisionPriority ?? 0);
      this.getCollisionSymbols = () => this.bounds?.flatMap((bounds, index) => {
        if (this.sizes[index] <= 0 || this.colors[index * 4 + 3] <= 0) return [];
        return [{
          index, position: [this.positions[index * 2], this.positions[index * 2 + 1]] as const,
          bounds: transformedBounds(bounds, this.transforms, index),
          priority: priorities[index], featureId: data.featureIds?.[index],
        }];
      }) ?? [];
    }
  }

  /** The icon texture loads asynchronously, so build is async (Map awaits it). */
  async build({ device }: LayerContext, signal?: AbortSignal): Promise<void> {
    if (this.positions.length === 0) return;
    this.resources.destroy();
    const img = await loadImage(this.iconUrl, signal);
    const mapping = this.iconMapping ?? {
      __single__: { x: 0, y: 0, width: img.width, height: img.height },
    };
    const frames = buildIconFrames(this.iconNames, mapping, img.width, img.height);
    this.bounds = this.iconNames.map((_, index) => {
      const layout = index * 3;
      const height = this.sizes[index];
      const width = frames.layouts[layout] * height;
      if (this.anchors) frames.layouts.set(this.anchors[index], layout + 1);
      const x = -frames.layouts[layout + 1] * width;
      const y = -frames.layouts[layout + 2] * height;
      return [x, y, x + width, y + height];
    });
    const texture = this.resources.add(device.createTexture({
      id: `${this.id}-texture`,
      data: img,
      width: img.width,
      height: img.height,
      sampler: { magFilter: 'linear', minFilter: 'linear' },
    }));
    if (this.getCollisionSymbols) {
      this.visibilityBuffer = this.resources.add(device.createBuffer({
        data: new Float32Array(this.data.length).fill(1), usage: Buffer.VERTEX | Buffer.COPY_DST,
      }));
    }
    this.model = this.resources.add(new Model(device, {
      id: this.id,
      vs: VERTEX,
      fs: FRAGMENT,
      defines: this.visibilityBuffer ? { COLLISION: true } : {},
      topology: 'triangle-list',
      isInstanced: true,
      bufferLayout: [
        { name: 'a_pos', stepMode: 'instance', format: 'float32x2' },
        { name: 'a_uv', stepMode: 'vertex', format: 'float32x2' },
        { name: 'a_uv_rect', stepMode: 'instance', format: 'float32x4' },
        { name: 'a_layout', stepMode: 'instance', format: 'float32x3' },
        { name: 'a_transform', stepMode: 'instance', format: 'float32x4' },
        { name: 'a_size', stepMode: 'instance', format: 'float32' },
        { name: 'a_color', stepMode: 'instance', format: 'float32x4' },
        ...(this.visibilityBuffer ? [{ name: 'a_visible', stepMode: 'instance', format: 'float32' } as const] : []),
      ],
      vertexCount: 6,
      instanceCount: this.data.length,
      attributes: {
        a_pos: this.resources.add(device.createBuffer({ data: this.positions })),
        a_uv: this.resources.add(device.createBuffer({ data: ICON_UVS })),
        a_uv_rect: this.resources.add(device.createBuffer({ data: frames.uvRects })),
        a_layout: this.resources.add(device.createBuffer({ data: frames.layouts })),
        a_transform: this.resources.add(device.createBuffer({ data: this.transforms })),
        a_size: this.resources.add(device.createBuffer({ data: this.sizes })),
        a_color: this.resources.add(device.createBuffer({ data: this.colors })),
        ...(this.visibilityBuffer && { a_visible: this.visibilityBuffer }),
      },
      bindings: { u_icon: texture },
      parameters: OVER_BLEND,
    }));
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const model = this.model;
    if (!model) return;
    (model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms =
      projectionUniforms(viewport as WebMercatorViewport);
    model.draw(renderPass);
  }

  pick(pixel: [number, number], viewport: Viewport): number | null {
    const bounds = this.visibleBounds ?? this.bounds;
    return bounds ? pickSymbol(this.positions, bounds, pixel, viewport, this.transforms) : null;
  }

  applyCollisionSymbols(visible: ReadonlyMap<number, number>): void {
    if (!this.bounds || !this.visibilityBuffer) return;
    this.visibleBounds = this.bounds.map((bounds, index) => visible.has(index) ? bounds : undefined);
    const visibility = new Float32Array(this.bounds.length);
    for (const index of visible.keys()) visibility[index] = 1;
    this.visibilityBuffer.write(visibility);
  }

  destroy(): void {
    this.resources.destroy();
    this.model = null;
    this.bounds = undefined;
    this.visibleBounds = undefined;
    this.visibilityBuffer = undefined;
  }
}

export type { IconMapping } from '../utils';
