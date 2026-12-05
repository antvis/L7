import { tableFromGeoJSON, type DataTable, type FeatureCollection } from '../../source';
import { getProperties } from '../../utils';
import { parseColor } from '../../utils/color';

export type RGBA = [number, number, number, number];
export type HexColor = `#${string}`;
export type ColorValue = HexColor | RGBA;

/** accessor 收到的稳定数据视图。 */
export interface AccessorDatum<P = Record<string, unknown>> {
  properties: P;
  index: number;
}

/** deck.gl 风格运行时 accessor。 */
export type Accessor<T, P = Record<string, unknown>> = (
  datum: AccessorDatum<P>,
  index: number,
) => T;

export type ScaleType =
  | 'identity'
  | 'linear'
  | 'log'
  | 'sqrt'
  | 'quantize'
  | 'threshold'
  | 'ordinal';

interface ScaleBase<T> {
  unknown?: T;
}

export interface IdentityScaleSpec<T> extends ScaleBase<T> {
  type?: 'identity';
  domain?: never;
  range?: never;
  clamp?: never;
}

export interface ContinuousScaleSpec<T> extends ScaleBase<T> {
  type: 'linear' | 'log' | 'sqrt';
  domain?: [number, number];
  range: T[];
  /** 是否截断到 domain，默认 false（允许外推）。 */
  clamp?: boolean;
}

export interface QuantizeScaleSpec<T> extends ScaleBase<T> {
  type: 'quantize';
  domain?: [number, number];
  range: T[];
  clamp?: never;
}

export interface ThresholdScaleSpec<T> extends ScaleBase<T> {
  type: 'threshold';
  domain: number[];
  range: T[];
  clamp?: never;
}

export interface OrdinalScaleSpec<T> extends ScaleBase<T> {
  type: 'ordinal';
  domain?: Array<string | number>;
  range: T[];
  clamp?: never;
}

/** 可序列化比例尺；按 type 约束合法 domain/range 组合。 */
export type ScaleSpec<T> =
  | IdentityScaleSpec<T>
  | ContinuousScaleSpec<T>
  | QuantizeScaleSpec<T>
  | ThresholdScaleSpec<T>
  | OrdinalScaleSpec<T>;

/** 常量通道的规范化 JSON 形态。 */
export interface ConstantChannel<T> {
  value: T;
}

/** 字段通道的规范化 JSON 形态。field 默认从 feature.properties 读取，支持点路径。 */
export interface FieldChannel<T> {
  field: string;
  scale?: ScaleSpec<T>;
  fallback?: T;
}

export type ChannelSpec<T> = ConstantChannel<T> | FieldChannel<T>;

/**
 * deck.gl 风格运行时通道：常量 / accessor；同时接受 AI 友好的可序列化 ChannelSpec。
 */
export type AccessorValue<T, P = Record<string, unknown>> =
  | T
  | Accessor<T, P>
  | ChannelSpec<T>;

/** AI / JSON 场景允许的通道子集。 */
export type SerializableAccessorValue<T> = T | ChannelSpec<T>;

/** @deprecated 使用 AccessorValue。 */
export type ValueOrAccessor<T, P = Record<string, unknown>> = AccessorValue<T, P>;

export interface LegendItem<T extends ColorValue | number = ColorValue | number> {
  label: string;
  value: T;
}

function isConstantChannel<T>(value: AccessorValue<T>): value is ConstantChannel<T> {
  return typeof value === 'object' && value !== null && !Array.isArray(value) && 'value' in value;
}

function isFieldChannel<T>(value: AccessorValue<T>): value is FieldChannel<T> {
  return typeof value === 'object' && value !== null && !Array.isArray(value) && 'field' in value;
}

function fieldPath(field: string): string[] {
  const path = field.startsWith('properties.') ? field.slice('properties.'.length) : field;
  const keys = path.split('.');
  if (path.length === 0 || keys.some((key) => key.length === 0)) {
    throw new Error('[l7] channel.field 必须是非空点路径');
  }
  return keys;
}

