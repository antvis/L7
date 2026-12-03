import type { Layer } from './layer';
import { ScatterLayer, type ScatterOptions } from './scatter-layer';
import { LineLayer, type LineOptions } from './line-layer';
import { FillLayer, type FillOptions } from './fill-layer';
import { resolveData, type DataInput } from '../source';

/** 配置式散点图层（addLayer({...})）。 */
export interface ScatterLayerConfig extends ScatterOptions {
  type: 'scatter';
  data: DataInput;
}

/** 配置式线图层。 */
export interface LineLayerConfig extends LineOptions {
  type: 'line';
  data: DataInput;
}

/** 配置式面图层。 */
export interface FillLayerConfig extends FillOptions {
  type: 'fill';
  data: DataInput;
}

/** 图层配置联合。 */
export type LayerConfig = ScatterLayerConfig | LineLayerConfig | FillLayerConfig;

/** 配置 → 图层实例：type 分发，数据在此解析。 */
export async function createLayer(config: LayerConfig): Promise<Layer> {
  const { type, data, ...options } = config;
  const table = await resolveData(data);
  switch (type) {
    case 'scatter':
      return new ScatterLayer(table, options as ScatterOptions);
    case 'line':
      return new LineLayer(table, options as LineOptions);
    case 'fill':
      return new FillLayer(table, options as FillOptions);
  }
}
