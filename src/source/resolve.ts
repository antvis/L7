import { geojsonLoader, tableFromGeoJSON, type SourceFeatureCollection } from './geojson';
import type { DataTable } from './table';

/** Accepted types for the data field in addLayer config. */
export type DataInput = string | Uint8Array | DataTable | SourceFeatureCollection;

function isDataTable(data: unknown): data is DataTable {
  return typeof data === 'object' && data !== null && 'arrow' in data && 'length' in data;
}

/** Data resolution: URL / binary / GeoJSON object / DataTable → GeoArrow columnar storage. */
export async function resolveData(data: DataInput): Promise<DataTable> {
  if (isDataTable(data)) return data;
  if (typeof data === 'string' || data instanceof Uint8Array) return geojsonLoader(data);
  return tableFromGeoJSON(data);
}
