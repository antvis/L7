interface IndexedValues {
  readonly length: number;
  get(index: number): unknown;
}

/** Arrow List 或普通数组 → 有限数字数组。 */
export function toNumberArray(value: unknown): number[] {
  const values = Array.isArray(value)
    ? value
    : value && typeof value === 'object' && 'length' in value && 'get' in value
      ? Array.from({ length: (value as IndexedValues).length }, (_, index) =>
          (value as IndexedValues).get(index),
        )
      : [];
  if (values.some((item) => typeof item !== 'number' || !Number.isFinite(item))) {
    throw new Error('[l7] trips 时间数组只能包含有限数字');
  }
  return values as number[];
}
