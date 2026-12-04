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

/** 所有图层共享的基础配置。 */
export interface BaseLayerOptions {
  /** 图层唯一标识。配置式 API 必填；类式 API 未提供时使用图层默认名。 */
  id?: string;
  /** 图层透明度 0-1，默认 1 */
  opacity?: number;
  /** 是否可见，默认 true（不可见图层不参与渲染与拾取） */
  visible?: boolean;
}

/** 支持要素拾取的图层配置（deck.gl pickable 语义）。 */
export interface PickableLayerOptions extends BaseLayerOptions {
  /** 是否参与拾取，默认 false；提供事件回调时自动视为 true。 */
  pickable?: boolean;
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
}

/** @deprecated 使用 BaseLayerOptions 或 PickableLayerOptions。 */
export type CommonLayerOptions = PickableLayerOptions;

/** 运行时图层接口：Map 负责在 draw/pick 之前完成 build。 */
export interface Layer {
  /** 场景内稳定标识。 */
  readonly id: string;
  /** 要素数据；无要素概念的图层（如图片叠加）可缺省 */
  readonly data?: DataTable;
  /** 不可见时 Map 跳过渲染与拾取 */
  readonly visible: boolean;
  /** false 时 Map 跳过该图层的拾取。 */
  readonly pickable: boolean;
  /** 图层事件回调（由 Map 在容器上代理后分发） */
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
  /** 异构资源（如图片纹理）的图层可为异步；Map 会 await。 */
  build(device: Device, signal?: AbortSignal): void | Promise<void>;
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
