import { Model } from '@luma.gl/engine';
import type { Device, RenderPass } from '@luma.gl/core';
import { WebMercatorViewport, type Viewport } from '../engine';
import type { DataTable } from '../source';
import { parseColor } from '../utils';
import type { Layer, PickInfo } from './layer';

const TWO_PI = 6.283185307179586;

const VERTEX = `#version 300 es
in vec2 a_pos;
uniform vec2 u_center;
uniform float u_worldSize;
uniform vec2 u_viewport;
uniform float u_bearing;
uniform float u_size;
void main(void) {
  float x = (a_pos.x / 360.0 + 0.5) * u_worldSize;
  float y = (0.5 - asinh(tan(radians(a_pos.y))) / ${TWO_PI.toFixed(15)}) * u_worldSize;
  vec2 d = vec2(x, y) - u_center;
  float b = radians(u_bearing);
  vec2 screen = vec2(
    d.x * cos(b) + d.y * sin(b),
    -d.x * sin(b) + d.y * cos(b)
  ) + u_viewport * 0.5;
  // screen 为 CSS 像素方向（y 向下），转 NDC 需翻转 y 轴（GL 的 NDC y 向上）
  vec2 ndc = vec2(
    screen.x / u_viewport.x * 2.0 - 1.0,
    1.0 - screen.y / u_viewport.y * 2.0
  );
  gl_Position = vec4(ndc, 0.0, 1.0);
  gl_PointSize = u_size;
}
`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform vec4 u_color;
out vec4 fragColor;
void main(void) {
  if (length(gl_PointCoord - 0.5) > 0.5) discard;
  fragColor = u_color;
}
`;

export interface ScatterOptions {
  /** 点直径（px），默认 10 */
  size?: number;
  /** CSS 颜色字符串（#rgb/#rrggbb/#rrggbbaa）或 RGBA 0-1 元组 */
  color?: string | [number, number, number, number];
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
}

/** 散点图层：GeoArrow Point → gl.POINTS。 */
export class ScatterLayer implements Layer {
  readonly data: DataTable;
  readonly size: number;
  readonly color: [number, number, number, number];
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
  private readonly positions: Float32Array;
  private model: Model | null = null;

  constructor(data: DataTable, options: ScatterOptions = {}) {
    this.data = data;
    this.positions = extractPositions(data);
    this.size = options.size ?? 10;
    this.color = parseColor(options.color ?? '#3873d9');
    this.onHover = options.onHover;
    this.onClick = options.onClick;
  }

  build(device: Device): void {
    const buffer = device.createBuffer({ data: this.positions });
    this.model = new Model(device, {
      id: 'scatter-layer',
      vs: VERTEX,
      fs: FRAGMENT,
      topology: 'point-list',
      // v10 要求显式声明 buffer 内存布局，否则属性绑定静默失败（读到默认值 0）
      bufferLayout: [{ name: 'a_pos', stepMode: 'vertex', format: 'float32x2' }],
      vertexCount: this.positions.length / 2,
      attributes: { a_pos: buffer },
      uniforms: {
        u_size: this.size,
        u_color: this.color,
      },
    });
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const vp = viewport as WebMercatorViewport;
    const model = this.model!;
    // luma v10 draw 时读取 props.uniforms，暂无公开 setter（待上游提供后替换）
    (model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms = {
      u_center: vp.centerPixels,
      u_worldSize: vp.worldSize,
      u_viewport: [vp.width, vp.height],
      u_bearing: vp.bearing,
      u_size: this.size * vp.dpr,
      u_color: this.color,
    };
    model.draw(renderPass);
  }

  pick(pixel: [number, number], viewport: Viewport): number | null {
    return pickNearest(
      this.positions,
      pixel,
      viewport,
      (this.size / 2 + 2) * viewport.dpr,
    );
  }

  destroy(): void {
    this.model?.destroy();
    this.model = null;
  }
}

/** CPU 拾取：返回距离 pixel 最近的要素索引，超出 radius 未命中返回 null。v0 O(n)，GPU 拾取留待迭代。 */
export function pickNearest(
  positions: Float32Array,
  pixel: [number, number],
  viewport: Viewport,
  radius: number,
): number | null {
  let best = -1;
  let bestDist = radius * radius;
  for (let i = 0; i < positions.length; i += 2) {
    const [x, y] = viewport.project([positions[i], positions[i + 1]]);
    const dx = x - pixel[0];
    const dy = y - pixel[1];
    const dist = dx * dx + dy * dy;
    if (dist <= bestDist) {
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
