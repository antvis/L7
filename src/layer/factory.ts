import { assert } from '../utils/assert';
import type { FeatureHighlight, GlowStyle, Layer, LayerDisplayOptions } from './layer';
import { PointLayer, type PointOptions } from './point';
import { LineLayer, type LineOptions } from './line';
import { ArcLayer, type ArcOptions } from './arc';
import { PolygonLayer, type PolygonOptions } from './polygon';
import { S2Layer, type S2Options } from './s2';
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
import { MvtLayer, type MvtOptions, type MvtSourceOptions } from './mvt';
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
  /** Required in the config-style API so AI, updates and event binding all have a stable reference. */
  id: string;
}

interface HighlightedLayerConfig extends IdentifiedLayerConfig {
  /** Temporarily overrides the hovered feature's color. The layer must enable picking. */
  hover?: FeatureHighlight;
  /** Enables click single-select and overrides the selected feature's color. The layer must enable picking. */
  selection?: FeatureHighlight;
}

export type PointLayerConfig = Omit<PointOptions, 'id'> & HighlightedLayerConfig & {
  type: 'point';
  data: DataInput;
};

export type LineLayerConfig = Omit<LineOptions, 'id' | 'curve'> & HighlightedLayerConfig & {
  type: 'line';
  data: DataInput;
};

/** Great-circle arcs: reuses LineLayer's render kernel; the config layer does not expose a curve switch. */
export type ArcLayerConfig = Omit<ArcOptions, 'id'> & HighlightedLayerConfig & {
  type: 'arc';
  data: DataInput;
};

export type PolygonLayerConfig = Omit<PolygonOptions, 'id'> & HighlightedLayerConfig & {
  type: 'polygon';
  data: DataInput;
};

