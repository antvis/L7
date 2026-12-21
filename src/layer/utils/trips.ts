import { assert } from '../../utils/assert';

interface IndexedValues {
  readonly length: number;
  get(index: number): unknown;
}

/** Arrow List or plain array → array of finite numbers. */
export function toNumberArray(value: unknown): number[] {
  const values = Array.isArray(value)
    ? value
    : value && typeof value === 'object' && 'length' in value && 'get' in value
      ? Array.from({ length: (value as IndexedValues).length }, (_, index) =>
          (value as IndexedValues).get(index),
        )
      : [];
  assert(values.every((item) => typeof item === 'number' && Number.isFinite(item)), 'trips.timestamps must contain only finite numbers');
  return values as number[];
}
