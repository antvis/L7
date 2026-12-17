import type { AnalysisFeature } from '../types';
import { matches, result } from '../utils';

/**
 * Mark each source feature that contains at least one complete target feature.
 *
 * @example
 * await analyze({
 *   type: 'contains',
 *   source: { data: districts },
 *   target: { data: stations },
 * });
 */
export function contains(source: AnalysisFeature[], target: AnalysisFeature[]) {
  const features = source.map((feature) => {
    const contains = target.some((other) => matches(feature, other, 'contains'));
    return { ...feature, properties: { ...feature.properties, contains } };
  });

  return result(features);
}
