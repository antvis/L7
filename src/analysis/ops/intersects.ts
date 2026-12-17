import type { AnalysisFeature } from '../types';
import { matches, result } from '../utils';

/**
 * Mark each source feature that touches or overlaps any target feature.
 *
 * @example
 * await analyze({
 *   type: 'intersects',
 *   source: { data: roads },
 *   target: { data: districts },
 * });
 */
export function intersects(source: AnalysisFeature[], target: AnalysisFeature[]) {
  const features = source.map((feature) => {
    const intersects = target.some((other) => matches(feature, other, 'intersects'));
    return { ...feature, properties: { ...feature.properties, intersects } };
  });

  return result(features);
}