function fieldValue(properties: Record<string, unknown>, path: string[]): unknown {
  let current: unknown = properties;
  for (const key of path) {
    if (typeof current !== 'object' || current === null) return undefined;
    current = (current as Record<string, unknown>)[key];
  }
  return current;
}

function fallbackValue<T>(channel: FieldChannel<T>): T {
  if ('fallback' in channel) return channel.fallback as T;
  if (channel.scale && 'unknown' in channel.scale) return channel.scale.unknown as T;
  throw new Error(
    `[l7] 字段 ${channel.field} 的值无法映射，且未配置 fallback 或 scale.unknown`,
  );
}

function numericDomain(values: unknown[], explicit?: Array<string | number>): [number, number] {
  if (explicit) {
    if (
      explicit.length !== 2 ||
      explicit.some((value) => typeof value !== 'number' || !Number.isFinite(value))
    ) {
      throw new Error('[l7] 连续比例尺 domain 必须是两个有限数字');
    }
    return [explicit[0] as number, explicit[1] as number];
  }
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== 'number' || !Number.isFinite(value)) continue;
    if (value < min) min = value;
    if (value > max) max = value;
  }
  if (!Number.isFinite(min)) throw new Error('[l7] 数值比例尺没有可用数值');
  return [min, max];
}

function thresholdIndex(thresholds: number[], value: number): number {
  let low = 0;
  let high = thresholds.length;
  while (low < high) {
    const middle = (low + high) >>> 1;
    if (value >= thresholds[middle]) low = middle + 1;
    else high = middle;
  }
  return low;
}

function validateThresholds(thresholds: number[], rangeLength: number): void {
  if (!thresholds || thresholds.some((value) => !Number.isFinite(value))) {
    throw new Error('[l7] threshold 比例尺需要数字 domain');
  }
  if (thresholds.some((value, index) => index > 0 && value <= thresholds[index - 1])) {
    throw new Error('[l7] threshold 比例尺 domain 必须严格递增');
  }
  if (rangeLength !== thresholds.length + 1) {
    throw new Error('[l7] threshold 比例尺 range 长度必须等于 domain 长度 + 1');
  }
}

function transform(value: number, type: ScaleType): number {
  if (type === 'log') return Math.log(value);
  if (type === 'sqrt') return Math.sign(value) * Math.sqrt(Math.abs(value));
  return value;
}

function inverseTransform(value: number, type: ScaleType): number {
  if (type === 'log') return Math.exp(value);
  if (type === 'sqrt') return Math.sign(value) * value ** 2;
  return value;
}

function ordinalDomain(values: unknown[], explicit?: Array<string | number>): Array<string | number> {
  const domain = explicit ?? [...new Set(values.filter((value) => value != null))];
  if (!domain.every((value): value is string | number => typeof value === 'string' ||
      (typeof value === 'number' && Number.isFinite(value)))) {
    throw new Error('[l7] ordinal 比例尺 domain 只能包含字符串或有限数字');
  }
  if (new Set(domain).size !== domain.length) {
    throw new Error('[l7] ordinal 比例尺 domain 不能包含重复值');
  }
  return domain;
}

function interpolate<T>(a: T, b: T, t: number): T {
  if (typeof a === 'number' && typeof b === 'number') {
    return (a + (b - a) * t) as T;
  }
  const colorLike =
    ((typeof a === 'string' && a.startsWith('#')) || Array.isArray(a)) &&
    ((typeof b === 'string' && b.startsWith('#')) || Array.isArray(b));
  if (colorLike) {
    const ca = parseColor(a as ColorValue);
    const cb = parseColor(b as ColorValue);
    return ca.map((value, index) =>
      Math.max(0, Math.min(1, value + (cb[index] - value) * t)),
    ) as T;
  }
  return (t < 0.5 ? a : b) as T;
}

function interpolateRange<T>(range: T[], t: number): T {
  if (range.length === 0) throw new Error('[l7] scale.range 不能为空');
  if (range.length === 1) return range[0];
  const scaled = t * (range.length - 1);
  const index = Math.max(0, Math.min(range.length - 2, Math.floor(scaled)));
  return interpolate(range[index], range[index + 1], scaled - index);
}

