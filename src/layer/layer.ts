import type { Device, RenderPass } from '@luma.gl/core';
import type { Viewport } from '../engine/camera';
import type { DataTable } from '../source/table';

/** 视觉通道。 */
export type EncodingChannel = 'color' | 'size' | 'opacity' | 'shape';

/** 图形语法 scale：数据字段 → 视觉值。 */
export interface Scale {
  field: string;
  values: unknown[] | ((datum: unknown) => unknown);
}

/** 图层：(data, encoding, style) 的纯函数描述。 */
export interface LayerData {
  data: DataTable;
  encoding?: Partial<Record<EncodingChannel, Scale>>;
  style?: Record<string, unknown>;
}

/** 图例项：从 scale 自动派生。 */
export interface LegendItem {
  label: string;
  color?: string;
  size?: number;
}

/** 运行时图层接口：Scene 负责在 draw/pick 之前完成 build。 */
export interface Layer {
  build(device: Device): void;
  draw(renderPass: RenderPass, viewport: Viewport): void;
  /** 返回命中要素索引；未命中返回 null */
  pick(pixel: [number, number], viewport: Viewport): number | null;
  destroy(): void;
}
