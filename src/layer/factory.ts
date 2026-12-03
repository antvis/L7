import type { Layer } from './layer';
import { PointLayer, type PointOptions } from './point';
import { LineLayer, type LineOptions } from './line';
import { FillLayer, type FillOptions } from './fill';
import { HeatmapLayer, type HeatmapOptions } from './heatmap';
import { GridLayer, type GridOptions } from './grid';
import { HexagonLayer, type HexagonOptions } from './hexagon';
import { ClusterLayer, type ClusterOptions } from './cluster';
import { ImageLayer, type ImageOptions } from './image';
import { IconLayer, type IconOptions } from './icon';
import { TextLayer, type TextOptions } from './text';
import { MaskLayer, type MaskOptions } from './mask';
import { RasterLayer, type RasterOptions } from './raster';
import { resolveData, type DataInput } from '../source';

/** 配置式点图层。 */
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

/** 配置式聚合点图层。 */
export interface ClusterLayerConfig extends ClusterOptions {
  type: 'cluster';
  data: DataInput;
}

/** 配置式图片叠加图层（无 data 字段，url/coordinates 即内容）。 */
export interface ImageLayerConfig extends ImageOptions {
  type: 'image';
}

/** 配置式图标点图层。 */
export interface IconLayerConfig extends IconOptions {
  type: 'icon';
  data: DataInput;
}

/** 配置式文字图层。 */
export interface TextLayerConfig extends TextOptions {
  type: 'text';
  data: DataInput;
}

/** 配置式聚光遮罩图层。 */
export interface MaskLayerConfig extends MaskOptions {
  type: 'mask';
  data: DataInput;
}

/** 配置式栅格瓦片图层（无 data 字段，tiles 模板即内容）。 */
export interface RasterLayerConfig extends RasterOptions {
  type: 'raster';
}

/** 图层配置联合。 */
export type LayerConfig =
  | PointLayerConfig
  | ScatterLayerConfig
  | LineLayerConfig
  | FillLayerConfig
  | HeatmapLayerConfig
  | GridLayerConfig
  | HexagonLayerConfig
  | ClusterLayerConfig
  | ImageLayerConfig
  | IconLayerConfig
  | TextLayerConfig
  | MaskLayerConfig
  | RasterLayerConfig;

/** 配置 → 图层实例：type 分发，数据在此解析。 */
export async function createLayer(config: LayerConfig): Promise<Layer> {
  switch (config.type) {
    case 'point':
    case 'scatter': {
      const { data, ...options } = config;
      return new PointLayer(await resolveData(data), options as PointOptions);
    }
    case 'line': {
      const { data, ...options } = config;
      return new LineLayer(await resolveData(data), options as LineOptions);
    }
    case 'fill': {
      const { data, ...options } = config;
      return new FillLayer(await resolveData(data), options as FillOptions);
    }
    case 'heat': {
      const { data, ...options } = config;
      return new HeatmapLayer(await resolveData(data), options as HeatmapOptions);
    }
    case 'grid': {
      const { data, ...options } = config;
      return new GridLayer(await resolveData(data), options as GridOptions);
    }
    case 'hexagon': {
      const { data, ...options } = config;
      return new HexagonLayer(await resolveData(data), options as HexagonOptions);
    }
    case 'cluster': {
      const { data, ...options } = config;
      return new ClusterLayer(await resolveData(data), options as ClusterOptions);
    }
    case 'image':
      return new ImageLayer(config);
    case 'icon': {
      const { data, ...options } = config;
      return new IconLayer(await resolveData(data), options as IconOptions);
    }
    case 'text': {
      const { data, ...options } = config;
      return new TextLayer(await resolveData(data), options as TextOptions);
    }
    case 'mask': {
      const { data, ...options } = config;
      return new MaskLayer(await resolveData(data), options as MaskOptions);
    }
    case 'raster':
      return new RasterLayer(config);
  }
}
