import type { DataTable } from '../source';

/** 提取要素的非几何属性。 */
export function getProperties(
  data: DataTable,
  index: number,
): Record<string, unknown> | null {
  const geometry = data.geometryColumn ?? 'geometry';
  const out: Record<string, unknown> = {};
  for (const field of data.arrow.schema.fields) {
    if (field.name === geometry) continue;
    const value = data.arrow.getChild(field.name)?.get(index);
    if (value !== null) out[field.name] = value;
  }
  return Object.keys(out).length > 0 ? out : null;
}
