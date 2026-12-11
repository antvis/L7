import type { Layer, LayerDisplayOptions } from './layer';
import { PointLayer, type PointOptions } from './point';
import { LineLayer, type LineOptions } from './line';
import { ArcLayer, type ArcOptions } from './arc';
import { PolygonLayer, type PolygonOptions } from './polygon';
import { HeatmapLayer, type HeatmapOptions } from './heatmap';
import { WindLayer, type WindOptions } from './wind';
import { GridLayer, type GridOptions } from './grid';
import { HexagonLayer, type HexagonOptions } from './hexagon';
import { ClusterLayer, type ClusterOptions } from './cluster';
import { BitmapLayer, type BitmapOptions } from './bitmap';
import { IconLayer, type IconOptions } from './icon';
import { TextLayer, type TextOptions } from './text';
import type { ScreenPair } from './utils/symbol-layout';
import { MaskLayer, type MaskOptions } from './mask';
import { RasterTileLayer, type RasterTileOptions } from './raster-tile';
import { TerrainTileLayer, type TerrainTileOptions } from './terrain-tile';
import { MvtLayer, type MvtOptions } from './mvt';
import { CogLayer, type CogOptions } from './cog';
import { TripsLayer, type TripsOptions } from './trips';
import { ColumnLayer, type ColumnOptions } from './column';
import {
  TerrainLayer,
  type TerrainData,
  type TerrainImageData,
  type TerrainOptions,
} from './terrain';
import { ModelLayer, type ModelOptions } from './model';
import {
  PointCloudLayer,
  type PointCloudData,
  type PointCloudOptions,
} from './point-cloud';
import {
  resolveData,
  type DataInput,
  type Feature,
  type FeatureId,
  type FeatureCollection,
} from '../source';
import type { ColorValue, SerializableAccessorValue } from './utils';

interface IdentifiedLayerConfig extends LayerDisplayOptions {
  /** 配置式 API 中必填，保证 AI、更新与事件绑定都有稳定引用。 */
  id: string;
}

export type PointLayerConfig = Omit<PointOptions, 'id'> & IdentifiedLayerConfig & {
  type: 'point';
  data: DataInput;
};

export type LineLayerConfig = Omit<LineOptions, 'id' | 'curve'> & IdentifiedLayerConfig & {
  type: 'line';
  data: DataInput;
};

/** 大圆弧线：复用 LineLayer 渲染内核，配置层不暴露 curve 开关。 */
export type ArcLayerConfig = Omit<ArcOptions, 'id'> & IdentifiedLayerConfig & {
  type: 'arc';
  data: DataInput;
};

export type PolygonLayerConfig = Omit<PolygonOptions, 'id'> & IdentifiedLayerConfig & {
  type: 'polygon';
  data: DataInput;
};

export type HeatmapLayerConfig = Omit<HeatmapOptions, 'id'> & IdentifiedLayerConfig & {
  type: 'heatmap';
  data: DataInput;
};

export type WindLayerConfig = Omit<WindOptions, 'id'> & IdentifiedLayerConfig & {
  type: 'wind';
  data: DataInput;
};

export type GridLayerConfig = Omit<GridOptions, 'id'> & IdentifiedLayerConfig & {
  type: 'grid';
  data: DataInput;
};

export type HexagonLayerConfig = Omit<HexagonOptions, 'id'> & IdentifiedLayerConfig & {
  type: 'hexagon';
  data: DataInput;
};

export type ClusterLayerConfig = Omit<ClusterOptions, 'id'> & IdentifiedLayerConfig & {
  type: 'cluster';
  data: DataInput;
};

export type BitmapLayerConfig = Omit<BitmapOptions, 'id'> & IdentifiedLayerConfig & {
  type: 'bitmap';
};

export type IconLayerConfig = Omit<IconOptions, 'id'> & IdentifiedLayerConfig & {
  type: 'icon';
  data: DataInput;
};

export type TextLayerConfig = Omit<TextOptions, 'id'> & IdentifiedLayerConfig & {
  type: 'text';
  data: DataInput;
};

export type MaskLayerConfig = Omit<MaskOptions, 'id'> & IdentifiedLayerConfig & {
  type: 'mask';
  data: DataInput;
};

export type RasterTileLayerConfig = Omit<RasterTileOptions, 'id'> & IdentifiedLayerConfig & {
  type: 'raster-tile';
};

export type MvtLayerConfig = Omit<MvtOptions, 'id'> & IdentifiedLayerConfig & {
  type: 'mvt';
};

export type CogLayerConfig = Omit<CogOptions, 'id'> & IdentifiedLayerConfig & {
  type: 'cog';
};

