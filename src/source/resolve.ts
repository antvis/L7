import { geojsonLoader, tableFromGeoJSON, type FeatureCollection } from './geojson';
import type { DataTable } from './table';

/** addLayer 配置里 data 字段的接受类型。 */
export type DataInput = string | Uint8Array | DataTable | FeatureCollection;

function isDataTable(data: unknown): data is DataTable {
  return typeof data === 'object' && data !== null && 'arrow' in data && 'length' in data;
}

/** 数据解析：URL / 二进制 / GeoJSON 对象 / DataTable → GeoArrow 列存。 */
export async function resolveData(data: DataInput): Promise<DataTable> {
  if (isDataTable(data)) return data;
  if (typeof data === 'string' || data instanceof Uint8Array) return geojsonLoader(data);
  return tableFromGeoJSON(data);
}
