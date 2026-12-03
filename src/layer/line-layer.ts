import { Model } from '@luma.gl/engine';
import type { Device, RenderPass } from '@luma.gl/core';
import type { Viewport, WebMercatorViewport } from '../engine';
import type { DataTable } from '../source';
import type { Layer, PickInfo, CommonLayerOptions } from './layer';
import {
  resolveColors,
  resolveFloats,
  type ColorValue,
  type ValueOrAccessor,
} from './attributes';
import { readPaths, type Point } from './geometry';
import { PROJECT_GLSL, projectionUniforms } from './shader';

// 每段 6 顶点（2 个三角形），角点编码 [端点 0/1, 侧向 ±1]
const SEG_CORNERS = [0, -1, 1, -1, 0, 1, 1, -1, 1, 1, 0, 1];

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

export interface LineOptions extends CommonLayerOptions {
  /** 线宽（px），默认 1；支持按要素映射 */
  width?: ValueOrAccessor<number>;
  /** CSS 颜色或 RGBA 0-1 元组；支持按要素映射 */
  color?: ValueOrAccessor<ColorValue>;
}

/** 线图层：LineString / MultiLineString → 屏幕空间等宽 quad（无 join，v1 从简）。 */
export class LineLayer implements Layer {
  readonly data: DataTable;
  readonly visible: boolean;
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
  /** 逐要素路径（经纬度），CPU 拾取复用 */
  private readonly paths: Point[][][];
  private readonly widths: Float32Array;
  private readonly colors: Float32Array;
  private readonly starts: Float32Array;
  private readonly ends: Float32Array;
  private readonly corners: Float32Array;
  private readonly vertColors: Float32Array;
  private readonly vertWidths: Float32Array;
  private model: Model | null = null;

  constructor(data: DataTable, options: LineOptions = {}) {
    this.data = data;
    this.visible = options.visible ?? true;
    this.onHover = options.onHover;
    this.onClick = options.onClick;
    this.paths = readPaths(data);
    this.widths = resolveFloats(data, options.width ?? 1);
    this.colors = resolveColors(data, options.color ?? '#1890ff', options.opacity ?? 1);

    let segCount = 0;
    for (const paths of this.paths) {
      for (const path of paths) segCount += Math.max(path.length - 1, 0);
    }
    const vertCount = segCount * 6;
    this.starts = new Float32Array(vertCount * 2);
    this.ends = new Float32Array(vertCount * 2);
    this.corners = new Float32Array(vertCount * 2);
    this.vertColors = new Float32Array(vertCount * 4);
    this.vertWidths = new Float32Array(vertCount);

    let vi = 0;
    for (let f = 0; f < this.paths.length; f++) {
      const cr = this.colors[f * 4];
      const cg = this.colors[f * 4 + 1];
      const cb = this.colors[f * 4 + 2];
      const ca = this.colors[f * 4 + 3];
      const width = this.widths[f];
      for (const path of this.paths[f]) {
        for (let j = 0; j < path.length - 1; j++) {
          for (let k = 0; k < 6; k++, vi++) {
            const si = vi * 2;
            this.starts[si] = path[j][0];
            this.starts[si + 1] = path[j][1];
            this.ends[si] = path[j + 1][0];
            this.ends[si + 1] = path[j + 1][1];
            this.corners[si] = SEG_CORNERS[k * 2];
            this.corners[si + 1] = SEG_CORNERS[k * 2 + 1];
            const ci = vi * 4;
            this.vertColors[ci] = cr;
            this.vertColors[ci + 1] = cg;
            this.vertColors[ci + 2] = cb;
            this.vertColors[ci + 3] = ca;
            this.vertWidths[vi] = width;
          }
        }
      }
    }
  }

  build(device: Device): void {
    if (this.starts.length === 0) return;
    this.model = new Model(device, {
      id: 'line-layer',
      vs: VERTEX,
      fs: FRAGMENT,
      topology: 'triangle-list',
      bufferLayout: [
        { name: 'a_start', stepMode: 'vertex', format: 'float32x2' },
        { name: 'a_end', stepMode: 'vertex', format: 'float32x2' },
        { name: 'a_corner', stepMode: 'vertex', format: 'float32x2' },
        { name: 'a_color', stepMode: 'vertex', format: 'float32x4' },
        { name: 'a_width', stepMode: 'vertex', format: 'float32' },
      ],
      vertexCount: this.starts.length / 2,
      attributes: {
        a_start: device.createBuffer({ data: this.starts }),
        a_end: device.createBuffer({ data: this.ends }),
        a_corner: device.createBuffer({ data: this.corners }),
        a_color: device.createBuffer({ data: this.vertColors }),
        a_width: device.createBuffer({ data: this.vertWidths }),
      },
    });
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
    this.model?.destroy();
    this.model = null;
  }
}

/** 点到线段的距离平方（屏幕空间）。 */
export function distToSegmentSq(
  p: [number, number],
  a: [number, number],
  b: [number, number],
): number {
  const abx = b[0] - a[0];
  const aby = b[1] - a[1];
  const apx = p[0] - a[0];
  const apy = p[1] - a[1];
  const lenSq = abx * abx + aby * aby;
  const t = lenSq === 0 ? 0 : Math.max(0, Math.min(1, (apx * abx + apy * aby) / lenSq));
  const dx = apx - t * abx;
  const dy = apy - t * aby;
  return dx * dx + dy * dy;
}