export type TripsLayerConfig = Omit<TripsOptions, 'id'> & IdentifiedLayerConfig & {
  type: 'trips';
  data: DataInput;
};

export type ColumnLayerConfig = Omit<ColumnOptions, 'id'> & IdentifiedLayerConfig & {
  type: 'column';
  data: DataInput;
};

export type TerrainLayerConfig = Omit<TerrainOptions, 'id'> & IdentifiedLayerConfig & {
  type: 'terrain';
};

export type TerrainTileLayerConfig = Omit<TerrainTileOptions, 'id'> & IdentifiedLayerConfig & {
  type: 'terrain-tile';
};

export type ModelLayerConfig = Omit<ModelOptions, 'id'> & IdentifiedLayerConfig & {
  type: 'model';
};

export type PointCloudLayerConfig = Omit<PointCloudOptions, 'id'> & IdentifiedLayerConfig & {
  type: 'point-cloud';
};

/** UI、Schema 生成器与 AI 工具可直接消费的 canonical 类型清单。 */
export const LAYER_TYPES = Object.freeze([
  'point',
  'line',
  'arc',
  'polygon',
  'heatmap',
  'wind',
  'grid',
  'hexagon',
  'cluster',
  'bitmap',
  'icon',
  'text',
  'mask',
  'raster-tile',
  'mvt',
  'cog',
  'trips',
  'column',
  'terrain',
  'terrain-tile',
  'model',
  'point-cloud',
] as const);

export type LayerType = (typeof LAYER_TYPES)[number];

/** AI / TypeScript 共享的 canonical 图层配置联合。 */
export type LayerConfig =
  | PointLayerConfig
  | LineLayerConfig
  | ArcLayerConfig
  | PolygonLayerConfig
  | HeatmapLayerConfig
  | WindLayerConfig
  | GridLayerConfig
  | HexagonLayerConfig
  | ClusterLayerConfig
  | BitmapLayerConfig
  | IconLayerConfig
  | TextLayerConfig
  | MaskLayerConfig
  | RasterTileLayerConfig
  | MvtLayerConfig
  | CogLayerConfig
  | TripsLayerConfig
  | ColumnLayerConfig
  | TerrainLayerConfig
  | TerrainTileLayerConfig
  | ModelLayerConfig
  | PointCloudLayerConfig;

export type LayerUpdate = LayerConfig extends infer Config
  ? Config extends LayerConfig
    ? Partial<Omit<Config, 'id' | 'type'>>
    : never
  : never;

export type LayerDataInput = LayerConfig extends infer Config
  ? Config extends { data: infer Data }
    ? Data
    : never
  : never;

export type JsonPrimitive = string | number | boolean | null;
export type JsonValue = JsonPrimitive | JsonValue[] | { [key: string]: JsonValue };

export type SerializableFeature = Omit<Feature, 'properties'> & {
  properties?: Record<string, JsonValue> | null;
};

export type SerializableFeatureCollection = Omit<FeatureCollection, 'features'> & {
  features: SerializableFeature[];
};

/** JSON 可序列化的数据输入。DataTable / Uint8Array 仅属于运行时 LayerConfig。 */
export type SerializableDataInput = string | SerializableFeatureCollection;

type SerializableInteraction<T> = Omit<T, 'onHover' | 'onClick'>;

export type PointLayerSpec = Omit<
  SerializableInteraction<PointLayerConfig>,
  'data' | 'getRadius' | 'getFillColor' | 'getStrokeWidth' | 'getStrokeColor'
> & {
  data: SerializableDataInput;
  getRadius?: SerializableAccessorValue<number>;
  getFillColor?: SerializableAccessorValue<ColorValue>;
  getStrokeWidth?: SerializableAccessorValue<number>;
  getStrokeColor?: SerializableAccessorValue<ColorValue>;
};

export type LineLayerSpec = Omit<
  SerializableInteraction<LineLayerConfig>,
  'data' | 'getWidth' | 'getColor' | 'getDashArray' | 'getFeatureId'
> & {
  data: SerializableDataInput;
  getWidth?: SerializableAccessorValue<number>;
  getColor?: SerializableAccessorValue<ColorValue>;
  getDashArray?: SerializableAccessorValue<ScreenPair | null>;
  getFeatureId?: SerializableAccessorValue<FeatureId>;
};

export type ArcLayerSpec = Omit<
  SerializableInteraction<ArcLayerConfig>,
  'data' | 'getWidth' | 'getColor' | 'getDashArray' | 'getFeatureId'
> & {
  data: SerializableDataInput;
  getWidth?: SerializableAccessorValue<number>;
  getColor?: SerializableAccessorValue<ColorValue>;
  getDashArray?: SerializableAccessorValue<ScreenPair | null>;
  getFeatureId?: SerializableAccessorValue<FeatureId>;
};