export type S2LayerConfig = Omit<S2Options, 'id'> & HighlightedLayerConfig & {
  type: 's2';
  data: readonly Readonly<Record<string, unknown>>[];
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

export type MvtLayerConfig = Omit<MvtOptions, 'id'> & HighlightedLayerConfig & {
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

/** Canonical types consumable directly by UI, schema generators and AI tools. */
export const LAYER_TYPES = Object.freeze([
  'point',
  'line',
  'arc',
  'polygon',
  's2',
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

/** Canonical layer config union shared by AI / TypeScript. */
export type LayerConfig =
  | PointLayerConfig
  | LineLayerConfig
  | ArcLayerConfig
  | PolygonLayerConfig
  | S2LayerConfig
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

/** JSON-serializable data input. DataTable / Uint8Array belong only to the runtime LayerConfig. */
export type SerializableDataInput = string | SerializableFeatureCollection;

type SerializableInteraction<T> = Omit<T, 'onHover' | 'onClick'>;
type SerializableGlow = GlowStyle<SerializableAccessorValue<number>>;

export type PointLayerSpec = Omit<
  SerializableInteraction<PointLayerConfig>,
  'data' | 'radius' | 'fill' | 'strokeWidth' | 'stroke' | 'featureId' | 'glow'
> & {
  data: SerializableDataInput;
  radius?: SerializableAccessorValue<number>;
  fill?: SerializableAccessorValue<ColorValue>;
  strokeWidth?: SerializableAccessorValue<number>;
  stroke?: SerializableAccessorValue<ColorValue>;
  featureId?: SerializableAccessorValue<FeatureId>;
  glow?: SerializableGlow;
};

export type LineLayerSpec = Omit<
  SerializableInteraction<LineLayerConfig>,
  'data' | 'strokeWidth' | 'stroke' | 'strokeEnd' | 'strokeDasharray' | 'featureId' | 'glow'
> & {
  data: SerializableDataInput;
  strokeWidth?: SerializableAccessorValue<number>;
  stroke?: SerializableAccessorValue<ColorValue>;
  strokeEnd?: SerializableAccessorValue<ColorValue>;
  strokeDasharray?: SerializableAccessorValue<ScreenPair | null>;
  featureId?: SerializableAccessorValue<FeatureId>;
  glow?: SerializableGlow;
};

export type ArcLayerSpec = Omit<
  SerializableInteraction<ArcLayerConfig>,
  'data' | 'strokeWidth' | 'stroke' | 'strokeEnd' | 'strokeDasharray' | 'featureId' | 'arcHeight' | 'glow'
> & {
  data: SerializableDataInput;
  arcHeight?: SerializableAccessorValue<number>;
  strokeWidth?: SerializableAccessorValue<number>;
  stroke?: SerializableAccessorValue<ColorValue>;
  strokeEnd?: SerializableAccessorValue<ColorValue>;
  strokeDasharray?: SerializableAccessorValue<ScreenPair | null>;
  featureId?: SerializableAccessorValue<FeatureId>;
  glow?: SerializableGlow;
};

export type PolygonLayerSpec = Omit<
  SerializableInteraction<PolygonLayerConfig>,
  'data' | 'fill' | 'strokeWidth' | 'stroke' | 'elevation' | 'featureId'
> & {
  data: SerializableDataInput;
  fill?: SerializableAccessorValue<ColorValue>;
  strokeWidth?: SerializableAccessorValue<number>;
  stroke?: SerializableAccessorValue<ColorValue>;
  elevation?: SerializableAccessorValue<number>;
  featureId?: SerializableAccessorValue<FeatureId>;
};

export type S2LayerSpec = Omit<PolygonLayerSpec, 'type' | 'data'> & Pick<S2Options, 'idFormat'> & {
  type: 's2';
  field: string;
  data: readonly Readonly<Record<string, JsonValue>>[];
};

export type HeatmapLayerSpec = Omit<HeatmapLayerConfig, 'data' | 'weight'> & {
  data: SerializableDataInput;
  weight?: SerializableAccessorValue<number>;
};

export type WindLayerSpec = Omit<
  WindLayerConfig,
  'data' | 'u' | 'v' | 'strokeWidth' | 'stroke'
> & {
  data: SerializableDataInput;
  u?: SerializableAccessorValue<number>;
  v?: SerializableAccessorValue<number>;
  strokeWidth?: SerializableAccessorValue<number>;
  stroke?: SerializableAccessorValue<ColorValue>;
};

export type GridLayerSpec = Omit<
  SerializableInteraction<GridLayerConfig>,
  'data' | 'weight' | 'fill' | 'stroke' | 'strokeWidth'
> & {
  data: SerializableDataInput;
  weight?: SerializableAccessorValue<number>;
  fill?: SerializableAccessorValue<ColorValue>;
  stroke?: SerializableAccessorValue<ColorValue>;
  strokeWidth?: SerializableAccessorValue<number>;
};

export type HexagonLayerSpec = Omit<
  SerializableInteraction<HexagonLayerConfig>,
  'data' | 'weight' | 'fill' | 'stroke' | 'strokeWidth'
> & {
  data: SerializableDataInput;
  weight?: SerializableAccessorValue<number>;
  fill?: SerializableAccessorValue<ColorValue>;
  stroke?: SerializableAccessorValue<ColorValue>;
  strokeWidth?: SerializableAccessorValue<number>;
};

export type ClusterLayerSpec = Omit<
  SerializableInteraction<ClusterLayerConfig>,
  'data' | 'radius' | 'fill' | 'stroke' | 'strokeWidth'
> & {
  data: SerializableDataInput;
  radius?: SerializableAccessorValue<number>;
  fill?: SerializableAccessorValue<ColorValue>;
  stroke?: SerializableAccessorValue<ColorValue>;
  strokeWidth?: SerializableAccessorValue<number>;
};

export type BitmapLayerSpec = BitmapLayerConfig;

export type IconLayerSpec = Omit<
  SerializableInteraction<IconLayerConfig>,
  'data' | 'iconKey' | 'height' | 'tint' | 'anchor' | 'offset' | 'rotation' | 'collisionPriority'
> & {
  data: SerializableDataInput;
  iconKey?: SerializableAccessorValue<string>;
  height?: SerializableAccessorValue<number>;
  tint?: SerializableAccessorValue<ColorValue>;
  anchor?: SerializableAccessorValue<ScreenPair>;
  offset?: SerializableAccessorValue<ScreenPair>;
  rotation?: SerializableAccessorValue<number>;
  collisionPriority?: SerializableAccessorValue<number>;
};

export type TextLayerSpec = Omit<
  SerializableInteraction<TextLayerConfig>,
  'data' | 'text' | 'fontSize' | 'fill' | 'anchor' | 'offset' | 'collisionPriority'
> & {
  data: SerializableDataInput;
  text: SerializableAccessorValue<string>;
  fontSize?: SerializableAccessorValue<number>;
  fill?: SerializableAccessorValue<ColorValue>;
  anchor?: SerializableAccessorValue<ScreenPair>;
  offset?: SerializableAccessorValue<ScreenPair>;
  collisionPriority?: SerializableAccessorValue<number>;
};

export type MaskLayerSpec = Omit<MaskLayerConfig, 'data'> & {
  data: SerializableDataInput;
};

export type RasterTileLayerSpec = Omit<RasterTileLayerConfig, 'data'> & { data: string | string[] };

export type MvtLayerSpec = Omit<
  SerializableInteraction<MvtLayerConfig>,
  'data' | 'filter' | 'point' | 'line' | 'polygon'
> & {
  data: Omit<MvtSourceOptions, 'tiles'> & { tiles: string };
  point?: {
    radius?: SerializableAccessorValue<number>;
    fill?: SerializableAccessorValue<ColorValue>;
    stroke?: SerializableAccessorValue<ColorValue>;
    strokeWidth?: SerializableAccessorValue<number>;
  };
  line?: {
    stroke?: SerializableAccessorValue<ColorValue>;
    strokeWidth?: SerializableAccessorValue<number>;
  };
  polygon?: {
    fill?: SerializableAccessorValue<ColorValue>;
    stroke?: SerializableAccessorValue<ColorValue>;
    strokeWidth?: SerializableAccessorValue<number>;
  };
};

export type CogLayerSpec = Omit<CogLayerConfig, 'data'> & { data: string };

export type TripsLayerSpec = Omit<
  SerializableInteraction<TripsLayerConfig>,
  'data' | 'timestamps' | 'strokeWidth' | 'stroke'
> & {
  data: SerializableDataInput;
  timestamps?: SerializableAccessorValue<number[]>;
  strokeWidth?: SerializableAccessorValue<number>;
  stroke?: SerializableAccessorValue<ColorValue>;
};

export type ColumnLayerSpec = Omit<
  SerializableInteraction<ColumnLayerConfig>,
  'data' | 'elevation' | 'radius' | 'fill' | 'stroke' | 'strokeWidth'
> & {
  data: SerializableDataInput;
  elevation?: SerializableAccessorValue<number>;
  radius?: SerializableAccessorValue<number>;
  fill?: SerializableAccessorValue<ColorValue>;
  stroke?: SerializableAccessorValue<ColorValue>;
  strokeWidth?: SerializableAccessorValue<number>;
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

export type ModelLayerSpec = Omit<ModelLayerConfig, 'data' | 'onClick' | 'onHover'> & {
  data: string;
};

export type SerializablePointCloudData = Omit<PointCloudData, 'positions' | 'colors'> & {
  positions: number[];
  colors?: number[];
};

export type PointCloudLayerSpec = Omit<PointCloudLayerConfig, 'data' | 'onClick' | 'onHover'> & {
  data: string | SerializablePointCloudData;
};

/** For AI / MCP / JSON persistence; functions, DataTable and Uint8Array are not allowed. */
export type LayerSpec =
  | PointLayerSpec
  | LineLayerSpec
  | ArcLayerSpec
  | PolygonLayerSpec
  | S2LayerSpec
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

/** Config → layer instance: accepts only canonical types so AI does not waver between aliases. */
export async function createLayer(config: LayerConfig): Promise<Layer> {
  assert(typeof config.id === 'string' && config.id.trim().length > 0, 'Layer config requires a non-empty id');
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
    case 's2': {
      return new S2Layer(config.data, config);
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
  assert(false, `Unsupported layer.type: ${String((config as { type?: unknown }).type)}`);
}
