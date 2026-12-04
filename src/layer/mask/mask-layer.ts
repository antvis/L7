import { Model } from '@luma.gl/engine';
import type { Device, RenderPass } from '@luma.gl/core';
import type { Viewport } from '../../engine';
import type { DataTable } from '../../source';
import type { BaseLayerOptions, Layer } from '../layer';
import {
  OVER_BLEND,
  readPolygons,
  resolveLayerId,
  resolveOpacity,
  resolveVisible,
  type ColorValue,
  type Point,
} from '../utils';
import { parseColor } from '../../utils/color';
import { ResourceTracker } from '../utils/resource-tracker';

// 屏幕空间偶奇测试的最大环顶点数（uniform 数组上限）
const MAX_RING = 128;

// 全屏三角形（无属性），对遮罩多边形外铺暗幕
const VERTEX = `#version 300 es
out vec2 v_uv;
void main(void) {
  vec2 pos = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  v_uv = (pos + 1.0) * 0.5;
  gl_Position = vec4(pos, 0.0, 1.0);
}
`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 v_uv;
uniform vec2 u_ring[${MAX_RING}];  // 环顶点（屏幕物理像素）
uniform int u_ringLen;
uniform vec2 u_screen;
uniform vec4 u_color;
out vec4 fragColor;
void main(void) {
  // v_uv 由 NDC 推导（y=1 为屏幕顶），u_ring 为屏幕 CSS 方向（y 向下），
  // 翻转 v_uv.y 统一到 CSS 方向后再做偶奇测试
  vec2 p = vec2(v_uv.x, 1.0 - v_uv.y) * u_screen;
  bool inside = false;
  for (int i = 0; i < ${MAX_RING}; i++) {
    if (i >= u_ringLen) break;
    int j = (i + u_ringLen - 1) % u_ringLen;
    vec2 a = u_ring[j];
    vec2 b = u_ring[i];
    if ((a.y > p.y) != (b.y > p.y) &&
        p.x < (b.x - a.x) * (p.y - a.y) / (b.y - a.y) + a.x) {
      inside = !inside;
    }
  }
  if (inside) discard;
  fragColor = u_color;
}
`;

export interface MaskOptions extends BaseLayerOptions {
  /** 暗幕颜色（含透明度），默认 #00000080 */
  color?: ColorValue;
}

/**
 * 聚光遮罩图层：首个要素多边形外铺暗幕，多边形内透出（聚光高亮）。
 * 暗幕压暗其下所有内容，放在图层栈前部可保持 L7 图层明亮。
 */
export class MaskLayer implements Layer {
  readonly id: string;
  readonly data: DataTable;
  readonly visible: boolean;
  readonly pickable = false;
  onHover?: never;
  onClick?: never;
  private readonly ring: Point[];
  private readonly projectedRing = new Float32Array(MAX_RING * 2);
  private readonly veil: [number, number, number, number];
  private readonly resources = new ResourceTracker();
  private model: Model | null = null;

  constructor(data: DataTable, options: MaskOptions = {}) {
    this.id = resolveLayerId(options, 'mask-layer');
    this.data = data;
    this.visible = resolveVisible(options);
    const polygons = readPolygons(data);
    if (polygons.length === 0 || polygons[0].length === 0) {
      throw new Error('[l7] mask 图层需要至少一个 Polygon 要素');
    }
    // 聚光语义只取首个要素外环（洞与多多边形留待迭代）
    this.ring = polygons[0][0][0];
    if (this.ring.length > MAX_RING) {
      throw new Error(`[l7] mask 外环最多支持 ${MAX_RING} 个顶点`);
    }
    this.veil = parseColor(options.color ?? '#00000080');
    const opacity = resolveOpacity(options);
    this.veil[3] *= opacity;
  }

  build(device: Device): void {
    this.resources.destroy();
    this.model = this.resources.add(new Model(device, {
      id: this.id,
      vs: VERTEX,
      fs: FRAGMENT,
      topology: 'triangle-list',
      vertexCount: 3,
      bindings: undefined,
      parameters: OVER_BLEND,
    }));
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const model = this.model;
    if (!model) return;
    // 环投影到屏幕像素随帧更新（相机变化自动跟随）
    for (let i = 0; i < this.ring.length; i++) {
      const [x, y] = viewport.project(this.ring[i]);
      this.projectedRing[i * 2] = x;
      this.projectedRing[i * 2 + 1] = y;
    }
    (model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms = {
      u_ring: this.projectedRing,
      u_ringLen: this.ring.length,
      u_screen: [viewport.width, viewport.height],
      u_color: this.veil,
    };
    model.draw(renderPass);
  }

  /** 遮罩为全屏暗幕，无要素可拾取。 */
  pick(): number | null {
    return null;
  }

  destroy(): void {
    this.resources.destroy();
    this.model = null;
  }
}
