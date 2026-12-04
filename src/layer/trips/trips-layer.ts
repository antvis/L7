import { Model } from '@luma.gl/engine';
import type { Device, RenderPass } from '@luma.gl/core';
import type { Viewport, WebMercatorViewport } from '../../engine';
import type { DataTable } from '../../source';
import type { Layer, PickInfo, PickableLayerOptions } from '../layer';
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
import { distToSegmentSq } from '../line/distance';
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

vec2 joinOffset(vec2 incoming, vec2 outgoing, float side, float radius) {
  vec2 incomingNormal = vec2(incoming.y, -incoming.x);
  vec2 outgoingNormal = vec2(outgoing.y, -outgoing.x);
  vec2 sum = incomingNormal + outgoingNormal;
  vec2 miter = length(sum) > 1e-6 ? normalize(sum) : outgoingNormal;
  float scale = radius / max(abs(dot(miter, outgoingNormal)), 0.25);
  return miter * side * scale;
}

void main(void) {
  vec2 previous = mercatorToScreen(a_previous);
  vec2 s = mercatorToScreen(a_start);
  vec2 e = mercatorToScreen(a_end);
  vec2 next = mercatorToScreen(a_next);
  vec2 dir = e - s;
  float lengthPx = length(dir);
  vec2 unitDir = dir / max(lengthPx, 1e-6);
  vec2 incomingVector = s - previous;
  vec2 outgoingVector = next - e;
  vec2 incoming = a_start_cap > 0.5
    ? unitDir
    : normalize(incomingVector);
  vec2 outgoing = a_end_cap > 0.5
    ? unitDir
    : normalize(outgoingVector);
  float radius = a_width * 0.5 * u_dpr;
  float startCap = a_start_cap;
  float endCap = a_end_cap;
  float start = -radius * startCap;
  float end = lengthPx + radius * endCap;
  float along = mix(start, end, a_corner.x);
  vec2 startOffset = joinOffset(incoming, unitDir, a_corner.y, radius);
  vec2 endOffset = joinOffset(unitDir, outgoing, a_corner.y, radius);
  vec2 pos = s + unitDir * along + mix(startOffset, endOffset, a_corner.x);
  gl_Position = screenToNdc(pos);
  v_color = a_color;
  v_screen_position = pos;
  v_segment_start = s;
  v_segment_direction = unitDir;
  v_segment_length = lengthPx;
  v_segment_radius = radius;
  v_segment_start_time = a_start_time;
  v_segment_end_time = a_end_time;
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
  /** 每个 LineString 路径点对应的时间数组，默认读取 timestamps 字段。 */
  getTimestamps?: AccessorValue<number[]>;
  getWidth?: AccessorValue<number>;
  getColor?: AccessorValue<ColorValue>;
  /** 尾迹覆盖的时间长度，默认为整段时间的 20%。 */
  trailLength?: number;
  /** 每秒推进的时间单位，默认 1。 */
  speed?: number;
  /** 固定时间；不传时自动循环。 */
  currentTime?: number;
}

/** 轨迹动画图层：LineString + 逐点时间，显示渐隐尾迹。 */
export class TripsLayer implements Layer {
  readonly id: string;
  readonly data: DataTable;
  readonly visible: boolean;
  readonly pickable: boolean;
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
  needsRedraw: boolean;
  private readonly paths: Point[][][];
  private readonly widths: Float32Array;
  private readonly previous: Float32Array;
  private readonly starts: Float32Array;
  private readonly ends: Float32Array;
  private readonly next: Float32Array;
  private readonly colors: Float32Array;
  private readonly segmentWidths: Float32Array;
  private readonly startTimes: Float32Array;
  private readonly endTimes: Float32Array;
  private readonly startCaps: Float32Array;
  private readonly endCaps: Float32Array;
  private readonly minTime: number;
  private readonly loopLength: number;
  private readonly trailLength: number;
  private readonly speed: number;
  private manualTime?: number;
  private readonly startedAt = performance.now();
  private readonly resources = new ResourceTracker();
  private model: Model | null = null;

