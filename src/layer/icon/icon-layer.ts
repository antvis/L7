import { Model } from '@luma.gl/engine';
import type { RenderPass } from '@luma.gl/core';
import type { Viewport, WebMercatorViewport } from '../../engine';
import type { DataTable } from '../../source';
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
import { pickNearest } from '../point/pick';
import { ResourceTracker } from '../utils/resource-tracker';
import { pickSymbol, type ScreenPair, type SymbolBounds } from '../utils/symbol-layout';

// 每点 6 顶点（2 三角形）的 UV 角序列
const ICON_UVS = new Float32Array([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1]);

const VERTEX = `#version 300 es
in vec2 a_pos;
in vec2 a_uv;
in vec4 a_uv_rect;
in vec3 a_layout;
in vec4 a_transform;
in float a_size;
in vec4 a_color;
out vec2 v_uv;
out vec4 v_color;
${PROJECT_GLSL}
void main(void) {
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
  /** 单图标 URL（兼容入口）；与 iconAtlas 二选一。 */
  iconUrl?: string;
  /** sprite atlas URL。 */
  iconAtlas?: string;
  /** atlas 内图标像素区域与锚点。 */
  iconMapping?: Record<string, IconMapping>;
  /** 每个要素使用的 iconMapping key。 */
  getIcon?: AccessorValue<string>;
  /** 图标高度（px），默认 16；宽度保持 sprite 比例。 */
  getSize?: AccessorValue<number>;
  /** 图标染色（乘法混合），默认白色不染；支持按要素映射 */
  getColor?: AccessorValue<ColorValue>;
  /** 归一化锚点 [x, y]，从左上角 [0, 0] 到右下角 [1, 1]，默认使用图集锚点。 */
  getAnchor?: AccessorValue<ScreenPair>;
  /** CSS 像素偏移 [x, y]，向右和向下为正。 */
  getOffset?: AccessorValue<ScreenPair>;
  /** 围绕锚点顺时针旋转的角度，单位为度。 */
  getRotation?: AccessorValue<number>;
}

/** 图标点图层：Point → 屏幕空间纹理 quad，逐要素尺寸/染色。 */
export class IconLayer implements Layer {
  readonly id: string;
  readonly data: DataTable;
  readonly visible: boolean;
  readonly pickable: boolean;
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
  private readonly atlas: string;
  private readonly iconMapping?: Record<string, IconMapping>;
  private readonly iconNames: string[];
  private readonly positions: Float32Array;
  private readonly sizes: Float32Array;
  private readonly colors: Float32Array;
  private readonly anchors?: ScreenPair[];
  private readonly transforms: Float32Array;
  private readonly customLayout: boolean;
  private bounds?: SymbolBounds[];
  private readonly resources = new ResourceTracker();
  private model: Model | null = null;

  constructor(data: DataTable, options: IconOptions) {
    this.id = resolveLayerId(options, 'icon-layer');
    this.data = data;
    const atlas = options.iconAtlas ?? options.iconUrl;
    if (!atlas) throw new Error('[l7] icon 图层需要 iconUrl 或 iconAtlas');
    if (options.iconAtlas && (!options.iconMapping || Object.keys(options.iconMapping).length === 0)) {
      throw new Error('[l7] iconAtlas 需要非空 iconMapping');
    }
    this.atlas = atlas;
    this.iconMapping = options.iconMapping;
    const defaultIcon = options.iconMapping ? Object.keys(options.iconMapping)[0] : '__single__';
    this.iconNames = resolveAccessor(data, options.getIcon ?? defaultIcon);
    if (this.iconNames.some((name) => typeof name !== 'string' || name.length === 0)) {
      throw new Error('[l7] icon.getIcon 只能产生非空字符串');
    }
    this.visible = resolveVisible(options);
    this.pickable = resolvePickable(options);
    this.onHover = options.onHover;
    this.onClick = options.onClick;
    this.positions = extractPositions(data);
    this.sizes = resolveFloats(data, options.getSize ?? 16);
    this.colors = resolveColors(data, options.getColor ?? '#ffffff', resolveOpacity(options));
    this.customLayout = options.getAnchor !== undefined || options.getOffset !== undefined || options.getRotation !== undefined;
    this.anchors = options.getAnchor === undefined ? undefined : resolveAccessor(data, options.getAnchor);
    const offsets = resolveAccessor<ScreenPair>(data, options.getOffset ?? [0, 0]);
    const rotations = resolveFloats(data, options.getRotation ?? 0);
    this.transforms = new Float32Array(data.length * 4);
    offsets.forEach(([x, y], index) => {
      const radians = rotations[index] * Math.PI / 180;
      this.transforms.set([x, y, Math.cos(radians), Math.sin(radians)], index * 4);
    });
  }

  /** 图标纹理异步加载，故 build 为异步（Map 会 await）。 */
  async build({ device }: LayerContext, signal?: AbortSignal): Promise<void> {
    if (this.positions.length === 0) return;
    this.resources.destroy();
    const img = await loadImage(this.atlas, signal);
    const mapping = this.iconMapping ?? {
      __single__: { x: 0, y: 0, width: img.width, height: img.height },
    };
    const frames = buildIconFrames(this.iconNames, mapping, img.width, img.height);
    if (this.customLayout) {
      this.bounds = this.iconNames.map((_, index) => {
        const layout = index * 3;
        const height = this.sizes[index];
        const width = frames.layouts[layout] * height;
        if (this.anchors) frames.layouts.set(this.anchors[index], layout + 1);
        const x = -frames.layouts[layout + 1] * width;
        const y = -frames.layouts[layout + 2] * height;
        return [x, y, x + width, y + height];
      });
    }
    const texture = this.resources.add(device.createTexture({
      id: `${this.id}-texture`,
      data: img,
      width: img.width,
      height: img.height,
      sampler: { magFilter: 'linear', minFilter: 'linear' },
    }));
    this.model = this.resources.add(new Model(device, {
      id: this.id,
      vs: VERTEX,
      fs: FRAGMENT,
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
    if (this.customLayout) {
      return this.bounds ? pickSymbol(this.positions, this.bounds, pixel, viewport, this.transforms) : null;
    }
    return pickNearest(this.positions, pixel, viewport, this.sizes);
  }

  destroy(): void {
    this.resources.destroy();
    this.model = null;
    this.bounds = undefined;
  }
}

export type { IconMapping } from '../utils';
