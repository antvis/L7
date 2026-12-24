import { Buffer, type Device, type Framebuffer, type RenderPass } from '@luma.gl/core';
import { Model } from '@luma.gl/engine';
import type { RenderViewport, Viewport } from '../../engine';
import type { DataTable } from '../../source';
import type { BaseLayerOptions, Layer, LayerContext } from '../layer';
import {
  extractPositions,
  OVER_BLEND,
  PROJECT_GLSL,
  projectionUniforms,
  resolveColors,
  resolveFloats,
  resolveLayerId,
  resolveOpacity,
  resolveVisible,
  type AccessorValue,
  type ColorValue,
} from '../utils';
import {
  advectWind,
  buildWindField,
  random01,
  sampleWind,
  type WindField,
} from './utils';
import { sameLineProjection } from '../utils/line-stroke';
import { ResourceTracker } from '../utils/resource-tracker';

const PARTICLE_VERTEX = `#version 300 es
in vec2 a_position;
in float a_size;
in vec4 a_color;
in float a_opacity;
out vec4 v_color;
${PROJECT_GLSL}
void main(void) {
  gl_Position = screenToNdc(projectToScreen(a_position));
  gl_PointSize = max(1.0, a_size * u_dpr);
  v_color = vec4(a_color.rgb, a_color.a * a_opacity);
}
`;

const PARTICLE_FRAGMENT = `#version 300 es
precision highp float;
uniform float u_opacity;
in vec4 v_color;
out vec4 fragColor;
void main(void) {
  float edge = 1.0 - smoothstep(0.2, 0.5, length(gl_PointCoord - 0.5));
  fragColor = vec4(v_color.rgb, v_color.a * edge * u_opacity);
}
`;

const SCREEN_VERTEX = `#version 300 es
out vec2 v_uv;
void main(void) {
  vec2 pos = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  v_uv = (pos + 1.0) * 0.5;
  gl_Position = vec4(pos, 0.0, 1.0);
}
`;

const FADE_FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D u_trail;
uniform float u_retention;
in vec2 v_uv;
out vec4 fragColor;
void main(void) {
  vec4 previous = texture(u_trail, v_uv);
  // Ensure every frame can reduce an 8-bit texel, even near zero.
  fragColor = floor(255.0 * previous * u_retention) / 255.0;
}
`;

const COMPOSITE_FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D u_trail;
in vec2 v_uv;
out vec4 fragColor;
void main(void) {
  fragColor = texture(u_trail, v_uv);
}
`;

export interface WindOptions extends BaseLayerOptions {
  /** Eastward wind speed in m/s; defaults to reading properties.u. */
  u?: AccessorValue<number>;
  /** Northward wind speed in m/s; defaults to reading properties.v. */
  v?: AccessorValue<number>;
  /** Particle width (CSS px), defaults to 2. */
  strokeWidth?: AccessorValue<number>;
  /** Particle color, defaults to #1890ff. */
  stroke?: AccessorValue<ColorValue>;
  /** Simulation time multiplier, defaults to 10000; does not change the m/s unit of u/v. */
  speedFactor?: number;
  /** Controls trail persistence at a reference screen speed; 0 disables trails. Defaults to 12. */
  trailLengthPixels?: number;
  /** Number of particles on screen, defaults to 1200. */
  particleCount?: number;
}

/** Advects points through a regular u/v field and accumulates their fading screen-space footprints. */
export class WindLayer implements Layer {
  readonly id: string;
  readonly data: DataTable;
  readonly visible: boolean;
  readonly pickable = false;
  onHover?: never;
  onClick?: never;
  private readonly field: WindField | null;
  private readonly positions: Float32Array;
  private readonly sizes: Float32Array;
  private readonly colors: Float32Array;
  private readonly opacities: Float32Array;
  private readonly ages: Float32Array;
  private readonly maxAges: Float32Array;
  private readonly speedFactor: number;
  private readonly trailLength: number;
  private seedIndex = 0;
  private lastFrame = 0;
  private readonly resources = new ResourceTracker();
  private readonly targetResources = new ResourceTracker();
  private device: Device | null = null;
  private positionBuffer: Buffer | null = null;
  private opacityBuffer: Buffer | null = null;
  private particles: Model | null = null;
  private fade: Model | null = null;
  private composite: Model | null = null;
  private targets: [Framebuffer, Framebuffer] | null = null;
  private targetIndex = 0;
  private previousViewport?: RenderViewport;
  private invalidate: () => void = () => {};

