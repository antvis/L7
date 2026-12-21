import { Model } from '@luma.gl/engine';
import type { Device, Framebuffer, RenderPass } from '@luma.gl/core';
import { GlobeViewport, type Viewport } from '../../engine';
import type { DataTable } from '../../source';
import type { BaseLayerOptions, Layer, LayerContext } from '../layer';
import { resolveFloats, type AccessorValue, type ColorValue } from '../utils';
import { extractPositions } from '../utils';
import {
  OVER_BLEND,
  PROJECT_GLSL,
  projectionUniforms,
  resolveLayerId,
  resolveOpacity,
  resolveVisible,
} from '../utils';
import { DEFAULT_RAMP, buildColorizeFragment } from './ramp';
import { ResourceTracker } from '../utils/resource-tracker';

const DENSITY_SCALE = 0.5;

// 密度累积：高斯样点相加写入离屏 fbo 的 R 通道
const SPLAT_VERTEX = `#version 300 es
in vec2 a_pos;
in float a_weight;
uniform float u_radius;
out float v_weight;
${PROJECT_GLSL}
void main(void) {
  gl_Position = screenToNdc(projectToScreen(a_pos));
  gl_PointSize = u_radius * u_dpr * 2.0;
  v_weight = a_weight;
}
`;

const SPLAT_FRAGMENT = `#version 300 es
precision highp float;
uniform float u_intensity;
in float v_weight;
out vec4 fragColor;
void main(void) {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if (d > 1.0) discard;
  float f = 1.0 - d;
  fragColor = vec4(f * f * u_intensity * v_weight, 0.0, 0.0, 1.0);
}
`;

// 全屏三角形（无属性），采样密度纹理着色
const COLORIZE_VERTEX = `#version 300 es
out vec2 v_uv;
void main(void) {
  vec2 pos = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  v_uv = (pos + 1.0) * 0.5;
  gl_Position = vec4(pos, 0.0, 1.0);
}
`;

export interface HeatmapOptions extends BaseLayerOptions {
  /** 热力点扩散半径（CSS px），默认 30。 */
  radius?: number;
  /** 热力强度（密度归一化缩放），默认 0.05；点密集时调低 */
  intensity?: number;
  /** 按要素的热力权重，默认 1 */
  weight?: AccessorValue<number>;
  /** 色带（低→高的颜色序列），默认 deck.gl 风格透明渐入蓝→青→绿→黄→红 */
  colorRamp?: ColorValue[];
}

/**
 * 经典热力图：离屏高斯累积 → 色带着色（deck.gl HeatmapLayer 同款两段式）。
 * 屏空间连续场，不参与拾取。
 */
export class HeatmapLayer implements Layer {
  readonly id: string;
  readonly data: DataTable;
  readonly visible: boolean;
  readonly pickable = false;
  onHover?: never;
  onClick?: never;
  private readonly positions: Float32Array;
  private readonly weights: Float32Array;
  private readonly radius: number;
  private readonly intensity: number;
  private readonly opacity: number;
  private readonly colorizeFragment: string;
  private readonly splatResources = new ResourceTracker();
  private readonly targetResources = new ResourceTracker();
  private device: Device | null = null;
  private fbo: Framebuffer | null = null;
  private splatModel: Model | null = null;
  private colorizeModel: Model | null = null;

  constructor(data: DataTable, options: HeatmapOptions = {}) {
    this.id = resolveLayerId(options, 'heatmap-layer');
    this.data = data;
    this.positions = extractPositions(data);
    this.weights = resolveFloats(data, options.weight ?? 1);
    this.radius = options.radius ?? 30;
    this.intensity = options.intensity ?? 0.05;
    this.opacity = resolveOpacity(options);
    this.visible = resolveVisible(options);
    this.colorizeFragment = buildColorizeFragment(options.colorRamp ?? DEFAULT_RAMP);
  }

