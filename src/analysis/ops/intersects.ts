import type { AnalysisOptions } from '../types';
import { createMatcher, readPair, result } from '../utils';

/**
 * Mark each source feature that touches or overlaps any target feature.
 *
 * @example
 * await intersects({
 *   source: { data: roads },
 *   target: { data: districts },
 * });
 */
export async function intersects(options: AnalysisOptions<'intersects'>) {
  const [source, target] = await readPair(options.source, options.target);
  const matches = await createMatcher(source, target, 'intersects');
  const features = source.map((feature) => {
    const intersects = target.some((other) => matches(feature, other));
    return { ...feature, properties: { ...feature.properties, intersects } };
  });

  return result(features);
}