export type PolygonLayerSpec = Omit<
  SerializableInteraction<PolygonLayerConfig>,
  'data' | 'getFillColor' | 'getStrokeWidth' | 'getStrokeColor' | 'getElevation' | 'getFeatureId'
> & {
  data: SerializableDataInput;
  getFillColor?: SerializableAccessorValue<ColorValue>;
  getStrokeWidth?: SerializableAccessorValue<number>;
  getStrokeColor?: SerializableAccessorValue<ColorValue>;
  getElevation?: SerializableAccessorValue<number>;
  getFeatureId?: SerializableAccessorValue<FeatureId>;
};

export type HeatmapLayerSpec = Omit<HeatmapLayerConfig, 'data' | 'getWeight'> & {
  data: SerializableDataInput;
  getWeight?: SerializableAccessorValue<number>;
};

export type WindLayerSpec = Omit<
  WindLayerConfig,
  'data' | 'getU' | 'getV' | 'getSize' | 'getColor'
> & {
  data: SerializableDataInput;
  getU?: SerializableAccessorValue<number>;
  getV?: SerializableAccessorValue<number>;
  getSize?: SerializableAccessorValue<number>;
  getColor?: SerializableAccessorValue<ColorValue>;
};

export type GridLayerSpec = Omit<
  SerializableInteraction<GridLayerConfig>,
  'data' | 'getWeight' | 'getFillColor'
> & {
  data: SerializableDataInput;
  getWeight?: SerializableAccessorValue<number>;
  getFillColor?: SerializableAccessorValue<ColorValue>;
};

export type HexagonLayerSpec = Omit<
  SerializableInteraction<HexagonLayerConfig>,
  'data' | 'getWeight' | 'getFillColor'
> & {
  data: SerializableDataInput;
  getWeight?: SerializableAccessorValue<number>;
  getFillColor?: SerializableAccessorValue<ColorValue>;
};

export type ClusterLayerSpec = Omit<
  SerializableInteraction<ClusterLayerConfig>,
  'data' | 'getRadius' | 'getFillColor'
> & {
  data: SerializableDataInput;
  getRadius?: SerializableAccessorValue<number>;
  getFillColor?: SerializableAccessorValue<ColorValue>;
};

export type BitmapLayerSpec = BitmapLayerConfig;

export type IconLayerSpec = Omit<
  SerializableInteraction<IconLayerConfig>,
  'data' | 'getIcon' | 'getSize' | 'getColor' | 'getAnchor' | 'getOffset' | 'getRotation' | 'getPriority'
> & {
  data: SerializableDataInput;
  getIcon?: SerializableAccessorValue<string>;
  getSize?: SerializableAccessorValue<number>;
  getColor?: SerializableAccessorValue<ColorValue>;
  getAnchor?: SerializableAccessorValue<ScreenPair>;
  getOffset?: SerializableAccessorValue<ScreenPair>;
  getRotation?: SerializableAccessorValue<number>;
  getPriority?: SerializableAccessorValue<number>;
};

export type TextLayerSpec = Omit<
  SerializableInteraction<TextLayerConfig>,
  'data' | 'getText' | 'getSize' | 'getColor' | 'getAnchor' | 'getOffset' | 'getPriority'
> & {
  data: SerializableDataInput;
  getText: SerializableAccessorValue<string>;
  getSize?: SerializableAccessorValue<number>;
  getColor?: SerializableAccessorValue<ColorValue>;
  getAnchor?: SerializableAccessorValue<ScreenPair>;
  getOffset?: SerializableAccessorValue<ScreenPair>;
  getPriority?: SerializableAccessorValue<number>;
};

export type MaskLayerSpec = Omit<MaskLayerConfig, 'data'> & {
  data: SerializableDataInput;
};

export type RasterTileLayerSpec = RasterTileLayerConfig;

export type MvtLayerSpec = Omit<
  SerializableInteraction<MvtLayerConfig>,
  | 'getPointRadius'
  | 'getPointColor'
  | 'getLineWidth'
  | 'getLineColor'
  | 'getFillColor'
> & {
  getPointRadius?: SerializableAccessorValue<number>;
  getPointColor?: SerializableAccessorValue<ColorValue>;
  getLineWidth?: SerializableAccessorValue<number>;
  getLineColor?: SerializableAccessorValue<ColorValue>;
  getFillColor?: SerializableAccessorValue<ColorValue>;
};

export type CogLayerSpec = Omit<CogLayerConfig, 'data'> & { data: string };

export type TripsLayerSpec = Omit<
  SerializableInteraction<TripsLayerConfig>,
  'data' | 'getTimestamps' | 'getWidth' | 'getColor'
