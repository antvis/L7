import { Model } from '@luma.gl/engine';
import type { Device, RenderPass } from '@luma.gl/core';
import type { Viewport, WebMercatorViewport } from '../../engine';
import type { DataTable } from '../../source';
import type { Layer, PickInfo, PickableLayerOptions } from '../layer';
import {
  extractPositions,
  OVER_BLEND,
  loadImage,
  nonEmptyStringOption,
  positiveOption,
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

// 每点 6 顶点（2 三角形）的 UV 角序列
const ICON_UVS = [0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1];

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
  private readonly vertPositions: Float32Array;
  private readonly vertUvs: Float32Array;
  private readonly vertSizes: Float32Array;
  private readonly vertColors: Float32Array;
  private model: Model | null = null;

  constructor(data: DataTable, options: IconOptions) {
    this.id = resolveLayerId(options, 'icon-layer');
    this.data = data;
    this.icon = nonEmptyStringOption('icon.iconUrl', options.iconUrl);
    this.visible = resolveVisible(options);
    this.pickable = resolvePickable(options);
    this.onHover = options.onHover;
    this.onClick = options.onClick;
    this.positions = extractPositions(data);
    const n = data.length;
    this.sizes = resolveFloats(data, options.getSize ?? 16);
    for (let index = 0; index < this.sizes.length; index++) {
      this.sizes[index] = positiveOption('getSize', this.sizes[index]);
    }
    const colors = resolveColors(data, options.getColor ?? '#ffffff', resolveOpacity(options));

    // 每要素展开 6 顶点
    this.vertPositions = new Float32Array(n * 6 * 2);
    this.vertUvs = new Float32Array(n * 6 * 2);
    this.vertSizes = new Float32Array(n * 6);
    this.vertColors = new Float32Array(n * 6 * 4);
    for (let i = 0; i < n; i++) {
      const size = this.sizes[i];
      const [r, g, b, a] = [colors[i * 4], colors[i * 4 + 1], colors[i * 4 + 2], colors[i * 4 + 3]];
      for (let k = 0; k < 6; k++) {
        const vi = i * 6 + k;
        this.vertPositions[vi * 2] = this.positions[i * 2];
        this.vertPositions[vi * 2 + 1] = this.positions[i * 2 + 1];
        this.vertUvs[vi * 2] = ICON_UVS[k * 2];
        this.vertUvs[vi * 2 + 1] = ICON_UVS[k * 2 + 1];
        this.vertSizes[vi] = size;
        this.vertColors[vi * 4] = r;
        this.vertColors[vi * 4 + 1] = g;
        this.vertColors[vi * 4 + 2] = b;
        this.vertColors[vi * 4 + 3] = a;
      }
    }
  }

  /** 图标纹理异步加载，故 build 为异步（Map 会 await）。 */
  async build(device: Device): Promise<void> {
    if (this.positions.length === 0) return;
    const img = await loadImage(this.icon);
    const texture = device.createTexture({
      id: `${this.id}-texture`,
      data: img,
      width: img.width,
      height: img.height,
      sampler: { magFilter: 'linear', minFilter: 'linear' },
    });
    this.model = new Model(device, {
      id: this.id,
      vs: VERTEX,
      fs: FRAGMENT,
      topology: 'triangle-list',
      bufferLayout: [
        { name: 'a_pos', stepMode: 'vertex', format: 'float32x2' },
        { name: 'a_uv', stepMode: 'vertex', format: 'float32x2' },
        { name: 'a_size', stepMode: 'vertex', format: 'float32' },
        { name: 'a_color', stepMode: 'vertex', format: 'float32x4' },
      ],
      vertexCount: this.vertPositions.length / 2,
      attributes: {
        a_pos: device.createBuffer({ data: this.vertPositions }),
        a_uv: device.createBuffer({ data: this.vertUvs }),
        a_size: device.createBuffer({ data: this.vertSizes }),
        a_color: device.createBuffer({ data: this.vertColors }),
      },
      bindings: { u_icon: texture },
      parameters: OVER_BLEND,
    });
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
    this.model?.destroy();
    this.model = null;
  }
}