function scaleValues<T>(raw: unknown[], channel: FieldChannel<T>): T[] {
  const scale = channel.scale;
  if (!scale || !scale.type || scale.type === 'identity') {
    if (scale?.domain || scale?.range) {
      throw new Error('[l7] identity 比例尺不接受 domain/range；请显式设置 scale.type');
    }
    return raw.map((value) =>
      value === null || value === undefined ? fallbackValue(channel) : (value as T),
    );
  }

  const { type, range } = scale;
  if (!range || range.length === 0) throw new Error(`[l7] ${type} 比例尺需要非空 range`);

  if (type === 'ordinal') {
    const domain = ordinalDomain(raw, scale.domain);
    const indexes = new Map(domain.map((value, index) => [value, index]));
    return raw.map((value) => {
      const index = indexes.get(value as string | number);
      if (index === undefined) return fallbackValue(channel);
      return range[index % range.length];
    });
  }

  if (type === 'threshold') {
    const thresholds = scale.domain;
    validateThresholds(thresholds, range.length);
    return raw.map((value) => {
      if (typeof value !== 'number' || !Number.isFinite(value)) return fallbackValue(channel);
      return range[thresholdIndex(thresholds, value)];
    });
  }

  const [domainMin, domainMax] = numericDomain(raw, scale.domain);
  if (type === 'log' && (domainMin <= 0 || domainMax <= 0)) {
    throw new Error('[l7] log 比例尺 domain 必须大于 0');
  }
  const min = transform(domainMin, type);
  const max = transform(domainMax, type);
  return raw.map((value) => {
    if (typeof value !== 'number' || !Number.isFinite(value)) return fallbackValue(channel);
    if (type === 'log' && value <= 0) return fallbackValue(channel);
    let t = max === min ? 0.5 : (transform(value, type) - min) / (max - min);
    if (scale.clamp) t = Math.max(0, Math.min(1, t));
    if (type === 'quantize') {
      const index = Math.max(0, Math.min(range.length - 1, Math.floor(t * range.length)));
      return range[index];
    }
    return interpolateRange(range, t);
  });
}

/** 任意属性源的统一通道求值。 */
export function resolveValuesFrom<T>(
  propertiesOf: (index: number) => Record<string, unknown> | null,
  length: number,
  value: AccessorValue<T>,
): T[] {
  if (typeof value === 'function') {
    return Array.from({ length }, (_, index) => {
      const properties = propertiesOf(index) ?? {};
      return (value as Accessor<T>)({ properties, index }, index);
    });
  }
  const constantChannel = isConstantChannel(value);
  const fieldChannel = isFieldChannel(value);
  if (constantChannel && fieldChannel) {
    throw new Error('[l7] ChannelSpec 不能同时配置 value 和 field');
  }
  if (constantChannel) return new Array<T>(length).fill(value.value);
  if (fieldChannel) {
    const path = fieldPath(value.field);
    const raw = Array.from({ length }, (_, index) =>
      fieldValue(propertiesOf(index) ?? {}, path),
    );
    return scaleValues(raw, value);
  }
  return new Array<T>(length).fill(value as T);
}

/** DataTable 上的统一通道求值。 */
export function resolveAccessor<T>(data: DataTable, value: AccessorValue<T>): T[] {
  return resolveValuesFrom((index) => getProperties(data, index), data.length, value);
}

function legendLabel(value: ColorValue | number): string {
  return typeof value === 'number' ? String(+value.toPrecision(6)) : String(value);
}

