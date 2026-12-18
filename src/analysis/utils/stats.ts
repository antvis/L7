import type { Aggregate, AnalysisFeature } from '../types';

function isNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

export function requirePositive(value: number, label: string, allowZero = false): void {
  if (!Number.isFinite(value) || (allowZero ? value < 0 : value <= 0)) {
    throw new Error(`[l7/analysis] ${label} must be ${allowZero ? 'non-negative' : 'positive'} and finite`);
  }
}

export function summarize(
  features: readonly AnalysisFeature[],
  aggregates: readonly Aggregate[],
): Record<string, number | null> {
  return Object.fromEntries(aggregates.map(({ op, field, as }) => {
    if (op === 'count') {
      const count = !field || field === '*'
        ? features.length
        : features.filter(({ properties }) => properties[field] != null).length;
      return [as, count];
    }

    let count = 0;
    let sum = 0;
    let min = Infinity;
    let max = -Infinity;
    for (const { properties } of features) {
      const value = properties[field];
      if (!isNumber(value)) continue;
      count++;
      sum += value;
      min = Math.min(min, value);
      max = Math.max(max, value);
    }

    if (op === 'sum') return [as, sum];
    if (!count) return [as, null];
    if (op === 'mean') return [as, sum / count];
    return [as, op === 'min' ? min : max];
  }));
}

export function numericField(feature: AnalysisFeature, field: string): number | undefined {
  if (!Object.prototype.hasOwnProperty.call(feature.properties, field)) return undefined;
  const value = feature.properties[field];
  return isNumber(value) ? value : undefined;
}
