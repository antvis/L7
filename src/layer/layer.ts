import type { Device, RenderPass } from '@luma.gl/core';
import type { Viewport } from '../engine';
import type { DataTable } from '../source';

/** 拾取信息。 */
export interface PickInfo {
  layer: Layer;
  featureIndex: number;
  /** 容器像素坐标 */
  x: number;
  y: number;
  /** 命中要素的非几何属性 */
  properties: Record<string, unknown> | null;
}

/** 通用图层选项：所有图层共享（deck.gl Layer 通用 prop 思路）。 */
export interface CommonLayerOptions {
  /** 图层透明度 0-1，默认 1 */
  opacity?: number;
  /** 是否可见，默认 true（不可见图层不参与渲染与拾取） */
  visible?: boolean;
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
}

/** 运行时图层接口：Map 负责在 draw/pick 之前完成 build。 */
export interface Layer {
  /** 要素数据；无要素概念的图层（如图片叠加）可缺省 */
  readonly data?: DataTable;
  /** 不可见时 Map 跳过渲染与拾取 */
  readonly visible: boolean;
  /** 图层事件回调（由 Map 在容器上代理后分发） */
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
  /** 异构资源（如图片纹理）的图层可为异步；Map 会 await。 */
  build(device: Device): void | Promise<void>;
  draw(renderPass: RenderPass, viewport: Viewport): void;
  /** 返回命中要素索引；未命中返回 null */
  pick(pixel: [number, number], viewport: Viewport): number | null;
  /**
   * 请求重绘：异步资源（瓦片等）就绪时置位，Map 渲染循环消费后复位。
   */
  needsRedraw?: boolean;
  /**
   * 拾取要素的属性（PickInfo.properties 的来源）。
   * 聚合图层返回单元格统计；默认从 data 行取非几何属性。
   */
  getFeatureProperties?(index: number): Record<string, unknown> | null;
  destroy(): void;
}
