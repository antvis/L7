import { Model } from '@luma.gl/engine';
import type { Device, RenderPass } from '@luma.gl/core';
import type { Viewport } from '../../engine';
import type { DataTable } from '../../source';
import { assert } from '../../utils/assert';
import type { Layer, LayerContext, PickInfo, PickableLayerOptions } from '../layer';
import {
  OVER_BLEND,
  PROJECT_GLSL,
  projectionUniforms,
  readPaths,
  resolveAccessor,
  resolveColors,
  resolveFloats,
  resolveLayerId,
  resolveOpacity,
  resolvePickable,
  resolveVisible,
  toNumberArray,
  type AccessorValue,
  type ColorValue,
  type Point,
} from '../utils';
import { sampleGlobeSegment } from '../utils/geodesic';
import { hitsTripTrail } from '../utils/trips-picking';
import { LINE_JOIN_GLSL, LINE_WRAP_GLSL } from '../utils/line-stroke';
import { ResourceTracker } from '../utils/resource-tracker';

const SEG_CORNERS = new Float32Array([0, -1, 1, -1, 0, 1, 1, -1, 1, 1, 0, 1]);

const VERTEX = `#version 300 es
in vec2 a_previous;
in vec2 a_start;
in vec2 a_end;
in vec2 a_next;
in vec2 a_corner;
in vec4 a_color;
in float a_width;
in float a_start_time;
in float a_end_time;
in float a_start_cap;
in float a_end_cap;
out vec4 v_color;
out vec2 v_screen_position;
flat out vec2 v_segment_start;
flat out vec2 v_segment_direction;
flat out float v_segment_length;
flat out float v_segment_radius;
flat out float v_segment_start_time;
flat out float v_segment_end_time;
flat out float v_start_cap;
flat out float v_end_cap;
${PROJECT_GLSL}
${LINE_WRAP_GLSL}

${LINE_JOIN_GLSL}

void main(void) {
  if (crossesWrapCut(a_start, a_end)) {
    gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
    return;
  }
  vec4 startClip = projectPosition(a_start, 0.0);
  vec4 endClip = projectPosition(a_end, 0.0);
  float startTime = a_start_time;
  float endTime = a_end_time;
  float startCap = a_start_cap;
  float endCap = a_end_cap;
  bool mercator = u_projection == 0.0;
  float startNear = startClip.z + startClip.w;
  float endNear = endClip.z + endClip.w;
  if (mercator && min(startNear, endNear) < 0.0) {
    if (max(startNear, endNear) < 0.0) {
      gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
      return;
    }
    // Clip position and time together before the perspective divide.
    float t = startNear / (startNear - endNear);
    vec4 clipped = mix(startClip, endClip, t);
    float clippedTime = mix(startTime, endTime, t);
    if (startNear < 0.0) {
      startClip = clipped;
      startTime = clippedTime;
      startCap = 0.0;
    } else {
      endClip = clipped;
      endTime = clippedTime;
      endCap = 0.0;
    }
  }
  vec3 startScreen = clipToScreen(startClip);
  vec3 endScreen = clipToScreen(endClip);
  vec2 s = startScreen.xy;
  vec2 e = endScreen.xy;
  vec2 dir = e - s;
  float lengthPx = length(dir);
  if (lengthPx < 1e-6) {
    gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
    return;
  }
  vec2 unitDir = dir / lengthPx;
  vec2 incoming = dir;
  vec2 outgoing = dir;
  if (a_start_cap < 0.5 && !crossesWrapCut(a_previous, a_start) && (!mercator || startNear >= 0.0)) {
    vec4 previous = projectPosition(a_previous, 0.0);
    if (!mercator || previous.z + previous.w >= 0.0) incoming = s - clipToScreen(previous).xy;
  }
  if (a_end_cap < 0.5 && !crossesWrapCut(a_end, a_next) && (!mercator || endNear >= 0.0)) {
    vec4 next = projectPosition(a_next, 0.0);
    if (!mercator || next.z + next.w >= 0.0) outgoing = clipToScreen(next).xy - e;
  }
  float radius = a_width * 0.5 * u_dpr;
  float start = -radius * startCap;
  float end = lengthPx + radius * endCap;
  float along = mix(start, end, a_corner.x);
  vec2 from = a_corner.x == 0.0 ? incoming : dir;
  vec2 to = a_corner.x == 0.0 ? dir : outgoing;
  vec2 offset = lineJoin(from, to, unitDir, radius, lengthPx, a_corner.y);
  vec2 pos = s + unitDir * along + a_corner.y * offset;
  gl_Position = screenToNdc(vec3(pos, mix(startScreen.z, endScreen.z, a_corner.x)));
  v_color = a_color;
  v_screen_position = pos;
  v_segment_start = s;
  v_segment_direction = unitDir;
  v_segment_length = lengthPx;
  v_segment_radius = radius;
  v_segment_start_time = startTime;
  v_segment_end_time = endTime;
  v_start_cap = startCap;
  v_end_cap = endCap;
}
`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec4 v_color;
in vec2 v_screen_position;
flat in vec2 v_segment_start;
flat in vec2 v_segment_direction;
flat in float v_segment_length;
flat in float v_segment_radius;
flat in float v_segment_start_time;
flat in float v_segment_end_time;
flat in float v_start_cap;
flat in float v_end_cap;
uniform float u_current_time;
uniform float u_loop_length;
uniform float u_trail_length;
out vec4 fragColor;
const float MIN_TRAIL_ALPHA = 0.15;
void main(void) {
  vec2 relative = v_screen_position - v_segment_start;
  float along = dot(relative, v_segment_direction);
  float across = dot(relative, vec2(v_segment_direction.y, -v_segment_direction.x));
  if (v_start_cap > 0.5 && along < 0.0 &&
      along * along + across * across > v_segment_radius * v_segment_radius) discard;
  float endDistance = along - v_segment_length;
  if (v_end_cap > 0.5 && endDistance > 0.0 &&
      endDistance * endDistance + across * across > v_segment_radius * v_segment_radius) discard;
  float progress = clamp(along / max(v_segment_length, 1e-6), 0.0, 1.0);
  float time = mix(v_segment_start_time, v_segment_end_time, progress);
  float segmentDuration = max(v_segment_end_time - v_segment_start_time, 1e-6);
  float headProgress = (u_current_time - v_segment_start_time) / segmentDuration;
  if (headProgress >= 0.0 && headProgress <= 1.0) {
    float headDistance = along - headProgress * v_segment_length;
    if (headDistance > 0.0) {
      if (headDistance * headDistance + across * across >
          v_segment_radius * v_segment_radius) discard;
      fragColor = v_color;
      return;
    }
  }
  float startAge = mod(
    u_current_time - v_segment_start_time + u_loop_length,
    u_loop_length
  );
  float tailProgress = (startAge - u_trail_length) / segmentDuration;
  if (tailProgress >= 0.0 && tailProgress < 1.0) {
    float capAlong = along - tailProgress * v_segment_length;
    if (capAlong < v_segment_radius) {
      if (capAlong < 0.0 && capAlong * capAlong + across * across >
          v_segment_radius * v_segment_radius) discard;
      fragColor = vec4(v_color.rgb, v_color.a * MIN_TRAIL_ALPHA);
      return;
    }
  }
  float age = mod(u_current_time - time + u_loop_length, u_loop_length);
  if (age > u_trail_length) discard;
  float fade = mix(MIN_TRAIL_ALPHA, 1.0, 1.0 - age / u_trail_length);
  fragColor = vec4(v_color.rgb, v_color.a * fade);
}
`;

export interface TripsOptions extends PickableLayerOptions {
  /** Time array matching each LineString path point; defaults to the timestamps field. */
  timestamps?: AccessorValue<number[]>;
  strokeWidth?: AccessorValue<number>;
  stroke?: AccessorValue<ColorValue>;
  /** Time span covered by the trail, defaults to 20% of the full time range. */
  trailDuration?: number;
  /** Time units advanced per second, defaults to 1. */
  speed?: number;
  /** Fixed time; loops automatically when omitted. */
  currentTime?: number;
}

/** Trips animation layer: LineString + per-point time, with a fading trail. */
export class TripsLayer implements Layer {
  readonly id: string;
  readonly data: DataTable;
  readonly visible: boolean;
  readonly pickable: boolean;
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
  private readonly sourcePaths: Point[][][];
  private readonly timestamps: number[][];
  private readonly widths: Float32Array;
  private readonly featureColors: Float32Array;
  private paths: Point[][][];
  private pathTimes: number[][];
  private renderedTime: number | undefined;
  private device: Device | null = null;
  private globe = false;
  private readonly minTime: number;
  private readonly loopLength: number;
  private readonly trailLength: number;
  private readonly speed: number;
  private manualTime?: number;
  private readonly startedAt = performance.now();
  private readonly resources = new ResourceTracker();
  private model: Model | null = null;
  private invalidate: () => void = () => {};

  constructor(data: DataTable, options: TripsOptions = {}) {
    this.id = resolveLayerId(options, 'trips-layer');
    this.data = data;
    this.visible = resolveVisible(options);
    this.pickable = resolvePickable(options);
    this.onHover = options.onHover;
    this.onClick = options.onClick;
    this.sourcePaths = readPaths(data);
    this.paths = this.sourcePaths;
    this.widths = resolveFloats(data, options.strokeWidth ?? 2);
    this.featureColors = resolveColors(data, options.stroke ?? '#1890ff', resolveOpacity(options));
    this.timestamps = resolveAccessor(
      data,
      options.timestamps ?? { field: 'timestamps', fallback: [] },
    ).map(toNumberArray);
    this.pathTimes = this.timestamps;

    let minTime = Infinity;
    let maxTime = -Infinity;
    for (let index = 0; index < this.paths.length; index++) {
      assert(this.paths[index].length === 1, 'TripsLayer only supports LineString geometry');
      const path = this.paths[index][0];
      const times = this.timestamps[index];
      assert(times.length === path.length, 'trips.timestamps must match the number of path points');
      for (const time of times) {
        minTime = Math.min(minTime, time);
        maxTime = Math.max(maxTime, time);
      }
    }
    this.minTime = minTime;
    this.loopLength = Math.max(maxTime - minTime, 1e-6);
    this.trailLength = options.trailDuration ?? this.loopLength * 0.2;
    this.speed = options.speed ?? 1;
    this.manualTime = options.currentTime;
  }

  /** Sets a fixed time; pass undefined to resume auto looping. */
  setTime(time?: number): void {
    this.manualTime = time;
    this.invalidate();
  }

  build({ device, viewport, invalidate }: LayerContext): void {
    this.invalidate = invalidate;
    this.device = device;
    this.buildModel(device, viewport.projection === 'globe');
  }

  private buildModel(device: Device, globe: boolean): void {
    this.resources.destroy();
    this.model = null;
    this.globe = globe;
    const timestampValues = this.timestamps.slice();
    this.paths = globe ? this.sourcePaths.map(([path], feature) => {
      if (path.length < 2) return [path];
      const sampled: Point[] = [];
      const times = this.timestamps[feature];
      const sampledTimes: number[] = [];
      for (let i = 1; i < path.length; i++) {
        sampleGlobeSegment(path[i - 1], path[i], (point, t) => {
          sampled.push(point);
          sampledTimes.push(times[i - 1] + (times[i] - times[i - 1]) * t);
        });
      }
      sampled.push(path[path.length - 1]);
      sampledTimes.push(times[times.length - 1]);
      timestampValues[feature] = sampledTimes;
      return [sampled];
    }) : this.sourcePaths;
    this.pathTimes = timestampValues;
    const segmentCount = this.paths.reduce((count, [path]) => count + Math.max(0, path.length - 1), 0);
    if (segmentCount === 0) return;
    const previous = new Float32Array(segmentCount * 2);
    const starts = new Float32Array(segmentCount * 2);
    const ends = new Float32Array(segmentCount * 2);
    const next = new Float32Array(segmentCount * 2);
    const colors = new Float32Array(segmentCount * 4);
    const segmentWidths = new Float32Array(segmentCount);
    const startTimes = new Float32Array(segmentCount);
    const endTimes = new Float32Array(segmentCount);
    const startCaps = new Float32Array(segmentCount);
    const endCaps = new Float32Array(segmentCount);
    let segment = 0;
    for (let feature = 0; feature < this.paths.length; feature++) {
      const path = this.paths[feature][0];
      const times = timestampValues[feature];
      for (let index = 0; index < path.length - 1; index++) {
        previous.set(path[Math.max(0, index - 1)], segment * 2);
        starts.set(path[index], segment * 2);
        ends.set(path[index + 1], segment * 2);
        next.set(path[Math.min(path.length - 1, index + 2)], segment * 2);
        colors.set(this.featureColors.subarray(feature * 4, feature * 4 + 4), segment * 4);
        segmentWidths[segment] = this.widths[feature];
        startTimes[segment] = times[index];
        endTimes[segment] = times[index + 1];
        startCaps[segment] = index === 0 ? 1 : 0;
        endCaps[segment] = index === path.length - 2 ? 1 : 0;
        segment++;
      }
    }
    this.model = this.resources.add(new Model(device, {
      id: this.id,
      vs: VERTEX,
      fs: FRAGMENT,
      topology: 'triangle-list',
      isInstanced: true,
      bufferLayout: [
        { name: 'a_previous', stepMode: 'instance', format: 'float32x2' },
        { name: 'a_start', stepMode: 'instance', format: 'float32x2' },
        { name: 'a_end', stepMode: 'instance', format: 'float32x2' },
        { name: 'a_next', stepMode: 'instance', format: 'float32x2' },
        { name: 'a_corner', stepMode: 'vertex', format: 'float32x2' },
        { name: 'a_color', stepMode: 'instance', format: 'float32x4' },
        { name: 'a_width', stepMode: 'instance', format: 'float32' },
        { name: 'a_start_time', stepMode: 'instance', format: 'float32' },
        { name: 'a_end_time', stepMode: 'instance', format: 'float32' },
        { name: 'a_start_cap', stepMode: 'instance', format: 'float32' },
        { name: 'a_end_cap', stepMode: 'instance', format: 'float32' },
      ],
      vertexCount: 6,
      instanceCount: segmentCount,
      attributes: {
        a_previous: this.resources.add(device.createBuffer({ data: previous })),
        a_start: this.resources.add(device.createBuffer({ data: starts })),
        a_end: this.resources.add(device.createBuffer({ data: ends })),
        a_next: this.resources.add(device.createBuffer({ data: next })),
        a_corner: this.resources.add(device.createBuffer({ data: SEG_CORNERS })),
        a_color: this.resources.add(device.createBuffer({ data: colors })),
        a_width: this.resources.add(device.createBuffer({ data: segmentWidths })),
        a_start_time: this.resources.add(device.createBuffer({ data: startTimes })),
        a_end_time: this.resources.add(device.createBuffer({ data: endTimes })),
        a_start_cap: this.resources.add(device.createBuffer({ data: startCaps })),
        a_end_cap: this.resources.add(device.createBuffer({ data: endCaps })),
      },
      parameters: OVER_BLEND,
    }));
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const globe = viewport.projection === 'globe';
    if (this.device && globe !== this.globe) this.buildModel(this.device, globe);
    if (!this.model) return;
    const elapsed = ((performance.now() - this.startedAt) / 1000) * this.speed;
    const current = this.manualTime ?? this.minTime + (elapsed % this.loopLength);
    this.renderedTime = current;
    const uniforms = {
      ...projectionUniforms(viewport),
      u_current_time: current,
      u_loop_length: this.loopLength,
      u_trail_length: Math.max(this.trailLength, 1e-6),
    };
    (this.model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms =
      uniforms;
    this.model.draw(renderPass);
    if (this.manualTime === undefined) this.invalidate();
  }

  pick(pixel: [number, number], viewport: Viewport): number | null {
    if (this.renderedTime === undefined) return null;
    for (let feature = this.paths.length - 1; feature >= 0; feature--) {
      if (this.featureColors[feature * 4 + 3] === 0) continue;
      const radius = this.widths[feature] * viewport.dpr / 2;
      if (hitsTripTrail(
        this.paths[feature][0], this.pathTimes[feature], pixel, viewport,
        radius, this.renderedTime, this.loopLength, Math.max(this.trailLength, 1e-6),
      )) return feature;
    }
    return null;
  }

  destroy(): void {
    this.resources.destroy();
    this.device = null;
    this.model = null;
    this.renderedTime = undefined;
    this.invalidate = () => {};
  }
}
