import { Model } from '@luma.gl/engine';
import type { Device, Framebuffer, RenderPass, TextureFormatColor } from '@luma.gl/core';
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

// 密度累积：样点相加写入离屏纹理的 R 通道。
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
uniform float u_density_scale;
uniform vec2 u_viewport;
uniform float u_globe_radius;
in float v_weight;
out vec4 fragColor;
void main(void) {
  if (u_globe_radius > 0.0 && distance(gl_FragCoord.xy, u_viewport * 0.5) > u_globe_radius) discard;
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if (d > 1.0) discard;
  float f = 1.0 - d;
  fragColor = vec4(f * f * u_density_scale * max(v_weight, 0.0), 0.0, 0.0, 1.0);
}
`;

const FULLSCREEN_VERTEX = `#version 300 es
void main(void) {
  vec2 pos = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(pos, 0.0, 1.0);
}
`;

// 每个输出像素取一个 4×4 区块的最大值，逐级缩小到 1×1。
const REDUCTION_BLOCK_SIZE = 4;
const REDUCE_FRAGMENT = `#version 300 es
precision highp float;
uniform highp sampler2D u_density;
out vec4 fragColor;
void main(void) {
  const int blockSize = ${REDUCTION_BLOCK_SIZE};
  ivec2 first = ivec2(gl_FragCoord.xy) * blockSize;
  ivec2 last = textureSize(u_density, 0) - 1;
  float peak = 0.0;
  for (int y = 0; y < blockSize; ++y) {
    for (int x = 0; x < blockSize; ++x) {
      peak = max(peak, texelFetch(u_density, min(first + ivec2(x, y), last), 0).r);
    }
  }
  fragColor = vec4(peak, 0.0, 0.0, 1.0);
}
`;

export interface HeatmapOptions extends BaseLayerOptions {
  /** 热力点半径（px），默认 30 */
  radiusPixels?: number;
  /** 归一化之后的密度倍率，默认 1 */
  intensity?: number;
  /** 固定密度色域 [最小值, 最大值]，默认 [0, 当前视口的最大密度] */
  colorDomain?: [number, number];
  /** 按要素的热力权重，默认 1 */
  getWeight?: AccessorValue<number>;
  /** 色带（低→高的颜色序列），默认 deck.gl 风格透明渐入蓝→青→绿→黄→红 */
  colorRange?: ColorValue[];
}

/**
 * 屏空间热力图：累积密度，按固定或自动色域着色。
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
  private readonly colorDomain?: [number, number];
  private readonly opacity: number;
  private readonly colorizeFragment: string;
  private readonly splatResources = new ResourceTracker();
  private readonly targetResources = new ResourceTracker();
  private device: Device | null = null;
  private densityFormat: TextureFormatColor = 'r8unorm';
  private fbo: Framebuffer | null = null;
  private splatModel: Model | null = null;
  private colorizeModel: Model | null = null;
  private reduction: { model: Model; targets: Framebuffer[] } | null = null;

  constructor(data: DataTable, options: HeatmapOptions = {}) {
    this.id = resolveLayerId(options, 'heatmap-layer');
    this.data = data;
    this.positions = extractPositions(data);
    this.weights = resolveFloats(data, options.getWeight ?? 1);
    this.radius = options.radiusPixels ?? 30;
    this.intensity = options.intensity ?? 1;
    this.colorDomain = options.colorDomain;
    if (this.colorDomain) {
      const [min, max] = this.colorDomain;
      if (!Number.isFinite(min) || !Number.isFinite(max) || min >= max) {
        throw new Error('[l7] heatmap.colorDomain 需要递增的有限密度范围');
      }
    }
    this.opacity = resolveOpacity(options);
    this.visible = resolveVisible(options);
    this.colorizeFragment = buildColorizeFragment(options.colorRange ?? DEFAULT_RAMP);
  }

  build({ device }: LayerContext): void {
    this.splatResources.destroy();
    this.targetResources.destroy();
    this.fbo = null;
    this.reduction = null;
    this.colorizeModel = null;
    this.device = device;
    if (this.positions.length === 0) return;
    this.densityFormat = device.isTextureFormatRenderable('r32float') && device.features.has('texture-blend-float-webgl')
      ? 'r32float'
      : device.isTextureFormatRenderable('r16float') ? 'r16float' : 'r8unorm';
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

    // 画布尺寸变化时重建离屏目标。
    if (!this.fbo || this.fbo.width !== viewport.width || this.fbo.height !== viewport.height) {
      this.rebuildTargets(device, viewport.width, viewport.height);
    }

    // 8-bit 降级保留约 255 个单位权重的累积范围。
    const densityScale = this.densityFormat === 'r8unorm' ? 1 / 255 : 1;
    const density = this.fbo!;
    const accPass = device.beginRenderPass({ framebuffer: density, clearColor: [0, 0, 0, 0] });
    (splat as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms = {
      ...projectionUniforms(viewport),
      u_radius: this.radius,
      u_density_scale: densityScale,
      u_globe_radius: viewport instanceof GlobeViewport ? viewport.radius : 0,
    };
    splat.draw(accPass);
    accPass.end();

    if (this.reduction) {
      const { model, targets } = this.reduction;
      let source = density;
      for (const target of targets) {
        model.setBindings({ u_density: source.colorAttachments[0] });
        const pass = device.beginRenderPass({ framebuffer: target, clearColor: false });
        model.draw(pass);
        pass.end();
        source = target;
      }
    }

    const [min, max] = this.colorDomain ?? [0, 0];
    const colorize = this.colorizeModel!;
    (colorize as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms = {
      u_opacity: this.opacity,
      u_intensity: this.intensity,
      u_color_domain: [min * densityScale, max * densityScale],
    };
    colorize.draw(renderPass);
  }

  /** 热力为屏空间连续场，无要素可拾取。 */
  pick(): number | null {
    return null;
  }

  private rebuildTargets(device: Device, width: number, height: number): void {
    this.targetResources.destroy();
    this.fbo = this.createTarget(device, width, height);
    this.reduction = null;
    let peak = this.fbo;
    if (!this.colorDomain && (width > 1 || height > 1)) {
      const targets: Framebuffer[] = [];
      while (width > 1 || height > 1) {
        width = Math.ceil(width / REDUCTION_BLOCK_SIZE);
        height = Math.ceil(height / REDUCTION_BLOCK_SIZE);
        peak = this.createTarget(device, width, height);
        targets.push(peak);
      }
      const model = this.targetResources.add(new Model(device, {
        id: `${this.id}-peak`,
        vs: FULLSCREEN_VERTEX,
        fs: REDUCE_FRAGMENT,
        topology: 'triangle-list',
        vertexCount: 3,
      }));
      this.reduction = { model, targets };
    }
    this.colorizeModel = this.targetResources.add(new Model(device, {
      id: `${this.id}-colorize`,
      vs: FULLSCREEN_VERTEX,
      fs: this.colorizeFragment,
      topology: 'triangle-list',
      vertexCount: 3,
      bindings: { u_density: this.fbo.colorAttachments[0], u_max_density: peak.colorAttachments[0] },
      // splat 累积用独立的加法混合，屏幕合成用标准 over 混合
      parameters: OVER_BLEND,
    }));
  }

  private createTarget(device: Device, width: number, height: number): Framebuffer {
    const target = this.targetResources.add(device.createFramebuffer({
      width, height, colorAttachments: [this.densityFormat],
    }));
    target.colorAttachments[0].texture.setSampler({ minFilter: 'nearest', magFilter: 'nearest' });
    return target;
  }

  destroy(): void {
    this.targetResources.destroy();
    this.reduction = null;
    this.colorizeModel = null;
    this.splatResources.destroy();
    this.splatModel = null;
    this.fbo = null;
    this.device = null;
  }
}
