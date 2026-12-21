import type { DataTable } from '../../source';
import { assert, getProperties } from '../../utils';
import { parseColor } from '../../utils/color';

export type RGBA = [number, number, number, number];
export type HexColor = `#${string}`;
export type ColorValue = HexColor | RGBA;

/** Stable data view passed to accessors. */
export interface AccessorDatum<P = Record<string, unknown>> {
  properties: P;
  index: number;
}

/** deck.gl-style runtime accessor. */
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
  /** Whether to clamp to the domain, defaults to false (extrapolation allowed). */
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
  domain?: Array<string | number | boolean>;
  range: T[];
  clamp?: never;
}

/** Serializable scale; constrains valid domain/range combinations by type. */
export type ScaleSpec<T> =
  | IdentityScaleSpec<T>
  | ContinuousScaleSpec<T>
  | QuantizeScaleSpec<T>
  | ThresholdScaleSpec<T>
  | OrdinalScaleSpec<T>;

/** Normalized JSON form of a constant channel. */
export interface ConstantChannel<T> {
  value: T;
  field?: never;
}

/** Normalized JSON form of a field channel. field is a dot path relative to feature.properties. */
export interface FieldChannel<T> {
  field: string;
  value?: never;
  scale?: ScaleSpec<T>;
  fallback?: T;
}

export type ChannelSpec<T> = ConstantChannel<T> | FieldChannel<T>;

/**
 * deck.gl-style runtime channel: constant / accessor; also accepts the AI-friendly serializable ChannelSpec.
 */
export type AccessorValue<T, P = Record<string, unknown>> =
  | T
  | Accessor<T, P>
  | ChannelSpec<T>;

/** Channel subset allowed in AI / JSON scenarios. */
export type SerializableAccessorValue<T> = T | ChannelSpec<T>;

function isConstantChannel<T>(value: AccessorValue<T>): value is ConstantChannel<T> {
  return typeof value === 'object' && value !== null && !Array.isArray(value) && 'value' in value;
}

function isFieldChannel<T>(value: AccessorValue<T>): value is FieldChannel<T> {
  return typeof value === 'object' && value !== null && !Array.isArray(value) && 'field' in value;
}

function fieldPath(field: string): string[] {
  const keys = field.split('.');
  assert(keys.every(Boolean), 'channel.field must be a non-empty dot-separated path');
  return keys;
}

function fieldValue(properties: Record<string, unknown>, path: string[]): unknown {
  let current: unknown = properties;
  for (const key of path) {
    if (typeof current !== 'object' || current === null) return undefined;
    if (key === '__proto__' || !Object.prototype.hasOwnProperty.call(current, key)) {
      return undefined;
    }
    current = (current as Record<string, unknown>)[key];
  }
  return current;
}

function fallbackValue<T>(channel: FieldChannel<T>): T {
  if ('fallback' in channel) return channel.fallback as T;
  if (channel.scale && 'unknown' in channel.scale) return channel.scale.unknown as T;
  assert(false, `Cannot map field "${channel.field}"; set fallback or scale.unknown`);
}

function numericDomain(values: unknown[], explicit?: Array<string | number>): [number, number] {
  if (explicit) {
    assert(
      explicit.length === 2 && explicit.every((value) => typeof value === 'number' && Number.isFinite(value)),
      'Continuous scale domain must contain two finite numbers',
    );
    return [explicit[0] as number, explicit[1] as number];
  }
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== 'number' || !Number.isFinite(value)) continue;
    if (value < min) min = value;
    if (value > max) max = value;
  }
  assert(Number.isFinite(min), 'Numeric scale requires at least one finite value');
  return [min, max];
}

function thresholdIndex(thresholds: Array<string | number>, value: number): number {
  let low = 0;
  let high = thresholds.length;
  while (low < high) {
    const middle = (low + high) >>> 1;
    if (value >= (thresholds[middle] as number)) low = middle + 1;
    else high = middle;
  }
  return low;
}

function transform(value: number, type: ScaleType): number {
  if (type === 'log') return Math.log(value);
  if (type === 'sqrt') return Math.sign(value) * Math.sqrt(Math.abs(value));
  return value;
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
  assert(range.length > 0, 'scale.range must not be empty');
  if (range.length === 1) return range[0];
  const scaled = t * (range.length - 1);
  const index = Math.max(0, Math.min(range.length - 2, Math.floor(scaled)));
  return interpolate(range[index], range[index + 1], scaled - index);
}

