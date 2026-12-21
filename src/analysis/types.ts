import type { Feature, FeatureCollection } from 'geojson';

export type AnalysisInput = { data: FeatureCollection | string | Uint8Array };

export type Position = [number, number];
type SpatialPosition = Position | [number, number, number];

type Geometry =
  | { type: 'Point'; coordinates: SpatialPosition }
  | { type: 'LineString'; coordinates: SpatialPosition[] }
  | { type: 'MultiLineString'; coordinates: SpatialPosition[][] }
  | { type: 'Polygon'; coordinates: Position[][] }
  | { type: 'MultiPolygon'; coordinates: Position[][][] };

export type Aggregate =
  | { op: 'count'; field?: string; as: string }
  | { op: 'sum' | 'mean' | 'min' | 'max'; field: string; as: string };

type Source<Type extends string> = { type: Type; source: AnalysisInput };
type Pair<Type extends string> = Source<Type> & { target: AnalysisInput };

export type AnalysisSpec =
  | { type: 'distance'; from: SpatialPosition; to: SpatialPosition }
  | Source<'area' | 'length' | 'union'>
  | (Source<'buffer'> & { distance: number })
  | {
      type: 'filter-within';
      points: AnalysisInput;
      polygons: AnalysisInput;
      includeBoundary?: boolean;
    }
  | {
      type: 'summarize-within';
      points: AnalysisInput;
      polygons: AnalysisInput;
      aggregates: readonly Aggregate[];
      includeBoundary?: boolean;
    }
  | (Source<'summarize-nearby'> & { around: AnalysisInput; distance: number; aggregates: readonly Aggregate[] })
  | Pair<'intersects' | 'contains' | 'within' | 'nearest' | 'intersection' | 'difference'>
  | (Pair<'spatial-join'> & { predicate?: 'intersects' | 'contains' | 'within' })
  | (Source<'clip'> & { mask: AnalysisInput })
  | (Source<'dissolve'> & { field?: string })
  | (Source<'bin'> & { shape?: 'square' | 'hexagon'; size: number; aggregates?: readonly Aggregate[] })
  | (Source<'cluster'> & { distance: number; minPoints?: number })
  | (Source<'density'> & { targets: AnalysisInput; radius: number })
  | (Source<'interpolate'> & { targets: AnalysisInput; field: string; power?: number })
  | (Source<'contour'> & { field: string; levels: readonly number[] });

export type AnalysisOptions<Type extends AnalysisSpec['type']> = Omit<{
  [Spec in AnalysisSpec as Spec['type']]: Spec;
}[Type], 'type'>;

export interface AnalysisResult {
  data: FeatureCollection<Geometry, Record<string, unknown>>;
  summary: Record<string, number>;
}

export type AnalysisFeature<G extends Geometry = Geometry> = Feature<G, Record<string, unknown>>;

export type PointFeature = AnalysisFeature<Extract<Geometry, { type: 'Point' }>>;
export type PolygonFeature = AnalysisFeature<Extract<Geometry, { type: 'Polygon' | 'MultiPolygon' }>>;