  constructor(data: DataTable, options: WindOptions = {}) {
    this.id = resolveLayerId(options, 'wind-layer');
    this.data = data;
    this.visible = resolveVisible(options);
    const sourcePositions = extractPositions(data);
    const u = resolveFloats(data, options.u ?? { field: 'u', fallback: 0 });
    const v = resolveFloats(data, options.v ?? { field: 'v', fallback: 0 });
    const sourceSizes = resolveFloats(data, options.strokeWidth ?? 2);
    const sourceColors = resolveColors(
      data,
      options.stroke ?? '#1890ff',
      resolveOpacity(options),
    );
    this.field = data.length === 0 ? null : buildWindField(sourcePositions, u, v);
    const particleCount = this.field ? (options.particleCount ?? 1200) : 0;
    this.positions = new Float32Array(particleCount * 2);
    this.sizes = new Float32Array(particleCount);
    this.colors = new Float32Array(particleCount * 4);
    this.opacities = new Float32Array(particleCount);
    this.ages = new Float32Array(particleCount);
    this.maxAges = new Float32Array(particleCount);
    this.speedFactor = options.speedFactor ?? 10_000;
    this.trailLength = options.trailLengthPixels ?? 12;
    if (!this.field) return;
    for (let index = 0; index < particleCount; index++) {
      const sourceIndex = index % data.length;
      this.sizes[index] = sourceSizes[sourceIndex];
      this.colors.set(sourceColors.subarray(sourceIndex * 4, sourceIndex * 4 + 4), index * 4);
      this.maxAges[index] = 4 + random01(index, 3) * 8;
      this.seedParticle(index, this.field);
    }
  }

  build({ device, invalidate }: LayerContext): void {
    this.destroy();
    if (this.ages.length === 0) return;
    this.device = device;
    this.invalidate = invalidate;
    this.positionBuffer = this.resources.add(device.createBuffer({
      data: this.positions,
      usage: Buffer.VERTEX | Buffer.COPY_DST,
    }));
    this.opacityBuffer = this.resources.add(device.createBuffer({
      data: this.opacities,
      usage: Buffer.VERTEX | Buffer.COPY_DST,
    }));
    this.particles = this.resources.add(new Model(device, {
      id: this.id,
      vs: PARTICLE_VERTEX,
      fs: PARTICLE_FRAGMENT,
      topology: 'point-list',
      bufferLayout: [
        { name: 'a_position', format: 'float32x2' },
        { name: 'a_size', format: 'float32' },
        { name: 'a_color', format: 'float32x4' },
        { name: 'a_opacity', format: 'float32' },
      ],
      vertexCount: this.ages.length,
      attributes: {
        a_position: this.positionBuffer,
        a_size: this.resources.add(device.createBuffer({ data: this.sizes })),
        a_color: this.resources.add(device.createBuffer({ data: this.colors })),
        a_opacity: this.opacityBuffer,
      },
      parameters: OVER_BLEND,
    }));
    if (this.trailLength <= 0) return;
    this.fade = this.resources.add(new Model(device, {
      id: `${this.id}-fade`,
      vs: SCREEN_VERTEX,
      fs: FADE_FRAGMENT,
      vertexCount: 3,
    }));
    this.composite = this.resources.add(new Model(device, {
      id: `${this.id}-composite`,
      vs: SCREEN_VERTEX,
      fs: COMPOSITE_FRAGMENT,
      vertexCount: 3,
      parameters: { ...OVER_BLEND, blendColorSrcFactor: 'one' },
    }));
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    if (!this.device || !this.particles || !this.field) return;
    const now = performance.now();
    const elapsed = this.lastFrame === 0 ? 0 : (now - this.lastFrame) / 1000;
    this.lastFrame = now;
    if (elapsed > 0) this.advance(Math.min(elapsed, 0.05), this.field);
    const uniforms = projectionUniforms(viewport);
    this.drawTrails(renderPass, viewport as RenderViewport, uniforms, elapsed);
    this.drawParticles(renderPass, uniforms, 1);
    this.invalidate();
  }