function scaleValues<T>(raw: unknown[], channel: FieldChannel<T>): T[] {
  const scale = channel.scale;
  if (!scale || scale.type == null || scale.type === 'identity') {
    assert(!scale?.domain && !scale?.range, 'Identity scales do not accept domain or range; set scale.type');
    return raw.map((value) =>
      value === null || value === undefined ? fallbackValue(channel) : (value as T),
    );
  }

  const type = scale.type;
  const range = scale.range;
  assert(range?.length, `${type} scale requires a non-empty range`);

  if (type === 'ordinal') {
    const domain =
      scale.domain ??
      [...new Set(raw.filter((value) => value !== null && value !== undefined))];
    assert(
      domain.every(
        (value) =>
          typeof value === 'string' || typeof value === 'boolean' ||
          (typeof value === 'number' && Number.isFinite(value)),
      ),
      'Ordinal scale domain must contain only strings, finite numbers, or booleans',
    );
    assert(new Set(domain).size === domain.length, 'Ordinal scale domain must not contain duplicates');
    const indexes = new Map<unknown, number>(domain.map((value, index) => [value, index]));
    return raw.map((value) => {
      const index = indexes.get(value);
      if (index === undefined) return fallbackValue(channel);
      return range[index % range.length];
    });
  }

  if (type === 'threshold') {
    const thresholds = scale.domain;
    assert(
      thresholds?.every((value) => typeof value === 'number' && Number.isFinite(value)),
      'Threshold scale domain must contain only finite numbers',
    );
    for (let index = 1; index < thresholds.length; index++) {
      assert(!((thresholds[index] as number) <= (thresholds[index - 1] as number)), 'Threshold scale domain must be strictly increasing');
    }
    assert(range.length === thresholds.length + 1, 'Threshold scale range must have one more entry than its domain');
    return raw.map((value) => {
      if (typeof value !== 'number' || !Number.isFinite(value)) return fallbackValue(channel);
      return range[thresholdIndex(thresholds, value)];
    });
  }

  const [domainMin, domainMax] = numericDomain(raw, scale.domain);
  assert(type !== 'log' || !(domainMin <= 0 || domainMax <= 0), 'Log scale domain must be greater than 0');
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

/** Unified channel evaluation over any property source. */
export function resolveValuesFrom<T>(
  propertiesOf: (index: number) => Record<string, unknown> | null,
  length: number,
  value: AccessorValue<T>,
): T[] {
  if (length === 0) return [];
  if (typeof value === 'function') {
    return Array.from({ length }, (_, index) => {
      const properties = propertiesOf(index) ?? {};
      return (value as Accessor<T>)({ properties, index }, index);
    });
  }
  const constantChannel = isConstantChannel(value);
  const fieldChannel = isFieldChannel(value);
  assert(!(constantChannel && fieldChannel), 'ChannelSpec cannot specify both value and field');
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

/** Unified channel evaluation over a DataTable. */
export function resolveAccessor<T>(data: DataTable, value: AccessorValue<T>): T[] {
  return resolveValuesFrom((index) => getProperties(data, index), data.length, value);
}

/** Color evaluation → per-feature flattened RGBA (0-1) array, alpha multiplied by opacity. */
export function resolveColors(
  data: DataTable,
  value: AccessorValue<ColorValue>,
  opacity = 1,
): Float32Array {
  return resolveColorsFrom((index) => getProperties(data, index), data.length, value, opacity);
}

/** Color evaluation (any property source, e.g. aggregated cell stats) → per-item flattened RGBA array. */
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

/** Numeric evaluation → per-feature Float32Array. */
export function resolveFloats(
  data: DataTable,
  value: AccessorValue<number>,
): Float32Array {
  return checkedFloat32(resolveAccessor(data, value));
}

/** Numeric evaluation (any property source, e.g. aggregated cell stats) → per-item Float32Array. */
export function resolveFloatsFrom(
  propertiesOf: (index: number) => Record<string, unknown> | null,
  length: number,
  value: AccessorValue<number>,
): Float32Array {
  return checkedFloat32(resolveValuesFrom(propertiesOf, length, value));
}

function checkedFloat32(values: unknown[]): Float32Array {
  assert(values.every((value) => typeof value === 'number' && Number.isFinite(value)), 'Numeric channel must resolve to finite numbers');
  return Float32Array.from(values as number[]);
}
