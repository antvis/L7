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
import { PROJECT_GLSL, projectionUniforms } from './shader';

const VERTEX = `#version 300 es
in vec2 a_pos;
in float a_size;
in vec4 a_color;
out vec4 v_color;
${PROJECT_GLSL}
void main(void) {
  gl_Position = screenToNdc(mercatorToScreen(a_pos));
  gl_PointSize = a_size * u_dpr;
  v_color = a_color;
}
`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec4 v_color;
out vec4 fragColor;
void main(void) {
  if (length(gl_PointCoord - 0.5) > 0.5) discard;
  fragColor = v_color;
}
`;

export interface ScatterOptions extends CommonLayerOptions {
  /** 点直径（px），默认 10；支持按要素映射 */
  size?: ValueOrAccessor<number>;
  /** CSS 颜色或 RGBA 0-1 元组；支持按要素映射 */
  color?: ValueOrAccessor<ColorValue>;
}

/** 散点图层：GeoArrow Point → gl.POINTS，尺寸/颜色支持逐要素映射。 */
export class ScatterLayer implements Layer {
  readonly data: DataTable;
  readonly visible: boolean;
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
  private readonly positions: Float32Array;
  private readonly sizes: Float32Array;
  private readonly colors: Float32Array;
  private model: Model | null = null;

  constructor(data: DataTable, options: ScatterOptions = {}) {
    this.data = data;
    this.positions = extractPositions(data);
    this.sizes = resolveFloats(data, options.size ?? 10);
    this.colors = resolveColors(data, options.color ?? '#3873d9', options.opacity ?? 1);
    this.visible = options.visible ?? true;
    this.onHover = options.onHover;
    this.onClick = options.onClick;
  }

  build(device: Device): void {
    this.model = new Model(device, {
      id: 'scatter-layer',
      vs: VERTEX,
      fs: FRAGMENT,
      topology: 'point-list',
      // v10 要求显式声明 buffer 内存布局，否则属性绑定静默失败（读到默认值 0）
      bufferLayout: [
        { name: 'a_pos', stepMode: 'vertex', format: 'float32x2' },
        { name: 'a_size', stepMode: 'vertex', format: 'float32' },
        { name: 'a_color', stepMode: 'vertex', format: 'float32x4' },
      ],
      vertexCount: this.positions.length / 2,
      attributes: {
        a_pos: device.createBuffer({ data: this.positions }),
        a_size: device.createBuffer({ data: this.sizes }),
        a_color: device.createBuffer({ data: this.colors }),
      },
    });
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const model = this.model!;
    // luma v10 draw 时读取 props.uniforms，暂无公开 setter（待上游提供后替换）
    (model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms =
      projectionUniforms(viewport as WebMercatorViewport);
    model.draw(renderPass);
  }

  pick(pixel: [number, number], viewport: Viewport): number | null {
    return pickNearest(this.positions, pixel, viewport, this.sizes);
  }

  destroy(): void {
    this.model?.destroy();
    this.model = null;
  }
}

/**
 * CPU 拾取：返回距离 pixel 最近的要素索引，超出半径未命中返回 null。
 * radius 传数值为统一半径（物理像素），传 Float32Array 为逐要素尺寸（px）。
 * v0 O(n)，GPU 拾取留待迭代。
 */
export function pickNearest(
  positions: Float32Array,
  pixel: [number, number],
  viewport: Viewport,
  radius: number | Float32Array,
): number | null {
  let best = -1;
  let bestDist = Infinity;
  for (let i = 0; i < positions.length; i += 2) {
    const r =
      (typeof radius === 'number' ? radius : radius[i / 2] / 2 + 2) * viewport.dpr;
    const [x, y] = viewport.project([positions[i], positions[i + 1]]);
    const dx = x - pixel[0];
    const dy = y - pixel[1];
    const dist = dx * dx + dy * dy;
    if (dist <= r * r && dist < bestDist) {
      best = i / 2;
      bestDist = dist;
    }
  }
  return best >= 0 ? best : null;
}

/** 从 GeoArrow Point 列提取平面坐标（仅支持 Point）。 */
export function extractPositions(data: DataTable): Float32Array {
  const geometry = data.arrow.getChild(data.geometryColumn ?? 'geometry');
  const out = new Float32Array(data.length * 2);
  if (!geometry) return out;
  // FixedSizeList 的唯一子列是交织的平面坐标
  const coords = geometry.getChildAt(0)!;
  for (let i = 0; i < data.length * 2; i++) {
    out[i] = coords.get(i);
  }
  return out;
}