  pick(): number | null {
    return null;
  }

  destroy(): void {
    this.resources.destroy();
    this.targetResources.destroy();
    this.particles = null;
    this.fade = null;
    this.composite = null;
    this.targets = null;
    this.device = null;
    this.positionBuffer = null;
    this.opacityBuffer = null;
    this.previousViewport = undefined;
    this.lastFrame = 0;
    this.invalidate = () => {};
  }

  private drawTrails(renderPass: RenderPass, viewport: RenderViewport, uniforms: Record<string, unknown>, elapsed: number): void {
    const { device, fade, composite } = this;
    const { width, height } = viewport;
    if (!device || !fade || !composite || width <= 0 || height <= 0) return;
    if (!this.targets || this.targets[0].width !== width || this.targets[0].height !== height) {
      this.targetResources.destroy();
      const createTarget = () => this.targetResources.add(device.createFramebuffer({
        width,
        height,
        colorAttachments: ['rgba8unorm'],
      }));
      this.targets = [createTarget(), createTarget()];
      this.previousViewport = undefined;
    }

    const previous = this.targets[this.targetIndex];
    this.targetIndex = 1 - this.targetIndex;
    const current = this.targets[this.targetIndex];
    const pass = device.beginRenderPass({ framebuffer: current, clearColor: [0, 0, 0, 0] });
    // The accumulated texture is in screen pixels and cannot follow a changing camera.
    if (sameLineProjection(this.previousViewport, viewport)) {
      fade.setBindings({ u_trail: previous.colorAttachments[0] });
      // Use a reference speed of 45 CSS px/s to convert the trail length to a decay time.
      (fade as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms = {
        u_retention: Math.exp(-3 * elapsed * 45 / this.trailLength),
      };
      fade.draw(pass);
    }
    this.drawParticles(pass, uniforms, 0.55);
    pass.end();

    composite.setBindings({ u_trail: current.colorAttachments[0] });
    composite.draw(renderPass);
    this.previousViewport = viewport;
  }

  private drawParticles(renderPass: RenderPass, uniforms: Record<string, unknown>, opacity: number): void {
    const model = this.particles as Model & { props: { uniforms: Record<string, unknown> } };
    model.props.uniforms = { ...uniforms, u_opacity: opacity };
    model.draw(renderPass);
  }

  private advance(delta: number, field: WindField): void {
    for (let index = 0; index < this.ages.length; index++) {
      const offset = index * 2;
      const longitude = this.positions[offset];
      const latitude = this.positions[offset + 1];
      const wind = sampleWind(field, longitude, latitude);
      if (!wind || Math.hypot(wind[0], wind[1]) < 0.01) {
        this.seedParticle(index, field);
        continue;
      }
      const next = advectWind(
        field,
        longitude,
        latitude,
        delta,
        this.speedFactor,
        wind,
      );
      if (!next) {
        this.seedParticle(index, field);
        continue;
      }
      this.positions[offset] = next[0];
      this.positions[offset + 1] = next[1];
      this.ages[index] += delta;
      this.opacities[index] = Math.max(
        0,
        Math.min(this.ages[index] / 0.3, (this.maxAges[index] - this.ages[index]) / 0.8),
      );
      if (this.ages[index] >= this.maxAges[index]) this.seedParticle(index, field);
    }
    this.positionBuffer?.write(this.positions);
    this.opacityBuffer?.write(this.opacities);
  }

  private seedParticle(index: number, field: WindField): void {
    const seed = this.seedIndex++;
    this.positions[index * 2] = field.west + (field.east - field.west) * random01(seed, 1);
    this.positions[index * 2 + 1] = field.south + (field.north - field.south) * random01(seed, 2);
    this.ages[index] = 0;
    this.opacities[index] = 0;
  }
}
