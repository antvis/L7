import { Buffer, type RenderPass } from '@luma.gl/core';
import { Model } from '@luma.gl/engine';
import type { Viewport, WebMercatorViewport } from '../../engine';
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
  addMetersToLngLat,
  advectWind,
  buildWindField,
  random01,
  sampleWind,
  type WindField,
} from './utils';
import { ResourceTracker } from '../utils/resource-tracker';

const VERTEX = `#version 300 es
in vec2 a_pos;
in vec2 a_velocity;
in float a_size;
in vec4 a_color;
in float a_opacity;
uniform float u_trail_length;
out vec4 v_color;
out vec2 v_direction;
out float v_sprite_size;
out float v_width;
out float v_trail_length;
${PROJECT_GLSL}
void main(void) {
  float speed = length(a_velocity);
  vec3 screen = projectToScreen(a_pos);
  vec2 direction = vec2(0.0);
  if (speed > 0.0) {
    vec2 next = projectToScreen(a_pos + a_velocity / speed * 0.01).xy;
    vec2 delta = next - screen.xy;
    direction = delta / max(length(delta), 1e-6);
  }
  float trailLength = u_trail_length * u_dpr;
  float width = a_size * u_dpr;
  float spriteSize = max(trailLength, width);
  screen.xy -= direction * trailLength * 0.5;
  gl_Position = screenToNdc(screen);
  gl_PointSize = speed > 0.0 ? spriteSize : 0.0;
  v_color = vec4(a_color.rgb, a_color.a * a_opacity);
  v_direction = direction;
  v_sprite_size = spriteSize;
  v_width = width;
  v_trail_length = trailLength;
}
`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec4 v_color;
in vec2 v_direction;
in float v_sprite_size;
in float v_width;
in float v_trail_length;
out vec4 fragColor;
void main(void) {
  // WebGL gl_PointCoord is y-down like screen coordinates, so no extra flip is needed.
  vec2 p = (gl_PointCoord - 0.5) * v_sprite_size;
  float along = dot(p, v_direction);
  float across = abs(dot(p, vec2(-v_direction.y, v_direction.x)));
  float halfLength = v_trail_length * 0.5;
  float halfWidth = v_width * 0.5;
  if (abs(along) > halfLength || across > halfWidth) discard;
  float tail = smoothstep(-halfLength, halfLength, along);
  float edge = 1.0 - smoothstep(halfWidth * 0.35, halfWidth, across);
  fragColor = vec4(v_color.rgb, v_color.a * tail * edge);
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
  /** Particle trail length (CSS px), defaults to 12. */
  trailLengthPixels?: number;
  /** Number of particles on screen, defaults to 1200. */
  particleCount?: number;
}

