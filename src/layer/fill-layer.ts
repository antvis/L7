import { Model } from '@luma.gl/engine';
import type { Device, RenderPass } from '@luma.gl/core';
import earcut from 'earcut';
import type { Viewport, WebMercatorViewport } from '../engine';
import type { DataTable } from '../source';
import type { Layer, PickInfo, CommonLayerOptions } from './layer';
import {
  resolveColors,
  type ColorValue,
  type ValueOrAccessor,
} from './attributes';
import { readPolygons, type Point } from './geometry';
import { PROJECT_GLSL, projectionUniforms } from './shader';

const VERTEX = `#version 300 es
in vec2 a_pos;
in vec4 a_color;
out vec4 v_color;
${PROJECT_GLSL}
void main(void) {
  gl_Position = screenToNdc(mercatorToScreen(a_pos));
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

export interface FillOptions extends CommonLayerOptions {
  /** CSS 颜色或 RGBA 0-1 元组；支持按要素映射 */
  color?: ValueOrAccessor<ColorValue>;
}

/** 面图层：Polygon / MultiPolygon → earcut 三角剖分填充（deck.gl SolidPolygonLayer 同款方案）。 */
export class FillLayer implements Layer {
  readonly data: DataTable;
  readonly visible: boolean;
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
  /** 逐要素多边形（经纬度），CPU 拾取复用 */
  private readonly polygons: Point[][][][];
  private readonly positions: Float32Array;
  private readonly vertColors: Float32Array;
  private model: Model | null = null;

  constructor(data: DataTable, options: FillOptions = {}) {
    this.data = data;
    this.visible = options.visible ?? true;
    this.onHover = options.onHover;
    this.onClick = options.onClick;
    this.polygons = readPolygons(data);
    const colors = resolveColors(data, options.color ?? '#1890ff', options.opacity ?? 1);

    // 三角剖分（构造期完成，无需 GPU）→ 展开为独立三角形顶点
    const pos: number[] = [];
    const col: number[] = [];
    for (let f = 0; f < this.polygons.length; f++) {
      const c = [colors[f * 4], colors[f * 4 + 1], colors[f * 4 + 2], colors[f * 4 + 3]];
      for (const rings of this.polygons[f]) {
        for (const tri of triangulate(rings)) {
          for (const ring of tri) {
            pos.push(ring[0], ring[1]);
            col.push(c[0], c[1], c[2], c[3]);
          }
        }
      }
    }
    this.positions = Float32Array.from(pos);
    this.vertColors = Float32Array.from(col);
  }

  build(device: Device): void {
    if (this.positions.length === 0) return;
    this.model = new Model(device, {
      id: 'fill-layer',
      vs: VERTEX,
      fs: FRAGMENT,
      topology: 'triangle-list',
      bufferLayout: [
        { name: 'a_pos', stepMode: 'vertex', format: 'float32x2' },
        { name: 'a_color', stepMode: 'vertex', format: 'float32x4' },
      ],
      vertexCount: this.positions.length / 2,
      attributes: {
        a_pos: device.createBuffer({ data: this.positions }),
        a_color: device.createBuffer({ data: this.vertColors }),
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

  /** 屏幕空间偶奇规则：所有环统一计数，洞自动抵消。 */
  pick(pixel: [number, number], viewport: Viewport): number | null {
    for (let f = 0; f < this.polygons.length; f++) {
      let inside = false;
      for (const rings of this.polygons[f]) {
        for (const ring of rings) {
          if (ring.length < 3) continue;
          let prev = viewport.project(ring[ring.length - 1]);
          for (let i = 0; i < ring.length; i++) {
            const cur = viewport.project(ring[i]);
            if (
              prev[1] > pixel[1] !== cur[1] > pixel[1] &&
              pixel[0] <
                ((cur[0] - prev[0]) * (pixel[1] - prev[1])) / (cur[1] - prev[1]) + prev[0]
            ) {
              inside = !inside;
            }
            prev = cur;
          }
        }
      }
      if (inside) return f;
    }
    return null;
  }

  destroy(): void {
    this.model?.destroy();
    this.model = null;
  }
}

/** 单个多边形（含洞）→ 三角形顶点序列 [环点, 环点, 环点] × N。 */
export function triangulate(rings: Point[][]): Point[][] {
  const flat: number[] = [];
  const holeIndices: number[] = [];
  for (const ring of rings) {
    if (ring.length < 3) continue;
    if (flat.length > 0) holeIndices.push(flat.length / 2);
    for (const point of ring) flat.push(point[0], point[1]);
  }
  if (flat.length === 0) return [];
  const indices = earcut(flat, holeIndices);
  const tris: Point[][] = [];
  for (let i = 0; i < indices.length; i += 3) {
    tris.push([
      [flat[indices[i] * 2], flat[indices[i] * 2 + 1]],
      [flat[indices[i + 1] * 2], flat[indices[i + 1] * 2 + 1]],
      [flat[indices[i + 2] * 2], flat[indices[i + 2] * 2 + 1]],
    ] as Point[]);
  }
  return tris;
}
