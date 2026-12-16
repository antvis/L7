import type { AnalysisFeature } from '../types';
import { matches, result } from '../utils';

/**
 * Mark each source feature that is entirely within one target feature.
 *
 * @example
 * await analyze({
 *   type: 'within',
 *   source: { data: stations },
 *   target: { data: districts },
 * });
 */
export function within(source: AnalysisFeature[], target: AnalysisFeature[]) {
  const features = source.map((feature) => {
    const within = target.some((other) => matches(feature, other, 'within'));
    return { ...feature, properties: { ...feature.properties, within } };
  });

  return result(features);
}