  build({ device }: LayerContext): void {
    this.splatResources.destroy();
    this.targetResources.destroy();
    this.fbo = null;
    this.colorizeModel = null;
    this.device = device;
    if (this.positions.length === 0) return;
    this.splatModel = this.splatResources.add(new Model(device, {
      id: `${this.id}-splat`,
      vs: SPLAT_VERTEX,
      fs: SPLAT_FRAGMENT,
      topology: 'point-list',
      bufferLayout: [
        { name: 'a_pos', stepMode: 'vertex', format: 'float32x2' },
        { name: 'a_weight', stepMode: 'vertex', format: 'float32' },
      ],
      vertexCount: this.positions.length / 2,
      attributes: {
        a_pos: this.splatResources.add(device.createBuffer({ data: this.positions })),
        a_weight: this.splatResources.add(device.createBuffer({ data: this.weights })),
      },
      // 累积通道：加法混合。luma 只有显式传 operation 才会设置 blendFunc，
      // 缺省时落在 WebGL 默认 (SRC_ALPHA, 1-SRC_ALPHA) 上，alpha=1 的样点会整体覆盖
      parameters: {
        blend: true,
        blendColorOperation: 'add',
        blendColorSrcFactor: 'one',
        blendColorDstFactor: 'one',
        blendAlphaOperation: 'add',
        blendAlphaSrcFactor: 'one',
        blendAlphaDstFactor: 'one',
      },
    }));
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const device = this.device;
    const splat = this.splatModel;
    if (!device || !splat) return;
    const vp = viewport;

    // 小半径保留原分辨率，避免离屏采样把热点抹掉。
    const scale = this.radius * vp.dpr >= 4 ? DENSITY_SCALE : 1;
    const width = Math.max(1, Math.round(vp.width * scale));
    const height = Math.max(1, Math.round(vp.height * scale));
    if (!this.fbo || this.fbo.width !== width || this.fbo.height !== height) {
      this.rebuildTargets(device, width, height);
    }

    // pass 1：密度累积（离屏）
    const accPass = device.beginRenderPass({ framebuffer: this.fbo, clearColor: [0, 0, 0, 0] });
    (splat as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms = {
      ...projectionUniforms(vp),
      u_radius: this.radius * scale,
      u_intensity: this.intensity,
    };
    splat.draw(accPass);
    accPass.end();

    // pass 2：色带着色（主 pass）
    const colorize = this.colorizeModel!;
    const globe = vp instanceof GlobeViewport ? vp : undefined;
    const [centerX, centerY] = globe?.centerPixel ?? [0, 0];
    (colorize as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms = {
      u_opacity: this.opacity,
      u_globe_radius: globe?.radius ?? 0,
      u_globe_center: [centerX, vp.height - centerY],
    };
    colorize.draw(renderPass);
  }

  /** 热力为屏空间连续场，无要素可拾取。 */
  pick(): number | null {
    return null;
  }

  private rebuildTargets(device: Device, width: number, height: number): void {
    this.targetResources.destroy();
    const density = this.targetResources.add(device.createTexture({
      width,
      height,
      format: 'rgba8unorm',
      sampler: { minFilter: 'linear', magFilter: 'linear' },
    }));
    this.fbo = this.targetResources.add(device.createFramebuffer({
      width,
      height,
      colorAttachments: [density],
    }));
    this.colorizeModel = this.targetResources.add(new Model(device, {
      id: `${this.id}-colorize`,
      vs: COLORIZE_VERTEX,
      fs: this.colorizeFragment,
      topology: 'triangle-list',
      vertexCount: 3,
      bindings: { u_density: density },
      // splat 累积用独立的加法混合，屏幕合成用标准 over 混合
      parameters: OVER_BLEND,
    }));
  }

  destroy(): void {
    this.targetResources.destroy();
    this.colorizeModel = null;
    this.splatResources.destroy();
    this.splatModel = null;
    this.fbo = null;
    this.device = null;
  }
}
