import { Model } from '@luma.gl/engine';
import { Buffer, type Device, type RenderPass } from '@luma.gl/core';
import type { RenderViewport, Viewport } from '../../engine';
import type { DataTable } from '../../source';
import type { Layer, LayerContext, PickInfo, PickableLayerOptions } from '../layer';
import {
  resolveColors,
  resolveFloats,
  type ColorValue,
  type AccessorValue,
} from '../utils';
import { readPaths, type Point } from '../utils';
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
  LINE_JOIN_GLSL,
  LINE_WRAP_GLSL,
  sameLineProjection,
  updateDashDistances,
} from '../utils/line-stroke';
import { densifyPath, sampleGlobeSegment } from '../utils/geodesic';
import { ResourceTracker } from '../utils/resource-tracker';

// 每段 6 顶点（2 个三角形），角点编码 [端点 0/1, 侧向 ±1]
const SEG_CORNERS = new Float32Array([0, -1, 1, -1, 0, 1, 1, -1, 1, 1, 0, 1]);

const VERTEX = `#version 300 es
in vec2 a_start;
in vec2 a_end;
in vec4 a_neighbors;
in vec2 a_corner;
in vec4 a_color;
in float a_width;
out vec4 v_color;
#ifdef DASHED
in vec2 a_dash_distance;
out float v_distance;
#endif
${PROJECT_GLSL}
${LINE_JOIN_GLSL}
${LINE_WRAP_GLSL}
void main(void) {
  if (crossesWrapCut(a_start, a_end)) {
    gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
    return;
  }
  vec3 start = projectToScreen(a_start);
  vec3 end = projectToScreen(a_end);
  vec2 s = start.xy;
  vec2 e = end.xy;
  vec2 dir = e - s;
  float segmentLength = length(dir);
  vec2 direction = dir / max(segmentLength, 1e-6);
  float radius = a_width * 0.5 * u_dpr;
  vec2 offset;
  if (a_corner.x == 0.0) {
    vec2 previous = crossesWrapCut(a_neighbors.xy, a_start) ? s : projectToScreen(a_neighbors.xy).xy;
    offset = lineJoin(s - previous, dir, direction, radius);
  } else {
    vec2 next = crossesWrapCut(a_end, a_neighbors.zw) ? e : projectToScreen(a_neighbors.zw).xy;
    offset = lineJoin(dir, next - e, direction, radius);
  }
  vec2 pos = mix(s, e, a_corner.x) + a_corner.y * offset;
  gl_Position = screenToNdc(vec3(pos, mix(start.z, end.z, a_corner.x)));
  v_color = a_color;
#ifdef DASHED
  v_distance = a_dash_distance.x + a_corner.x * a_dash_distance.y;
#endif
}
`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec4 v_color;
#ifdef DASHED
uniform vec2 u_dash_array;
in float v_distance;
#endif
out vec4 fragColor;
void main(void) {
#ifdef DASHED
  if (mod(v_distance, u_dash_array.x + u_dash_array.y) >= u_dash_array.x) discard;
#endif
  fragColor = v_color;
}
`;

export interface LineOptions extends PickableLayerOptions {
  /** 线宽（px），默认 1；支持按要素映射 */
  getWidth?: AccessorValue<number>;
  /** 十六进制颜色或 RGBA 0-1 元组；支持按要素映射 */
  getColor?: AccessorValue<ColorValue>;
  /** 整层统一的虚线 [线段长度, 间隔长度]，单位为 CSS 像素，均为正有限值。默认实线。 */
  getDashArray?: readonly [dash: number, gap: number];
  /** 类式 API 的路径插值方式；配置式 API 使用独立的 type: 'arc'。 */
  curve?: 'linear' | 'great-circle';
}

/** 在屏幕空间绘制带折点连接的 LineString / MultiLineString。 */
export class LineLayer implements Layer {
  readonly id: string;
  readonly data: DataTable;
  readonly visible: boolean;
  readonly pickable: boolean;
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
  /** 逐要素路径（经纬度），CPU 拾取复用 */
  private readonly sourcePaths: Point[][][];
  private paths: Point[][][];
  private readonly greatCircle: boolean;
  private readonly widths: Float32Array;
  private readonly colors: Float32Array;
  private readonly dashArray?: readonly [number, number];
  private dashDistances?: Float32Array;
  private device: Device | null = null;
  private globe = false;
  private readonly resources = new ResourceTracker();
  private model: Model | null = null;
  private dashBuffer?: Buffer;
  private dashViewport?: RenderViewport;

  constructor(data: DataTable, options: LineOptions = {}) {
    this.id = resolveLayerId(options, 'line-layer');
    this.data = data;
    this.visible = resolveVisible(options);
    this.pickable = resolvePickable(options);
    this.onHover = options.onHover;
    this.onClick = options.onClick;
    const paths = readPaths(data);
    this.greatCircle = options.curve === 'great-circle';
    this.sourcePaths = paths.map((feature) => feature.map((path) => {
      const distinct = path.filter(([x, y], index) =>
        index === 0 || x !== path[index - 1][0] || y !== path[index - 1][1]);
      return this.greatCircle ? densifyPath(distinct) : distinct;
    }));
    this.paths = this.sourcePaths;
    this.widths = resolveFloats(data, options.getWidth ?? 1);
    this.colors = resolveColors(data, options.getColor ?? '#1890ff', resolveOpacity(options));

    if (options.getDashArray) {
      const [dash, gap] = options.getDashArray;
      if (!(dash > 0 && gap > 0 && Number.isFinite(dash + gap))) {
        throw new RangeError('getDashArray requires two positive finite lengths');
      }
      this.dashArray = [dash, gap];
    }
  }

  build({ device, viewport }: LayerContext): void {
    this.device = device;
    this.buildModel(device, viewport.projection === 'globe');
  }

  private buildModel(device: Device, globe: boolean): void {
    this.resources.destroy();
    this.model = null;
    this.dashBuffer = undefined;
    this.dashViewport = undefined;
    this.globe = globe;
    this.paths = globe && !this.greatCircle ? this.sourcePaths.map((feature) => feature.map((path) => {
      if (path.length < 2) return path;
      const sampled: Point[] = [];
      for (let i = 1; i < path.length; i++) {
        sampleGlobeSegment(path[i - 1], path[i], (point) => sampled.push(point));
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
    const segmentColors = new Float32Array(segCount * 4);
    const segmentWidths = new Float32Array(segCount);
    this.dashDistances = this.dashArray && new Float32Array(segCount * 2);
    let segmentIndex = 0;
    for (let f = 0; f < this.paths.length; f++) {
      const cr = this.colors[f * 4];
      const cg = this.colors[f * 4 + 1];
      const cb = this.colors[f * 4 + 2];
      const ca = this.colors[f * 4 + 3];
      const width = this.widths[f];
      for (const path of this.paths[f]) {
        for (let j = 0; j < path.length - 1; j++) {
          const positionOffset = segmentIndex * 2;
          starts[positionOffset] = path[j][0];
          starts[positionOffset + 1] = path[j][1];
          ends[positionOffset] = path[j + 1][0];
          ends[positionOffset + 1] = path[j + 1][1];
          const colorOffset = segmentIndex * 4;
          neighbors.set(path[j - 1] ?? path[j], colorOffset);
          neighbors.set(path[j + 2] ?? path[j + 1], colorOffset + 2);
          segmentColors[colorOffset] = cr;
          segmentColors[colorOffset + 1] = cg;
          segmentColors[colorOffset + 2] = cb;
          segmentColors[colorOffset + 3] = ca;
          segmentWidths[segmentIndex] = width;
          segmentIndex++;
        }
      }
    }
    this.dashBuffer = this.dashDistances && this.resources.add(device.createBuffer({
      data: this.dashDistances,
      usage: Buffer.VERTEX | Buffer.COPY_DST,
    }));
    this.model = this.resources.add(new Model(device, {
      id: this.id,
      vs: VERTEX,
      fs: FRAGMENT,
      defines: this.dashBuffer ? { DASHED: true } : {},
      topology: 'triangle-list',
      isInstanced: true,
      bufferLayout: [
        { name: 'a_start', stepMode: 'instance', format: 'float32x2' },
        { name: 'a_end', stepMode: 'instance', format: 'float32x2' },
        { name: 'a_neighbors', stepMode: 'instance', format: 'float32x4' },
        { name: 'a_corner', stepMode: 'vertex', format: 'float32x2' },
        { name: 'a_color', stepMode: 'instance', format: 'float32x4' },
        { name: 'a_width', stepMode: 'instance', format: 'float32' },
        ...(this.dashBuffer ? [{ name: 'a_dash_distance', stepMode: 'instance', format: 'float32x2' } as const] : []),
      ],
      vertexCount: 6,
      instanceCount: segCount,
      attributes: {
        a_start: this.resources.add(device.createBuffer({ data: starts })),
        a_end: this.resources.add(device.createBuffer({ data: ends })),
        a_neighbors: this.resources.add(device.createBuffer({ data: neighbors })),
        a_corner: this.resources.add(device.createBuffer({ data: SEG_CORNERS })),
        a_color: this.resources.add(device.createBuffer({ data: segmentColors })),
        a_width: this.resources.add(device.createBuffer({ data: segmentWidths })),
        ...(this.dashBuffer && { a_dash_distance: this.dashBuffer }),
      },
      parameters: OVER_BLEND,
    }));
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const globe = viewport.projection === 'globe';
    if (this.device && !this.greatCircle && globe !== this.globe) this.buildModel(this.device, globe);
    const model = this.model;
    if (!model) return;
    const uniforms = projectionUniforms(viewport);
    if (this.dashArray && this.dashDistances && this.dashBuffer) {
      const next = viewport as RenderViewport;
      if (!sameLineProjection(this.dashViewport, next)) {
        updateDashDistances(this.paths, this.dashDistances, this.dashArray[0] + this.dashArray[1], viewport);
        this.dashBuffer.write(this.dashDistances);
        this.dashViewport = next;
      }
      uniforms.u_dash_array = this.dashArray;
    }
    (model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms =
      uniforms;
    model.draw(renderPass);
  }

  pick(pixel: [number, number], viewport: Viewport): number | null {
    for (let f = 0; f < this.paths.length; f++) {
      const tolSq = ((this.widths[f] / 2 + 2) * viewport.dpr) ** 2;
      for (const path of this.paths[f]) {
        if (!this.dashArray && hitsProjectedPath(path, pixel, tolSq, viewport)) return f;
        if ((this.dashArray || path.length > 2) &&
          hitsStrokePath(path, pixel, this.widths[f], viewport, this.dashArray)) return f;
      }
    }
    return null;
  }

  destroy(): void {
    this.resources.destroy();
    this.device = null;
    this.model = null;
    this.dashBuffer = undefined;
    this.dashViewport = undefined;
  }
}
