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
import { DEFAULT_RAMP, buildColorizeFragment, type HeatmapColorStop } from './ramp';
import { ResourceTracker } from '../utils/resource-tracker';

// Density accumulation: Gaussian splats add up into the R channel of an offscreen fbo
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

// Fullscreen triangle (no attributes) sampling the density texture for shading
const COLORIZE_VERTEX = `#version 300 es
out vec2 v_uv;
void main(void) {
  vec2 pos = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  v_uv = (pos + 1.0) * 0.5;
  gl_Position = vec4(pos, 0.0, 1.0);
}
`;

export interface HeatmapOptions extends BaseLayerOptions {
  /** Heat splat radius (CSS px), defaults to 30. */
  radius?: number;
  /** Heat intensity (density normalization scale), defaults to 0.05; lower it for dense points */
  intensity?: number;
  /** Per-feature heat weight, defaults to 1 */
  weight?: AccessorValue<number>;
  /** Evenly spaced colors or stops with strictly increasing positions in [0, 1]. */
  colorRamp?: ColorValue[] | HeatmapColorStop[];
}

/**
 * Classic heatmap: offscreen Gaussian accumulation → color-ramp shading (same two-pass approach as deck.gl HeatmapLayer).
 * A continuous screen-space field; not pickable.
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
      // Accumulation pass: additive blending. luma only sets blendFunc when operation is passed explicitly;
      // otherwise it falls back to the WebGL default (SRC_ALPHA, 1-SRC_ALPHA), where alpha=1 splats overwrite everything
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

    // Rebuild the offscreen target when the canvas size changes.
    if (!this.fbo || this.fbo.width !== vp.width || this.fbo.height !== vp.height) {
      this.rebuildTargets(device, vp.width, vp.height);
    }

    // pass 1: density accumulation (offscreen)
    const accPass = device.beginRenderPass({ framebuffer: this.fbo, clearColor: [0, 0, 0, 0] });
    (splat as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms = {
      ...projectionUniforms(vp),
      u_radius: this.radius,
      u_intensity: this.intensity,
    };
    splat.draw(accPass);
    accPass.end();

    // pass 2: color-ramp shading (main pass)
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

  /** The heatmap is a continuous screen-space field; no features to pick. */
  pick(): number | null {
    return null;
  }

  private rebuildTargets(device: Device, width: number, height: number): void {
    this.targetResources.destroy();
    this.fbo = this.targetResources.add(device.createFramebuffer({
      width,
      height,
      colorAttachments: ['rgba8unorm'],
    }));
    this.colorizeModel = this.targetResources.add(new Model(device, {
      id: `${this.id}-colorize`,
      vs: COLORIZE_VERTEX,
      fs: this.colorizeFragment,
      topology: 'triangle-list',
      vertexCount: 3,
      bindings: { u_density: this.fbo.colorAttachments[0] },
      // Splat accumulation uses separate additive blending; screen compositing uses standard over blending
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
