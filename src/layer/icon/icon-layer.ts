import { Model } from '@luma.gl/engine';
import type { Device, RenderPass } from '@luma.gl/core';
import type { Viewport, WebMercatorViewport } from '../../engine';
import type { DataTable } from '../../source';
import type { Layer, PickInfo, PickableLayerOptions } from '../layer';
import {
  extractPositions,
  OVER_BLEND,
  loadImage,
  projectionUniforms,
  PROJECT_GLSL,
  resolveColors,
  resolveFloats,
  resolveLayerId,
  resolveOpacity,
  resolvePickable,
  resolveVisible,
  type AccessorValue,
  type ColorValue,
} from '../utils';
import { pickNearest } from '../point/pick';
import { ResourceTracker } from '../utils/resource-tracker';

// 每点 6 顶点（2 三角形）的 UV 角序列
const ICON_UVS = new Float32Array([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1]);

const VERTEX = `#version 300 es
in vec2 a_pos;
in vec2 a_uv;
in float a_size;
in vec4 a_color;
out vec2 v_uv;
out vec4 v_color;
${PROJECT_GLSL}
void main(void) {
  vec2 screen = mercatorToScreen(a_pos);
  // 图标边长为屏幕像素，UV 即角点偏移
  gl_Position = screenToNdc(screen + (a_uv - 0.5) * a_size * u_dpr);
  v_uv = a_uv;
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
  /** 图标图片 URL（支持 data: URL）；v1 全要素共用一张图标 */
  iconUrl: string;
  /** 图标边长（px），默认 16；支持按要素映射 */
  getSize?: AccessorValue<number>;
  /** 图标染色（乘法混合），默认白色不染；支持按要素映射 */
  getColor?: AccessorValue<ColorValue>;
}

/** 图标点图层：Point → 屏幕空间纹理 quad，逐要素尺寸/染色。 */
export class IconLayer implements Layer {
  readonly id: string;
  readonly data: DataTable;
  readonly visible: boolean;
  readonly pickable: boolean;
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
  private readonly icon: string;
  private readonly positions: Float32Array;
  private readonly sizes: Float32Array;
  private readonly colors: Float32Array;
  private readonly resources = new ResourceTracker();
  private model: Model | null = null;

  constructor(data: DataTable, options: IconOptions) {
    this.id = resolveLayerId(options, 'icon-layer');
    this.data = data;
    this.icon = options.iconUrl;
    this.visible = resolveVisible(options);
    this.pickable = resolvePickable(options);
    this.onHover = options.onHover;
    this.onClick = options.onClick;
    this.positions = extractPositions(data);
    this.sizes = resolveFloats(data, options.getSize ?? 16);
    this.colors = resolveColors(data, options.getColor ?? '#ffffff', resolveOpacity(options));
  }

  /** 图标纹理异步加载，故 build 为异步（Map 会 await）。 */
  async build(device: Device, signal?: AbortSignal): Promise<void> {
    if (this.positions.length === 0) return;
    this.resources.destroy();
    const img = await loadImage(this.icon, signal);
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
        { name: 'a_size', stepMode: 'instance', format: 'float32' },
        { name: 'a_color', stepMode: 'instance', format: 'float32x4' },
      ],
      vertexCount: 6,
      instanceCount: this.data.length,
      attributes: {
        a_pos: this.resources.add(device.createBuffer({ data: this.positions })),
        a_uv: this.resources.add(device.createBuffer({ data: ICON_UVS })),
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
    return pickNearest(this.positions, pixel, viewport, this.sizes);
  }

  destroy(): void {
    this.resources.destroy();
    this.model = null;
  }
}
