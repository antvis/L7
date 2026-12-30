import { Model } from '@luma.gl/engine';
import { Buffer, type Device, type RenderPass } from '@luma.gl/core';
import type { RenderViewport, Viewport } from '../../engine';
import type { DataTable, FeatureId } from '../../source';
import type { LinePosition } from '../../source/geojson';
import { assert } from '../../utils/assert';
import type { FeatureHighlight, FeatureState, FeatureStyleOptions, GlowStyle, Layer, LayerContext, PickInfo } from '../layer';
import {
  resolveColors,
  resolveAccessor,
  resolveFloats,
  type ColorValue,
  type AccessorValue,
} from '../utils';
import { readLinePaths } from '../utils/geometry';
import {
  OVER_BLEND,
  PROJECT_GLSL,
  projectionUniforms,
  resolveLayerId,
  resolveOpacity,
  resolvePickable,
  resolveVisible,
} from '../utils';
import { hitsProjectedPath } from '../utils/path';
import {
  hitsStrokePath,
  isClosedPath,
  lineDistances,
  LINE_JOIN_GLSL,
  LINE_WRAP_GLSL,
  sameLineProjection,
  updateDashDistances,
  type LineCap,
  type LineJoin,
} from '../utils/line-stroke';
import { densifyPath, elevateArcPath, sampleGlobeSegment } from '../utils/geodesic';
import { ResourceTracker } from '../utils/resource-tracker';
import { FeatureStyles } from '../utils/feature-styles';
import { GLOW_FRAGMENT_GLSL, resolveGlow } from '../utils/glow';
import type { ScreenPair } from '../utils/symbol-layout';
import { ElevationScale, type ElevationScaleOptions } from '../utils/elevation-scale';

// 6 vertices per segment (2 triangles); corners encode [endpoint 0/1, side ±1]
const SEG_CORNERS = new Float32Array([0, -1, 1, -1, 0, 1, 1, -1, 1, 1, 0, 1]);

