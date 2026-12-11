import type { Table } from 'apache-arrow';

export type FeatureId = string | number;

/** GeoArrow 列存数据表示：引擎内部统一数据格式。 */
export interface DataTable {
  readonly arrow: Table;
  /** 几何列名；非空间数据为 undefined。 */
  readonly geometryColumn?: string;
  readonly featureIds?: readonly (FeatureId | undefined)[];
  readonly length: number;
}
