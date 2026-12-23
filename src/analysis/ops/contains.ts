import type { AnalysisOptions } from '../types';
import { createMatcher, readPair, result } from '../utils';

/**
 * Mark each source feature that contains at least one complete target feature.
 *
 * @example
 * await contains({
 *   source: { data: districts },
 *   target: { data: stations },
 * });
 */
export async function contains(options: AnalysisOptions<'contains'>) {
  const [source, target] = await readPair(options.source, options.target);
  const matches = await createMatcher(source, target, 'contains');
  const features = source.map((feature) => {
    const contains = target.some((other) => matches(feature, other));
    return { ...feature, properties: { ...feature.properties, contains } };
  });

  return result(features);
}
