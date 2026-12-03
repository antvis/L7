import type { Device, RenderPass } from '@luma.gl/core';
import type { Viewport } from '../engine/camera';
import type { DataTable } from '../source/table';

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

/** 运行时图层接口：Map 负责在 draw/pick 之前完成 build。 */
export interface Layer {
  readonly data: DataTable;
  /** 图层事件回调（由 Map 在容器上代理后分发） */
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
  build(device: Device): void;
  draw(renderPass: RenderPass, viewport: Viewport): void;
  /** 返回命中要素索引；未命中返回 null */
  pick(pixel: [number, number], viewport: Viewport): number | null;
  destroy(): void;
}