/** Wind layer: particles advect continuously along a regular Point u/v wind field, drawing short fading trails. */
export class WindLayer implements Layer {
  readonly id: string;
  readonly data: DataTable;
  readonly visible: boolean;
  readonly pickable = false;
  onHover?: never;
  onClick?: never;
  private readonly field: WindField | null;
  private readonly positions: Float32Array;
  private readonly velocities: Float32Array;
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
  private positionBuffer: Buffer | null = null;
  private velocityBuffer: Buffer | null = null;
  private opacityBuffer: Buffer | null = null;
  private model: Model | null = null;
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
    this.velocities = new Float32Array(particleCount * 2);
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
    if (!this.field) return;
    this.invalidate = invalidate;
    this.resources.destroy();
    this.positionBuffer = this.resources.add(device.createBuffer({
      data: this.positions,
      usage: Buffer.VERTEX | Buffer.COPY_DST,
    }));
    this.velocityBuffer = this.resources.add(device.createBuffer({
      data: this.velocities,
      usage: Buffer.VERTEX | Buffer.COPY_DST,
    }));
    this.opacityBuffer = this.resources.add(device.createBuffer({
      data: this.opacities,
      usage: Buffer.VERTEX | Buffer.COPY_DST,
    }));
    this.model = this.resources.add(new Model(device, {
      id: this.id,
      vs: VERTEX,
      fs: FRAGMENT,
      topology: 'point-list',
      bufferLayout: [
        { name: 'a_pos', stepMode: 'vertex', format: 'float32x2' },
        { name: 'a_velocity', stepMode: 'vertex', format: 'float32x2' },
        { name: 'a_size', stepMode: 'vertex', format: 'float32' },
        { name: 'a_color', stepMode: 'vertex', format: 'float32x4' },
        { name: 'a_opacity', stepMode: 'vertex', format: 'float32' },
      ],
      vertexCount: this.positions.length / 2,
      attributes: {
        a_pos: this.positionBuffer,
        a_velocity: this.velocityBuffer,
        a_size: this.resources.add(device.createBuffer({ data: this.sizes })),
        a_color: this.resources.add(device.createBuffer({ data: this.colors })),
        a_opacity: this.opacityBuffer,
      },
      parameters: OVER_BLEND,
    }));
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const model = this.model;
    if (!model || !this.field) return;
    this.advance(performance.now(), this.field);
    (model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms = {
      ...projectionUniforms(viewport as WebMercatorViewport),
      u_trail_length: this.trailLength,
    };
    model.draw(renderPass);
    this.invalidate();
  }

  pick(): number | null {
    return null;
  }

  destroy(): void {
    this.resources.destroy();
    this.model = null;
    this.positionBuffer = null;
    this.velocityBuffer = null;
    this.opacityBuffer = null;
    this.invalidate = () => {};
  }

  private advance(now: number, field: WindField): void {
    if (this.lastFrame === 0) {
      this.lastFrame = now;
      return;
    }
    const delta = Math.min((now - this.lastFrame) / 1000, 0.05);
    this.lastFrame = now;
    for (let index = 0; index < this.positions.length / 2; index++) {
      if (this.ages[index] < 0) {
        this.ages[index] -= delta;
        this.opacities[index] = Math.max(0, 1 + this.ages[index] / 0.8);
        if (this.ages[index] <= -0.8) this.seedParticle(index, field);
        continue;
      }
      const offset = index * 2;
      const wind = sampleWind(field, this.positions[offset], this.positions[offset + 1]);
      if (!wind || Math.hypot(wind[0], wind[1]) < 0.01) {
        this.startFadeOut(index);
        continue;
      }
      const next = advectWind(
        field,
        this.positions[offset],
        this.positions[offset + 1],
        delta,
        this.speedFactor,
      );
      if (!next) {
        this.startFadeOut(index);
        continue;
      }
      this.velocities[offset] = next[0] - this.positions[offset];
      this.velocities[offset + 1] = next[1] - this.positions[offset + 1];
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
    this.velocityBuffer?.write(this.velocities);
    this.opacityBuffer?.write(this.opacities);
  }

  private seedParticle(index: number, field: WindField): void {
    const offset = index * 2;
    const seed = this.seedIndex++;
    this.positions[offset] =
      field.west + (field.east - field.west) * random01(seed, 1);
    this.positions[offset + 1] =
      field.south + (field.north - field.south) * random01(seed, 2);
    const wind = sampleWind(field, this.positions[offset], this.positions[offset + 1]);
    const direction = wind
      ? addMetersToLngLat(this.positions[offset], this.positions[offset + 1], wind[0], wind[1])
      : null;
    this.velocities[offset] = direction ? direction[0] - this.positions[offset] : 0;
    this.velocities[offset + 1] = direction ? direction[1] - this.positions[offset + 1] : 0;
    this.ages[index] = 0;
    this.opacities[index] = 0;
  }

  private startFadeOut(index: number): void {
    this.ages[index] = Math.min(-1e-6, (this.opacities[index] - 1) * 0.8);
  }
}