  constructor(data: DataTable, options: TripsOptions = {}) {
    this.id = resolveLayerId(options, 'trips-layer');
    this.data = data;
    this.visible = resolveVisible(options);
    this.pickable = resolvePickable(options);
    this.onHover = options.onHover;
    this.onClick = options.onClick;
    this.paths = readPaths(data);
    this.widths = resolveFloats(data, options.getWidth ?? 2);
    const featureColors = resolveColors(data, options.getColor ?? '#47a3ff', resolveOpacity(options));
    const timestampValues = resolveAccessor(
      data,
      options.getTimestamps ?? { field: 'timestamps', fallback: [] },
    ).map(toNumberArray);

    let segmentCount = 0;
    let minTime = Infinity;
    let maxTime = -Infinity;
    for (let index = 0; index < this.paths.length; index++) {
      if (this.paths[index].length !== 1) {
        throw new Error('[l7] TripsLayer v1 仅支持 LineString');
      }
      const path = this.paths[index][0];
      const times = timestampValues[index];
      if (times.length !== path.length) {
        throw new Error('[l7] trips 时间数组长度必须与路径点数一致');
      }
      segmentCount += Math.max(0, path.length - 1);
      for (const time of times) {
        minTime = Math.min(minTime, time);
        maxTime = Math.max(maxTime, time);
      }
    }
    this.minTime = minTime;
    this.loopLength = Math.max(maxTime - minTime, 1e-6);
    this.trailLength = options.trailLength ?? this.loopLength * 0.2;
    this.speed = options.speed ?? 1;
    this.manualTime = options.currentTime;
    this.needsRedraw = options.currentTime === undefined;

    this.previous = new Float32Array(segmentCount * 2);
    this.starts = new Float32Array(segmentCount * 2);
    this.ends = new Float32Array(segmentCount * 2);
    this.next = new Float32Array(segmentCount * 2);
    this.colors = new Float32Array(segmentCount * 4);
    this.segmentWidths = new Float32Array(segmentCount);
    this.startTimes = new Float32Array(segmentCount);
    this.endTimes = new Float32Array(segmentCount);
    this.startCaps = new Float32Array(segmentCount);
    this.endCaps = new Float32Array(segmentCount);
    let segment = 0;
    for (let feature = 0; feature < this.paths.length; feature++) {
      const path = this.paths[feature][0];
      const times = timestampValues[feature];
      for (let index = 0; index < path.length - 1; index++) {
        this.previous.set(path[Math.max(0, index - 1)], segment * 2);
        this.starts.set(path[index], segment * 2);
        this.ends.set(path[index + 1], segment * 2);
        this.next.set(path[Math.min(path.length - 1, index + 2)], segment * 2);
        this.colors.set(featureColors.subarray(feature * 4, feature * 4 + 4), segment * 4);
        this.segmentWidths[segment] = this.widths[feature];
        this.startTimes[segment] = times[index];
        this.endTimes[segment] = times[index + 1];
        this.startCaps[segment] = index === 0 ? 1 : 0;
        this.endCaps[segment] = index === path.length - 2 ? 1 : 0;
        segment++;
      }
    }
  }

  /** 设置固定时间；传 undefined 恢复自动循环。 */
  setTime(time?: number): void {
    this.manualTime = time;
    this.needsRedraw = true;
  }

  build(device: Device): void {
    this.resources.destroy();
    this.model = null;
    if (this.starts.length === 0) return;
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
      instanceCount: this.starts.length / 2,
      attributes: {
        a_previous: this.resources.add(device.createBuffer({ data: this.previous })),
        a_start: this.resources.add(device.createBuffer({ data: this.starts })),
        a_end: this.resources.add(device.createBuffer({ data: this.ends })),
        a_next: this.resources.add(device.createBuffer({ data: this.next })),
        a_corner: this.resources.add(device.createBuffer({ data: SEG_CORNERS })),
        a_color: this.resources.add(device.createBuffer({ data: this.colors })),
        a_width: this.resources.add(device.createBuffer({ data: this.segmentWidths })),
        a_start_time: this.resources.add(device.createBuffer({ data: this.startTimes })),
        a_end_time: this.resources.add(device.createBuffer({ data: this.endTimes })),
        a_start_cap: this.resources.add(device.createBuffer({ data: this.startCaps })),
        a_end_cap: this.resources.add(device.createBuffer({ data: this.endCaps })),
      },
      parameters: OVER_BLEND,
    }));
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    if (!this.model) return;
    const elapsed = ((performance.now() - this.startedAt) / 1000) * this.speed;
    const current = this.manualTime ?? this.minTime + (elapsed % this.loopLength);
    const uniforms = {
      ...projectionUniforms(viewport as WebMercatorViewport),
      u_current_time: current,
      u_loop_length: this.loopLength,
      u_trail_length: Math.max(this.trailLength, 1e-6),
    };
    (this.model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms =
      uniforms;
    this.model.draw(renderPass);
    this.needsRedraw = this.manualTime === undefined;
  }

  pick(pixel: [number, number], viewport: Viewport): number | null {
    for (let feature = 0; feature < this.paths.length; feature++) {
      const tolerance = ((this.widths[feature] / 2 + 2) * viewport.dpr) ** 2;
      const path = this.paths[feature][0];
      let previous = viewport.project(path[0]);
      for (let index = 1; index < path.length; index++) {
        const current = viewport.project(path[index]);
        if (distToSegmentSq(pixel, previous, current) <= tolerance) return feature;
        previous = current;
      }
    }
    return null;
  }

  destroy(): void {
    this.resources.destroy();
    this.model = null;
    this.needsRedraw = false;
  }
}