const VERTEX = `#version 300 es
in vec2 a_start;
in vec2 a_end;
in vec4 a_neighbors;
#ifdef ELEVATED
in vec4 a_elevation;
uniform float u_elevation_scale;
#endif
in vec2 a_corner;
in vec4 a_color;
in float a_width;
out vec4 v_color;
#ifdef STROKE_GRADIENT
in vec4 a_end_color;
in vec2 a_gradient_progress;
#endif
#ifdef STROKE_GLOW
in float a_glow_radius;
out vec2 v_glow_coord;
flat out float v_core_radius;
#endif
#ifdef STROKE_ANIMATION
in vec2 a_path_progress;
out float v_path_progress;
#endif
#ifdef ROUND_CAP
out vec2 v_cap;
#endif
#ifdef DASHED
in vec2 a_dash_distance;
in vec2 a_dash_array;
out float v_distance;
flat out vec2 v_dash_array;
#endif
${PROJECT_GLSL}
${LINE_JOIN_GLSL}
${LINE_WRAP_GLSL}
void main(void) {
  if (crossesWrapCut(a_start, a_end)) {
    gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
    return;
  }
#ifdef ELEVATED
  vec4 elevation = a_elevation * u_elevation_scale;
#else
  vec4 elevation = vec4(0.0);
#endif
  vec3 start = projectToScreen(a_start, elevation.x);
  vec3 end = projectToScreen(a_end, elevation.y);
  vec2 s = start.xy;
  vec2 e = end.xy;
  vec2 dir = e - s;
  float segmentLength = length(dir);
  vec2 direction = dir / max(segmentLength, 1e-6);
  float radius = a_width * 0.5 * u_dpr;
#ifdef STROKE_GLOW
  float coreRadius = radius;
  if (radius > 0.0) radius += a_glow_radius * u_dpr;
  v_core_radius = radius > 0.0 ? coreRadius / radius : 1.0;
  v_glow_coord = vec2(0.0, a_corner.y);
#endif
  vec2 previous = crossesWrapCut(a_neighbors.xy, a_start) ? s : projectToScreen(a_neighbors.xy, elevation.z).xy;
  vec2 next = crossesWrapCut(a_end, a_neighbors.zw) ? e : projectToScreen(a_neighbors.zw, elevation.w).xy;
  float progress = a_corner.x;
  vec2 incoming = progress == 0.0 ? s - previous : dir;
  vec2 outgoing = progress == 0.0 ? dir : next - e;
  vec2 normal = vec2(direction.y, -direction.x) * radius;
  vec2 offset = lineJoin(incoming, outgoing, direction, radius, segmentLength, a_corner.y);
#ifdef CUSTOM_JOIN
  if (cross2(incoming, outgoing) * a_corner.y > 0.0) offset = normal;
#endif
  vec2 pos = mix(s, e, progress) + a_corner.y * offset;
#ifdef ROUND_CAP
  v_cap = vec2(0.0);
#endif
#ifdef CUSTOM_CAP
  if (gl_VertexID >= 6 && gl_VertexID < 18) {
    progress = gl_VertexID < 12 ? 0.0 : 1.0;
    bool endpoint = progress == 0.0 ? all(equal(a_neighbors.xy, a_start)) && elevation.z == elevation.x
      : all(equal(a_neighbors.zw, a_end)) && elevation.w == elevation.y;
    float extension = endpoint && segmentLength > 1e-6 ? a_corner.x : 0.0;
    pos = mix(s, e, progress) + a_corner.y * normal + (2.0 * progress - 1.0) * extension * direction * radius;
#ifdef STROKE_GLOW
    v_glow_coord.x = extension;
#endif
#ifdef ROUND_CAP
    v_cap = vec2(extension, a_corner.y);
#endif
  }
#endif
#ifdef CUSTOM_JOIN
  if (gl_VertexID >= JOIN_START) {
    progress = 0.0;
    pos = s;
    vec2 from = s - previous;
    float side = sign(cross2(from, dir));
    if (side != 0.0) {
      vec2 normalFrom = side * normalize(vec2(from.y, -from.x));
      vec2 normalTo = side * vec2(direction.y, -direction.x);
      float angle = atan(cross2(normalFrom, normalTo), dot(normalFrom, normalTo)) * a_corner.x;
      vec2 arc = mat2(cos(angle), sin(angle), -sin(angle), cos(angle)) * normalFrom * radius;
      pos += a_corner.y == 0.0 ? -side * lineJoin(from, dir, direction, radius, segmentLength, -side) : arc;
    }
  }
#endif
  float depth = mix(start.z, end.z, progress);
#ifdef ELEVATED
  // Keep high arcs within the globe's near plane while preserving horizon clipping.
  depth = max(depth, -1.0);
#endif
  gl_Position = screenToNdc(vec3(pos, depth));
  v_color = a_color;
#ifdef STROKE_GRADIENT
  v_color = mix(a_color, a_end_color, mix(a_gradient_progress.x, a_gradient_progress.y, progress));
#endif
#ifdef STROKE_ANIMATION
  v_path_progress = mix(a_path_progress.x, a_path_progress.y, progress);
#endif
#ifdef DASHED
  v_distance = a_dash_distance.x + progress * a_dash_distance.y;
  v_dash_array = a_dash_array;
#endif
}
`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec4 v_color;
#ifdef STROKE_GLOW
in vec2 v_glow_coord;
flat in float v_core_radius;
${GLOW_FRAGMENT_GLSL}
#endif
#ifdef STROKE_ANIMATION
in float v_path_progress;
uniform float u_stroke_animation_progress;
#endif
#ifdef ROUND_CAP
in vec2 v_cap;
#endif
#ifdef DASHED
in float v_distance;
flat in vec2 v_dash_array;
#endif
out vec4 fragColor;
void main(void) {
  if (v_color.a < 0.0) discard;
#ifdef ROUND_CAP
  if (dot(v_cap, v_cap) > 1.0) discard;
#endif
#ifdef DASHED
  if (v_dash_array.x > 0.0 && mod(v_distance, v_dash_array.x + v_dash_array.y) >= v_dash_array.x) discard;
#endif
  fragColor = v_color;
#ifdef STROKE_ANIMATION
  if (u_stroke_animation_progress >= 0.0) {
    float age = fract(u_stroke_animation_progress - v_path_progress);
    fragColor.a *= mix(1.0, 0.28, smoothstep(0.0, 0.24, age));
  }
#endif
#ifdef STROKE_GLOW
#ifdef ROUND_CAP
  float distance = length(v_glow_coord);
#else
  float distance = max(abs(v_glow_coord.x), abs(v_glow_coord.y));
#endif
  if (v_core_radius < 1.0 && distance > v_core_radius) {
    fragColor = shadeGlow(fragColor, v_core_radius, distance);
  }
#endif
}
`;

export interface LineOptions extends FeatureStyleOptions, ElevationScaleOptions {
  /** Line width (px), defaults to 1; per-feature mapping supported */
  strokeWidth?: AccessorValue<number>;
  /** Hex color or RGBA 0-1 tuple; per-feature mapping supported */
  stroke?: AccessorValue<ColorValue>;
  /** Path end color, gradient from stroke by cumulative 3D length; restarts for each subpath. */
  strokeEnd?: AccessorValue<ColorValue>;
  glow?: GlowStyle;
  /** Dash pattern [dash length, gap length] in CSS pixels. null or omitted means solid. */
  strokeDasharray?: AccessorValue<ScreenPair | null>;
  /** A light band travels along each path. duration is the milliseconds per cycle. */
  strokeAnimation?: { duration: number; delay?: number };
  /** Path cap style, defaults to butt. */
  strokeLinecap?: LineCap;
  /** Path join style, defaults to miter. */
  strokeLinejoin?: LineJoin;
  /** Path interpolation for the class-style API; the config-style API uses a separate type: 'arc'. */
  curve?: 'linear' | 'great-circle';
}

/** Draws LineString / MultiLineString with proper joins in screen space. */
export class LineLayer implements Layer {
  readonly id: string;
  readonly data: DataTable;
  readonly visible: boolean;
  readonly pickable: boolean;
  readonly elevationScale: ElevationScale;
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
  /** Per-feature paths (longitude/latitude), reused by CPU picking */
  private readonly sourcePaths: LinePosition[][][];
  private paths: LinePosition[][][];
  private readonly elevated: boolean;
  private readonly greatCircle: boolean;
  private readonly widths: Float32Array;
  private readonly styles: FeatureStyles;
  private readonly endStyles?: FeatureStyles;
  private readonly glow: ReturnType<typeof resolveGlow>;
  private readonly cap: LineCap;
  private readonly join: LineJoin;
  private readonly dashArrays?: (ScreenPair | null)[];
  private dashDistances?: Float32Array;
  private readonly strokeAnimationDuration: number;
  private readonly strokeAnimationDelay: number;
  private startedAt?: number;
  private device: Device | null = null;
  private globe = false;
  private readonly resources = new ResourceTracker();
  private model: Model | null = null;
  private invalidate?: () => void;
  private dashBuffer?: Buffer;
  private dashViewport?: RenderViewport;
  private dashElevationScale?: number;

  constructor(data: DataTable, options: LineOptions = {}, arcPaths?: LinePosition[][][]) {
    this.id = resolveLayerId(options, 'line-layer');
    this.elevationScale = new ElevationScale(options);
    this.data = data;
    this.visible = resolveVisible(options);
    this.pickable = resolvePickable(options);
    this.onHover = options.onHover;
    this.onClick = options.onClick;
    this.strokeAnimationDuration = options.strokeAnimation?.duration ?? 0;
    this.strokeAnimationDelay = options.strokeAnimation?.delay ?? 0;
    this.cap = options.strokeLinecap ?? 'butt';
    this.join = options.strokeLinejoin ?? 'miter';
    this.greatCircle = options.curve === 'great-circle';
    this.sourcePaths = arcPaths ? [] : readLinePaths(data).map((feature) => feature.map((path) =>
      path.filter(([x, y, z = 0], index) => index === 0 ||
        x !== path[index - 1][0] || y !== path[index - 1][1] || z !== (path[index - 1][2] ?? 0)),
    ));
    this.elevated = (arcPaths ?? this.sourcePaths).some((feature) => feature.some((path) =>
      path.some((position) => Boolean(position[2])),
    ));
    this.paths = arcPaths ?? (this.greatCircle ? this.sourcePaths.map((feature) => feature.map((path) =>
      this.elevated ? elevateArcPath(path, 0) : densifyPath(path.map(([x, y]) => [x, y])),
    )) : this.sourcePaths);
    this.widths = resolveFloats(data, options.strokeWidth ?? 1);
    const opacity = resolveOpacity(options);
    this.styles = new FeatureStyles(data, options.featureId, resolveColors(data, options.stroke ?? '#1890ff', opacity), opacity);
    if (options.strokeEnd !== undefined) {
      this.endStyles = new FeatureStyles(data, options.featureId, resolveColors(data, options.strokeEnd, opacity), opacity);
    }
    this.glow = resolveGlow(data, options.glow);

    if (options.strokeDasharray) {
      this.dashArrays = resolveAccessor(data, options.strokeDasharray).map((pattern) => {
        if (pattern == null) return null;
        const [dash, gap] = pattern;
        assert(dash > 0 && gap > 0 && Number.isFinite(dash + gap), 'strokeDasharray requires two positive finite lengths', RangeError);
        return [dash, gap];
      });
    }
  }

  build({ device, viewport, invalidate }: LayerContext): void {
    this.invalidate = invalidate;
    this.device = device;
    this.buildModel(device, viewport);
  }

  private buildModel(device: Device, viewport: Viewport): void {
    const globe = viewport.projection === 'globe';
    this.resources.destroy();
    this.styles.detach();
    this.endStyles?.detach();
    this.model = null;
    this.dashBuffer = undefined;
    this.dashViewport = undefined;
    this.globe = globe;
    if (!this.greatCircle) this.paths = globe ? this.sourcePaths.map((feature) => feature.map((path) => {
      if (path.length < 2) return path;
      const sampled: LinePosition[] = [];
      for (let i = 1; i < path.length; i++) {
        const [x0, y0, z0 = 0] = path[i - 1];
        const [x1, y1, z1 = 0] = path[i];
        sampleGlobeSegment([x0, y0], [x1, y1], (point, t) => {
          sampled.push(this.elevated ? [point[0], point[1], z0 + (z1 - z0) * t] : point);
        });
      }
      sampled.push(path[path.length - 1]);
      return sampled;
    })) : this.sourcePaths;
    let segCount = 0;
    for (const paths of this.paths) {
      for (const path of paths) segCount += Math.max(path.length - 1, 0);
    }
    if (segCount === 0) return;
    const starts = new Float32Array(segCount * 2);
    const ends = new Float32Array(segCount * 2);
    const neighbors = new Float32Array(segCount * 4);
    const elevations = this.elevated ? new Float32Array(segCount * 4) : undefined;
    const segmentWidths = new Float32Array(segCount);
    const segmentGlow = this.glow && new Float32Array(segCount);
    const gradientProgress = this.endStyles && new Float32Array(segCount * 2);
    const offsets = new Uint32Array(this.paths.length + 1);
    const segmentDashes = this.dashArrays && new Float32Array(segCount * 2);
    const pathProgress = this.strokeAnimationDuration > 0 ? new Float32Array(segCount * 2) : undefined;
    this.dashDistances = this.dashArrays && new Float32Array(segCount * 2);
    let segmentIndex = 0;
    for (let f = 0; f < this.paths.length; f++) {
      const width = this.widths[f];
      const phase = (f * 0.61803398875) % 1;
      for (const path of this.paths[f]) {
        if (path.length < 2) continue;
        const closed = isClosedPath(path);
        const distances = gradientProgress && lineDistances(path, viewport);
        const totalDistance = distances?.[path.length - 1] || 1;
        for (let j = 0; j < path.length - 1; j++) {
          const positionOffset = segmentIndex * 2;
          starts[positionOffset] = path[j][0];
          starts[positionOffset + 1] = path[j][1];
          ends[positionOffset] = path[j + 1][0];
          ends[positionOffset + 1] = path[j + 1][1];
          const colorOffset = segmentIndex * 4;
          const previous = path[j - 1] ?? (closed ? path[path.length - 2] : path[j]);
          const next = path[j + 2] ?? (closed ? path[1] : path[j + 1]);
          neighbors[colorOffset] = previous[0];
          neighbors[colorOffset + 1] = previous[1];
          neighbors[colorOffset + 2] = next[0];
          neighbors[colorOffset + 3] = next[1];
          if (elevations) {
            elevations[colorOffset] = path[j][2] ?? 0;
            elevations[colorOffset + 1] = path[j + 1][2] ?? 0;
            elevations[colorOffset + 2] = previous[2] ?? 0;
            elevations[colorOffset + 3] = next[2] ?? 0;
          }
          segmentWidths[segmentIndex] = width;
          if (segmentGlow) segmentGlow[segmentIndex] = this.glow!.radii[f];
          const dash = this.dashArrays?.[f];
          if (dash) segmentDashes!.set(dash, positionOffset);
          if (gradientProgress && distances) {
            gradientProgress[positionOffset] = distances[j] / totalDistance;
            gradientProgress[positionOffset + 1] = distances[j + 1] / totalDistance;
          }
          if (pathProgress) {
            pathProgress[positionOffset] = phase + j / (path.length - 1);
            pathProgress[positionOffset + 1] = phase + (j + 1) / (path.length - 1);
          }
          segmentIndex++;
        }
      }
      offsets[f + 1] = segmentIndex;
    }
    this.dashBuffer = this.dashDistances && this.resources.add(device.createBuffer({
      data: this.dashDistances,
      usage: Buffer.VERTEX | Buffer.COPY_DST,
    }));
    const corners = [...SEG_CORNERS];
    if (this.cap !== 'butt') corners.push(...SEG_CORNERS, ...SEG_CORNERS);
    const joinStart = corners.length / 2;
    if (this.join !== 'miter') {
      const steps = this.join === 'round' ? 8 : 1;
      for (let step = 0; step < steps; step++) corners.push(0, 0, step / steps, 1, (step + 1) / steps, 1);
    }
    this.model = this.resources.add(new Model(device, {
      id: this.id,
      vs: VERTEX,
      fs: FRAGMENT,
      defines: {
        ...(elevations && { ELEVATED: true }),
        ...(pathProgress && { STROKE_ANIMATION: true }),
        ...(segmentGlow && { STROKE_GLOW: true }),
        ...(gradientProgress && { STROKE_GRADIENT: true }),
        ...(this.dashBuffer && { DASHED: true }),
        ...(this.cap !== 'butt' && { CUSTOM_CAP: true }),
        ...(this.cap === 'round' && { ROUND_CAP: true }),
        ...(this.join !== 'miter' && { CUSTOM_JOIN: true, JOIN_START: joinStart }),
      },
      topology: 'triangle-list',
      isInstanced: true,
      bufferLayout: [
        { name: 'a_start', stepMode: 'instance', format: 'float32x2' },
        { name: 'a_end', stepMode: 'instance', format: 'float32x2' },
        { name: 'a_neighbors', stepMode: 'instance', format: 'float32x4' },
        ...(elevations ? [{ name: 'a_elevation', stepMode: 'instance', format: 'float32x4' }] as const : []),
        { name: 'a_corner', stepMode: 'vertex', format: 'float32x2' },
        { name: 'a_color', stepMode: 'instance', format: 'float32x4' },
        { name: 'a_width', stepMode: 'instance', format: 'float32' },
        ...(segmentGlow ? [{ name: 'a_glow_radius', stepMode: 'instance', format: 'float32' }] as const : []),
        ...(gradientProgress ? [
          { name: 'a_end_color', stepMode: 'instance', format: 'float32x4' },
          { name: 'a_gradient_progress', stepMode: 'instance', format: 'float32x2' },
        ] as const : []),
        ...(pathProgress ? [{ name: 'a_path_progress', stepMode: 'instance', format: 'float32x2' }] as const : []),
        ...(this.dashBuffer ? [
          { name: 'a_dash_distance', stepMode: 'instance', format: 'float32x2' },
          { name: 'a_dash_array', stepMode: 'instance', format: 'float32x2' },
        ] as const : []),
      ],
      vertexCount: corners.length / 2,
      instanceCount: segCount,
      attributes: {
        a_start: this.resources.add(device.createBuffer({ data: starts })),
        a_end: this.resources.add(device.createBuffer({ data: ends })),
        a_neighbors: this.resources.add(device.createBuffer({ data: neighbors })),
        ...(elevations && { a_elevation: this.resources.add(device.createBuffer({ data: elevations })) }),
        a_corner: this.resources.add(device.createBuffer({ data: Float32Array.from(corners) })),
        a_color: this.resources.add(this.styles.build(device, offsets)),
        a_width: this.resources.add(device.createBuffer({ data: segmentWidths })),
        ...(segmentGlow && { a_glow_radius: this.resources.add(device.createBuffer({ data: segmentGlow })) }),
        ...(gradientProgress && this.endStyles && {
          a_end_color: this.resources.add(this.endStyles.build(device, offsets)),
          a_gradient_progress: this.resources.add(device.createBuffer({ data: gradientProgress })),
        }),
        ...(pathProgress && { a_path_progress: this.resources.add(device.createBuffer({ data: pathProgress })) }),
        ...(this.dashBuffer && {
          a_dash_distance: this.dashBuffer,
          a_dash_array: this.resources.add(device.createBuffer({ data: segmentDashes! })),
        }),
      },
      parameters: OVER_BLEND,
    }));
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const globe = viewport.projection === 'globe';
    if (this.device && !this.greatCircle && globe !== this.globe) this.buildModel(this.device, viewport);
    const model = this.model;
    if (!model) return;
    const uniforms = projectionUniforms(viewport);
    const scale = this.elevated ? this.elevationScale.sample(this.invalidate) : 1;
    if (this.elevated) uniforms.u_elevation_scale = scale;
    if (this.glow) Object.assign(uniforms, this.glow.uniforms);
    if (this.dashArrays && this.dashDistances && this.dashBuffer) {
      const next = viewport as RenderViewport;
      if (this.dashElevationScale !== scale || !sameLineProjection(this.dashViewport, next)) {
        updateDashDistances(this.paths, this.dashDistances, this.dashArrays, viewport, scale);
        this.dashBuffer.write(this.dashDistances);
        this.dashViewport = next;
        this.dashElevationScale = scale;
      }
    }
    if (this.strokeAnimationDuration > 0) {
      const now = performance.now();
      this.startedAt ??= now;
      const elapsed = now - this.startedAt - this.strokeAnimationDelay;
      uniforms.u_stroke_animation_progress = elapsed < 0 ? -1 : elapsed % this.strokeAnimationDuration / this.strokeAnimationDuration;
      this.invalidate?.();
    }
    (model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms = uniforms;
    model.draw(renderPass);
  }

  pick(pixel: [number, number], viewport: Viewport): number | null {
    const scale = this.elevationScale.value;
    for (let f = this.paths.length - 1; f >= 0; f--) {
      if (!this.styles.visibleAt(f) || this.widths[f] <= 0) continue;
      const dash = this.dashArrays?.[f] ?? undefined;
      const styled = this.cap !== 'butt' || this.join !== 'miter';
      const tolSq = ((this.widths[f] / 2 + 2) * viewport.dpr) ** 2;
      for (const path of this.paths[f]) {
        if (!styled && !dash && hitsProjectedPath(path, pixel, tolSq, viewport, scale)) return f;
        if ((styled || dash || path.length > 2) && hitsStrokePath(path, pixel, this.widths[f], viewport, dash, this.cap, this.join, scale)) return f;
      }
    }
    return null;
  }

  getFeatureId(index: number): FeatureId {
    return this.styles.idAt(index);
  }

  hasStableFeatureId(id: FeatureId): boolean {
    return this.styles.hasStableId(id);
  }

  setFeatureStates(updates: ReadonlyMap<FeatureId, FeatureState | null>): void {
    this.styles.set(updates, 'stroke');
    this.endStyles?.set(updates, 'stroke');
    this.invalidate?.();
  }

  setFeatureHighlights(updates: ReadonlyMap<FeatureId, FeatureHighlight | null>): void {
    this.styles.set(updates, 'stroke', true);
    this.endStyles?.set(updates, 'stroke', true);
    this.invalidate?.();
  }

  destroy(): void {
    this.resources.destroy();
    this.device = null;
    this.styles.detach();
    this.endStyles?.detach();
    this.model = null;
    this.invalidate = undefined;
    this.dashBuffer = undefined;
    this.dashViewport = undefined;
  }
}
