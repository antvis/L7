import type { Table } from 'apache-arrow';

export type FeatureId = string | number;

/** GeoArrow columnar data representation: the engine's internal unified data format. */
export interface DataTable {
  readonly arrow: Table;
  /** Geometry column name; undefined for non-spatial data. */
  readonly geometryColumn?: string;
  readonly featureIds?: readonly (FeatureId | undefined)[];
  readonly length: number;
}
