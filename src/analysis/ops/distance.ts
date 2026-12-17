import type { AnalysisSpec } from '../types';
import { metersBetween, result, xyz } from '../utils';

/**
 * Measure the great-circle distance between two positions in meters.
 *
 * @example
 * await analyze({
 *   type: 'distance',
 *   from: [0, 0],
 *   to: [1, 0],
 * });
 */
export function distance({ from, to }: Extract<AnalysisSpec, { type: 'distance' }>) {
  const start = xyz(from);
  const end = xyz(to);
  const distance = metersBetween(start, end);
  const line = {
    type: 'Feature' as const,
    geometry: { type: 'LineString' as const, coordinates: [start, end] },
    properties: { distance },
  };

  return result([line], { distance });
}
