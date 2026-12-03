import type { Layer } from './layer';
import { PointLayer, type PointOptions } from './point';
import { LineLayer, type LineOptions } from './line';
import { FillLayer, type PolygonOptions } from './fill';
import { HeatmapLayer, type HeatmapOptions } from './heatmap';
import { GridLayer, type GridOptions } from './grid';
import { HexagonLayer, type HexagonOptions } from './hexagon';
import { ClusterLayer, type ClusterOptions } from './cluster';
import { ImageLayer, type BitmapOptions } from './image';
import { IconLayer, type IconOptions } from './icon';
import { TextLayer, type TextOptions } from './text';
import { MaskLayer, type MaskOptions } from './mask';
import { RasterLayer, type RasterTileOptions } from './raster';
import {
  resolveData,
  type DataInput,
  type Feature,
  type FeatureCollection,
} from '../source';
import type { ColorValue, SerializableAccessorValue } from './utils';

interface IdentifiedLayerConfig {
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
export type ArcLayerConfig = Omit<LineOptions, 'id' | 'curve'> & IdentifiedLayerConfig & {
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

/** UI、Schema 生成器与 AI 工具可直接消费的 canonical 类型清单。 */
export const LAYER_TYPES = Object.freeze([
  'point',
  'line',
  'arc',
  'polygon',
  'heatmap',
  'grid',
  'hexagon',
  'cluster',
  'bitmap',
  'icon',
  'text',
  'mask',
  'raster-tile',
] as const);

export type LayerType = (typeof LAYER_TYPES)[number];

/** AI / TypeScript 共享的 canonical 图层配置联合。 */
export type LayerConfig =
  | PointLayerConfig
  | LineLayerConfig
  | ArcLayerConfig
  | PolygonLayerConfig
  | HeatmapLayerConfig
  | GridLayerConfig
  | HexagonLayerConfig
  | ClusterLayerConfig
  | BitmapLayerConfig
  | IconLayerConfig
  | TextLayerConfig
  | MaskLayerConfig
  | RasterTileLayerConfig;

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
  'data' | 'getRadius' | 'getFillColor'
> & {
  data: SerializableDataInput;
  getRadius?: SerializableAccessorValue<number>;
  getFillColor?: SerializableAccessorValue<ColorValue>;
};

export type LineLayerSpec = Omit<
  SerializableInteraction<LineLayerConfig>,
  'data' | 'getWidth' | 'getColor'
> & {
  data: SerializableDataInput;
  getWidth?: SerializableAccessorValue<number>;
  getColor?: SerializableAccessorValue<ColorValue>;
};

export type ArcLayerSpec = Omit<
  SerializableInteraction<ArcLayerConfig>,
  'data' | 'getWidth' | 'getColor'
> & {
  data: SerializableDataInput;
  getWidth?: SerializableAccessorValue<number>;
  getColor?: SerializableAccessorValue<ColorValue>;
};

export type PolygonLayerSpec = Omit<
  SerializableInteraction<PolygonLayerConfig>,
  'data' | 'getFillColor'
> & {
  data: SerializableDataInput;
  getFillColor?: SerializableAccessorValue<ColorValue>;
};

export type HeatmapLayerSpec = Omit<HeatmapLayerConfig, 'data' | 'getWeight'> & {
  data: SerializableDataInput;
  getWeight?: SerializableAccessorValue<number>;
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
  'data' | 'getSize' | 'getColor'
> & {
  data: SerializableDataInput;
  getSize?: SerializableAccessorValue<number>;
  getColor?: SerializableAccessorValue<ColorValue>;
};

export type TextLayerSpec = Omit<
  SerializableInteraction<TextLayerConfig>,
  'data' | 'getText' | 'getSize' | 'getColor'
> & {
  data: SerializableDataInput;
  getText: SerializableAccessorValue<string>;
  getSize?: SerializableAccessorValue<number>;
  getColor?: SerializableAccessorValue<ColorValue>;
};

export type MaskLayerSpec = Omit<MaskLayerConfig, 'data'> & {
  data: SerializableDataInput;
};

export type RasterTileLayerSpec = RasterTileLayerConfig;

/** AI / MCP / JSON 持久化使用；不允许函数、DataTable 或 Uint8Array。 */
export type LayerSpec =
  | PointLayerSpec
  | LineLayerSpec
  | ArcLayerSpec
  | PolygonLayerSpec
  | HeatmapLayerSpec
  | GridLayerSpec
  | HexagonLayerSpec
  | ClusterLayerSpec
  | BitmapLayerSpec
  | IconLayerSpec
  | TextLayerSpec
  | MaskLayerSpec
  | RasterTileLayerSpec;

const NON_CANONICAL_OPTIONS: Partial<
  Record<LayerType, Record<string, string>>
> = {
  point: { size: 'getRadius', color: 'getFillColor' },
  line: { width: 'getWidth', color: 'getColor', arc: "type: 'arc'", curve: "type: 'arc'" },
  arc: { width: 'getWidth', color: 'getColor', arc: "type: 'arc'" },
  polygon: { color: 'getFillColor' },
  heatmap: { weight: 'getWeight', radius: 'radiusPixels', ramp: 'colorRange' },
  grid: { cellSize: 'cellSizeMeters', weight: 'getWeight', color: 'getFillColor' },
  hexagon: { radius: 'radiusMeters', weight: 'getWeight', color: 'getFillColor' },
  cluster: { radius: 'clusterRadiusPixels', size: 'getRadius', color: 'getFillColor' },
  bitmap: { url: 'image', coordinates: 'bounds' },
  icon: { icon: 'iconUrl', size: 'getSize', color: 'getColor' },
  text: { text: 'getText', size: 'getSize', color: 'getColor' },
  'raster-tile': { tiles: 'data', cacheSize: 'maxCacheSize' },
};

function rejectNonCanonicalOptions(config: LayerConfig): void {
  const replacements = NON_CANONICAL_OPTIONS[config.type];
  if (!replacements) return;
  const record = config as unknown as Record<string, unknown>;
  for (const [key, replacement] of Object.entries(replacements)) {
    if (key in record) {
      throw new Error(`[l7] ${config.type}.${key} 已废弃，请使用 ${replacement}`);
    }
  }
}

/** 配置 → 图层实例：只接受 canonical type，避免 AI 在别名之间摇摆。 */
export async function createLayer(config: LayerConfig): Promise<Layer> {
  if (!config || typeof config !== 'object') {
    throw new Error('[l7] 图层配置必须是对象');
  }
  if (typeof config.id !== 'string' || config.id.trim().length === 0) {
    throw new Error('[l7] 配置式图层必须提供非空 id');
  }
  rejectNonCanonicalOptions(config);
  switch (config.type) {
    case 'point': {
      return new PointLayer(await resolveData(config.data), config);
    }
    case 'line': {
      return new LineLayer(await resolveData(config.data), config);
    }
    case 'arc': {
      return new LineLayer(await resolveData(config.data), {
        ...config,
        curve: 'great-circle',
      });
    }
    case 'polygon': {
      return new FillLayer(await resolveData(config.data), config);
    }
    case 'heatmap': {
      return new HeatmapLayer(await resolveData(config.data), config);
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
      return new ImageLayer(config);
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
      return new RasterLayer(config);
    }
  }
  throw new Error(
    `[l7] 不支持的 layer.type：${String((config as { type?: unknown }).type)}`,
  );
}
