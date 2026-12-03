import type { DataTable } from '../source';
import { getProperties } from '../utils';
import { parseColor } from '../utils/color';

export type RGBA = [number, number, number, number];
export type ColorValue = string | RGBA;

/** 按要素取值的访问器（deck.gl accessor 模式）。 */
export type Accessor<T> = (
  d: { properties: Record<string, unknown> | null },
  index: number,
) => T;

/** 配置字段接受常量或访问器。 */
export type ValueOrAccessor<T> = T | Accessor<T>;

/** 逐要素求值：常量 → 填充；函数 → 逐要素调用。 */
export function resolveAccessor<T>(
  data: DataTable,
  value: ValueOrAccessor<T>,
): T[] {
  if (typeof value !== 'function') return new Array<T>(data.length).fill(value);
  const out = new Array<T>(data.length);
  for (let i = 0; i < data.length; i++) {
    out[i] = (value as Accessor<T>)({ properties: getProperties(data, i) }, i);
  }
  return out;
}

/** 颜色求值 → 逐要素 RGBA（0-1）展平数组，alpha 乘以 opacity。 */
export function resolveColors(
  data: DataTable,
  value: ValueOrAccessor<ColorValue>,
  opacity = 1,
): Float32Array {
  const values = resolveAccessor(data, value);
  const out = new Float32Array(values.length * 4);
  for (let i = 0; i < values.length; i++) {
    const [r, g, b, a] = parseColor(values[i]);
    out[i * 4] = r;
    out[i * 4 + 1] = g;
    out[i * 4 + 2] = b;
    out[i * 4 + 3] = a * opacity;
  }
  return out;
}

/** 数值求值 → 逐要素 Float32Array。 */
export function resolveFloats(
  data: DataTable,
  value: ValueOrAccessor<number>,
): Float32Array {
  return Float32Array.from(resolveAccessor(data, value));
}