/** 从图层使用的颜色或尺寸通道生成图例。省略比例尺 domain 时可传入数据推导。 */
export function getLegendItems<T extends ColorValue | number>(
  channel: AccessorValue<T>,
  data?: DataTable | FeatureCollection,
): LegendItem<T>[] {
  const field = isFieldChannel(channel) ? channel : undefined;
  const scale = field?.scale;
  const table = data && ('arrow' in data ? data : tableFromGeoJSON(data));
  if (!field || !scale || !scale.type || scale.type === 'identity') {
    const values = field || typeof channel === 'function'
      ? table ? resolveAccessor(table, channel) : []
      : resolveValuesFrom(() => null, 1, channel);
    const distinct = new Map(values.map((value) => [String(value), value]));
    return Array.from(distinct.values(), (value) => ({ label: legendLabel(value), value }));
  }

  const path = fieldPath(field.field);
  const raw = !scale.domain && table
    ? Array.from({ length: table.length }, (_, index) => fieldValue(getProperties(table, index) ?? {}, path))
    : [];
  if (!scale.domain && !raw.length) return [];
  const { range, type } = scale;
  if (!range?.length) throw new Error(`[l7] ${type} 比例尺需要非空 range`);
  let items: LegendItem<T>[];
  if (scale.type === 'ordinal') {
    const domain = ordinalDomain(raw, scale.domain);
    items = scaleValues(domain, field).map((value, index) => ({ label: String(domain[index]), value }));
  } else if (scale.type === 'threshold') {
    validateThresholds(scale.domain, range.length);
    const bounds = scale.domain.map(legendLabel);
    const labels = bounds.length
      ? [`< ${bounds[0]}`, ...bounds.slice(1).map((upper, index) => `${bounds[index]} – ${upper}`), `≥ ${bounds[bounds.length - 1]}`]
      : ['全部'];
    items = range.map((value, index) => ({ label: labels[index], value }));
  } else {
    const [start, end] = numericDomain(raw, scale.domain);
    if (start === end) {
      items = [{ label: legendLabel(start), value: scaleValues([start], field)[0] }];
    } else if (type === 'quantize') {
      const step = (end - start) / range.length;
      items = range.map((value, index) => ({
        label: `${legendLabel(start + index * step)} – ${legendLabel(start + (index + 1) * step)}`,
        value,
      }));
    } else {
      if (type === 'log' && (start <= 0 || end <= 0)) throw new Error('[l7] log 比例尺 domain 必须大于 0');
      const min = transform(start, type);
      const max = transform(end, type);
      items = range.map((value, index) => {
        const t = range.length === 1 ? 0.5 : index / (range.length - 1);
        return { label: legendLabel(inverseTransform(min + (max - min) * t, type)), value };
      });
    }
  }
  const fallback = field.fallback ?? scale.unknown;
  if (fallback !== undefined) items.push({ label: '其他', value: fallback });
  return items;
}

/** 颜色求值 → 逐要素 RGBA（0-1）展平数组，alpha 乘以 opacity。 */
export function resolveColors(
  data: DataTable,
  value: AccessorValue<ColorValue>,
  opacity = 1,
): Float32Array {
  return resolveColorsFrom((index) => getProperties(data, index), data.length, value, opacity);
}

/** 颜色求值（任意属性源，如聚合单元格统计）→ 逐项 RGBA 展平数组。 */
export function resolveColorsFrom(
  propertiesOf: (index: number) => Record<string, unknown> | null,
  length: number,
  value: AccessorValue<ColorValue>,
  opacity = 1,
): Float32Array {
  const values = resolveValuesFrom(propertiesOf, length, value);
  const out = new Float32Array(length * 4);
  for (let index = 0; index < length; index++) {
    const [r, g, b, a] = parseColor(values[index]);
    out[index * 4] = r;
    out[index * 4 + 1] = g;
    out[index * 4 + 2] = b;
    out[index * 4 + 3] = a * opacity;
  }
  return out;
}

/** 数值求值 → 逐要素 Float32Array。 */
export function resolveFloats(
  data: DataTable,
  value: AccessorValue<number>,
): Float32Array {
  return checkedFloat32(resolveAccessor(data, value));
}

/** 数值求值（任意属性源，如聚合单元格统计）→ 逐项 Float32Array。 */
export function resolveFloatsFrom(
  propertiesOf: (index: number) => Record<string, unknown> | null,
  length: number,
  value: AccessorValue<number>,
): Float32Array {
  return checkedFloat32(resolveValuesFrom(propertiesOf, length, value));
}

function checkedFloat32(values: unknown[]): Float32Array {
  if (values.some((value) => typeof value !== 'number' || !Number.isFinite(value))) {
    throw new Error('[l7] 数值通道只能产生有限数字');
  }
  return Float32Array.from(values as number[]);
}
