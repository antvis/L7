import { DataType } from 'apache-arrow';
import type { DataTable } from '../source';

const propertiesCache = new WeakMap<
  DataTable,
  Array<Record<string, unknown> | null>
>();

/** Extracts a feature's non-geometric properties. The properties Struct column is flattened; other columns pass through as-is. */
export function getProperties(
  data: DataTable,
  index: number,
): Record<string, unknown> | null {
  let rows = propertiesCache.get(data);
  if (!rows) {
    rows = new Array(data.length);
    propertiesCache.set(data, rows);
  }
  if (index in rows) return rows[index];

  const geometry = data.geometryColumn ?? 'geometry';
  const out: Record<string, unknown> = {};
  for (const field of data.arrow.schema.fields) {
    if (field.name === geometry) continue;
    const value = data.arrow.getChild(field.name)?.get(index);
    if (value === null || value === undefined) continue;
    if (DataType.isStruct(field.type) && field.name === 'properties') {
      for (const [k, v] of Object.entries(value)) {
        if (k !== '__proto__' && v !== null && v !== '') out[k] = v;
      }
    } else if (field.name !== '__proto__') {
      out[field.name] = value;
    }
  }
  const properties = Object.keys(out).length > 0 ? out : null;
  rows[index] = properties;
  return properties;
}
