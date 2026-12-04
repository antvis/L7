import { Model } from '@luma.gl/engine';
import type { Device, RenderPass } from '@luma.gl/core';
import type { Viewport, WebMercatorViewport } from '../../engine';
import type { DataTable } from '../../source';
import type { Layer, PickInfo, PickableLayerOptions } from '../layer';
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
import { distToSegmentSq } from './distance';
import { densifyPath } from '../utils';
import { ResourceTracker } from '../utils/resource-tracker';

// 每段 6 顶点（2 个三角形），角点编码 [端点 0/1, 侧向 ±1]
const SEG_CORNERS = new Float32Array([0, -1, 1, -1, 0, 1, 1, -1, 1, 1, 0, 1]);

const VERTEX = `#version 300 es
in vec2 a_start;
in vec2 a_end;
in vec2 a_corner;
in vec4 a_color;
in float a_width;
out vec4 v_color;
${PROJECT_GLSL}
void main(void) {
  vec2 s = mercatorToScreen(a_start);
  vec2 e = mercatorToScreen(a_end);
  vec2 dir = e - s;
  vec2 normal = vec2(dir.y, -dir.x) / max(length(dir), 1e-6);
  // 线宽为屏幕像素（deck.gl PathLayer 口径），缩放时线宽恒定
  vec2 pos = s + a_corner.x * dir + normal * (a_corner.y * a_width * 0.5 * u_dpr);
  gl_Position = screenToNdc(pos);
  v_color = a_color;
}
`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec4 v_color;
out vec4 fragColor;
void main(void) {
  fragColor = v_color;
}
`;

export interface LineOptions extends PickableLayerOptions {
  /** 线宽（px），默认 1；支持按要素映射 */
  getWidth?: AccessorValue<number>;
  /** 十六进制颜色或 RGBA 0-1 元组；支持按要素映射 */
  getColor?: AccessorValue<ColorValue>;
  /** 类式 API 的路径插值方式；配置式 API 使用独立的 type: 'arc'。 */
  curve?: 'linear' | 'great-circle';
}

/** 线图层：LineString / MultiLineString → 屏幕空间等宽 quad（无 join，v1 从简）。 */
export class LineLayer implements Layer {
  readonly id: string;
  readonly data: DataTable;
  readonly visible: boolean;
  readonly pickable: boolean;
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
  /** 逐要素路径（经纬度），CPU 拾取复用 */
  private readonly paths: Point[][][];
  private readonly widths: Float32Array;
  private readonly colors: Float32Array;
  private readonly starts: Float32Array;
  private readonly ends: Float32Array;
  private readonly segmentColors: Float32Array;
  private readonly segmentWidths: Float32Array;
  private readonly resources = new ResourceTracker();
  private model: Model | null = null;

  constructor(data: DataTable, options: LineOptions = {}) {
    this.id = resolveLayerId(options, 'line-layer');
    this.data = data;
    this.visible = resolveVisible(options);
    this.pickable = resolvePickable(options);
    this.onHover = options.onHover;
    this.onClick = options.onClick;
    const paths = readPaths(data);
    this.paths =
      options.curve === 'great-circle' ? paths.map((paths) => paths.map(densifyPath)) : paths;
    this.widths = resolveFloats(data, options.getWidth ?? 1);
    this.colors = resolveColors(data, options.getColor ?? '#1890ff', resolveOpacity(options));

    let segCount = 0;
    for (const paths of this.paths) {
      for (const path of paths) segCount += Math.max(path.length - 1, 0);
    }
    this.starts = new Float32Array(segCount * 2);
    this.ends = new Float32Array(segCount * 2);
    this.segmentColors = new Float32Array(segCount * 4);
    this.segmentWidths = new Float32Array(segCount);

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
          this.starts[positionOffset] = path[j][0];
          this.starts[positionOffset + 1] = path[j][1];
          this.ends[positionOffset] = path[j + 1][0];
          this.ends[positionOffset + 1] = path[j + 1][1];
          const colorOffset = segmentIndex * 4;
          this.segmentColors[colorOffset] = cr;
          this.segmentColors[colorOffset + 1] = cg;
          this.segmentColors[colorOffset + 2] = cb;
          this.segmentColors[colorOffset + 3] = ca;
          this.segmentWidths[segmentIndex] = width;
          segmentIndex++;
        }
      }
    }
  }

  build(device: Device): void {
    if (this.starts.length === 0) return;
    this.resources.destroy();
    this.model = this.resources.add(new Model(device, {
      id: this.id,
      vs: VERTEX,
      fs: FRAGMENT,
      topology: 'triangle-list',
      isInstanced: true,
      bufferLayout: [
        { name: 'a_start', stepMode: 'instance', format: 'float32x2' },
        { name: 'a_end', stepMode: 'instance', format: 'float32x2' },
        { name: 'a_corner', stepMode: 'vertex', format: 'float32x2' },
        { name: 'a_color', stepMode: 'instance', format: 'float32x4' },
        { name: 'a_width', stepMode: 'instance', format: 'float32' },
      ],
      vertexCount: 6,
      instanceCount: this.starts.length / 2,
      attributes: {
        a_start: this.resources.add(device.createBuffer({ data: this.starts })),
        a_end: this.resources.add(device.createBuffer({ data: this.ends })),
        a_corner: this.resources.add(device.createBuffer({ data: SEG_CORNERS })),
        a_color: this.resources.add(device.createBuffer({ data: this.segmentColors })),
        a_width: this.resources.add(device.createBuffer({ data: this.segmentWidths })),
      },
      parameters: OVER_BLEND,
    }));
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const model = this.model;
    if (!model) return;
    (model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms =
      projectionUniforms(viewport as WebMercatorViewport);
    model.draw(renderPass);
  }

  pick(pixel: [number, number], viewport: Viewport): number | null {
    for (let f = 0; f < this.paths.length; f++) {
      const tolSq = ((this.widths[f] / 2 + 2) * viewport.dpr) ** 2;
      for (const path of this.paths[f]) {
        if (path.length < 2) continue;
        let prev = viewport.project(path[0]);
        for (let j = 1; j < path.length; j++) {
          const cur = viewport.project(path[j]);
          if (distToSegmentSq(pixel, prev, cur) <= tolSq) return f;
          prev = cur;
        }
      }
    }
    return null;
  }

  destroy(): void {
    this.resources.destroy();
    this.model = null;
  }
}
