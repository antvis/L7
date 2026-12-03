import type { Layer } from './layer';
import { PointLayer, type PointOptions } from './point';
import { LineLayer, type LineOptions } from './line';
import { FillLayer, type FillOptions } from './fill';
import { HeatmapLayer, type HeatmapOptions } from './heatmap';
import { GridLayer, type GridOptions } from './grid';
import { HexagonLayer, type HexagonOptions } from './hexagon';
import { resolveData, type DataInput } from '../source';

/** 配置式点图层（addLayer({...})）。 */
export interface PointLayerConfig extends PointOptions {
  type: 'point';
  data: DataInput;
}

/** 兼容别名：早期版本的 type 值。 */
export interface ScatterLayerConfig extends Omit<PointLayerConfig, 'type'> {
  type: 'scatter';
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

/** 配置式热力图层。 */
export interface HeatmapLayerConfig extends HeatmapOptions {
  type: 'heat';
  data: DataInput;
}

/** 配置式方格聚合图层。 */
export interface GridLayerConfig extends GridOptions {
  type: 'grid';
  data: DataInput;
}

/** 配置式蜂窝聚合图层。 */
export interface HexagonLayerConfig extends HexagonOptions {
  type: 'hexagon';
  data: DataInput;
}

/** 图层配置联合。 */
export type LayerConfig =
  | PointLayerConfig
  | ScatterLayerConfig
  | LineLayerConfig
  | FillLayerConfig
  | HeatmapLayerConfig
  | GridLayerConfig
  | HexagonLayerConfig;

/** 配置 → 图层实例：type 分发，数据在此解析。 */
export async function createLayer(config: LayerConfig): Promise<Layer> {
  const { type, data, ...options } = config;
  const table = await resolveData(data);
  switch (type) {
    case 'point':
    case 'scatter':
      return new PointLayer(table, options as PointOptions);
    case 'line':
      return new LineLayer(table, options as LineOptions);
    case 'fill':
      return new FillLayer(table, options as FillOptions);
    case 'heat':
      return new HeatmapLayer(table, options as HeatmapOptions);
    case 'grid':
      return new GridLayer(table, options as GridOptions);
    case 'hexagon':
      return new HexagonLayer(table, options as HexagonOptions);
  }
}
