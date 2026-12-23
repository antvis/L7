import type { AnalysisOptions } from '../types';
import { createMatcher, readPair, result } from '../utils';

/**
 * Mark each source feature that is entirely within one target feature.
 *
 * @example
 * await within({
 *   source: { data: stations },
 *   target: { data: districts },
 * });
 */
export async function within(options: AnalysisOptions<'within'>) {
  const [source, target] = await readPair(options.source, options.target);
  const matches = await createMatcher(source, target, 'within');
  const features = source.map((feature) => {
    const within = target.some((other) => matches(feature, other));
    return { ...feature, properties: { ...feature.properties, within } };
  });

  return result(features);
}