> & {
  data: SerializableDataInput;
  getTimestamps?: SerializableAccessorValue<number[]>;
  getWidth?: SerializableAccessorValue<number>;
  getColor?: SerializableAccessorValue<ColorValue>;
};

export type ColumnLayerSpec = Omit<
  SerializableInteraction<ColumnLayerConfig>,
  'data' | 'getElevation' | 'getRadius' | 'getFillColor'
> & {
  data: SerializableDataInput;
  getElevation?: SerializableAccessorValue<number>;
  getRadius?: SerializableAccessorValue<number>;
  getFillColor?: SerializableAccessorValue<ColorValue>;
};

export type SerializableTerrainData = Omit<TerrainData, 'elevations'> & {
  elevations: number[];
};

export type SerializableTerrainImageData = Omit<TerrainImageData, 'pixels'> & {
  pixels: number[];
};

export type TerrainLayerSpec = Omit<TerrainLayerConfig, 'data' | 'image'> & {
  data: string | SerializableTerrainData;
  image?: string | SerializableTerrainImageData;
};

export type TerrainTileLayerSpec = TerrainTileLayerConfig;

export type ModelLayerSpec = Omit<ModelLayerConfig, 'data'> & {
  data: string;
};

export type SerializablePointCloudData = Omit<PointCloudData, 'positions' | 'colors'> & {
  positions: number[];
  colors?: number[];
};

export type PointCloudLayerSpec = Omit<PointCloudLayerConfig, 'data'> & {
  data: string | SerializablePointCloudData;
};

/** AI / MCP / JSON 持久化使用；不允许函数、DataTable 或 Uint8Array。 */
export type LayerSpec =
  | PointLayerSpec
  | LineLayerSpec
  | ArcLayerSpec
  | PolygonLayerSpec
  | HeatmapLayerSpec
  | WindLayerSpec
  | GridLayerSpec
  | HexagonLayerSpec
  | ClusterLayerSpec
  | BitmapLayerSpec
  | IconLayerSpec
  | TextLayerSpec
  | MaskLayerSpec
  | RasterTileLayerSpec
  | MvtLayerSpec
  | CogLayerSpec
  | TripsLayerSpec
  | ColumnLayerSpec
  | TerrainLayerSpec
  | TerrainTileLayerSpec
  | ModelLayerSpec
  | PointCloudLayerSpec;

/** 配置 → 图层实例：只接受 canonical type，避免 AI 在别名之间摇摆。 */
export async function createLayer(config: LayerConfig): Promise<Layer> {
  if (typeof config.id !== 'string' || config.id.trim().length === 0) {
    throw new Error('[l7] 配置式图层必须提供非空 id');
  }
  switch (config.type) {
    case 'point': {
      return new PointLayer(await resolveData(config.data), config);
    }
    case 'line': {
      return new LineLayer(await resolveData(config.data), config);
    }
    case 'arc': {
      return new ArcLayer(await resolveData(config.data), config);
    }
    case 'polygon': {
      return new PolygonLayer(await resolveData(config.data), config);
    }
    case 'heatmap': {
      return new HeatmapLayer(await resolveData(config.data), config);
    }
    case 'wind': {
      return new WindLayer(await resolveData(config.data), config);
    }
    case 'grid': {
      return new GridLayer(await resolveData(config.data), config);
    }
    case 'hexagon': {
      return new HexagonLayer(await resolveData(config.data), config);
    }
    case 'cluster': {
      return new ClusterLayer(await resolveData(config.data), config);
    }
    case 'bitmap': {
      return new BitmapLayer(config);
    }
    case 'icon': {
      return new IconLayer(await resolveData(config.data), config);
    }
    case 'text': {
      return new TextLayer(await resolveData(config.data), config);
    }
    case 'mask': {
      return new MaskLayer(await resolveData(config.data), config);
    }
    case 'raster-tile': {
      return new RasterTileLayer(config);
    }
    case 'mvt': {
      return new MvtLayer(config);
    }
    case 'cog': {
      return new CogLayer(config);
    }
    case 'trips': {
      return new TripsLayer(await resolveData(config.data), config);
    }
    case 'column': {
      return new ColumnLayer(await resolveData(config.data), config);
    }
    case 'terrain': {
      return new TerrainLayer(config);
    }
    case 'terrain-tile': {
      return new TerrainTileLayer(config);
    }
    case 'model': {
      return new ModelLayer(config);
    }
    case 'point-cloud': {
      return new PointCloudLayer(config);
    }
  }
  throw new Error(
    `[l7] 不支持的 layer.type：${String((config as { type?: unknown }).type)}`,
  );
}
