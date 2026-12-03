import { Struct } from 'apache-arrow';
import type { DataTable } from '../source';

/** 提取要素的非几何属性。properties Struct 列展开平铺，其余列原样输出。 */
export function getProperties(
  data: DataTable,
  index: number,
): Record<string, unknown> | null {
  const geometry = data.geometryColumn ?? 'geometry';
  const out: Record<string, unknown> = {};
  for (const field of data.arrow.schema.fields) {
    if (field.name === geometry) continue;
    const value = data.arrow.getChild(field.name)?.get(index);
    if (value === null || value === undefined) continue;
    if (field.type instanceof Struct && field.name === 'properties') {
      for (const [k, v] of Object.entries(value)) {
        if (v !== null && v !== '') out[k] = v;
      }
    } else {
      out[field.name] = value;
    }
  }
  return Object.keys(out).length > 0 ? out : null;
}
