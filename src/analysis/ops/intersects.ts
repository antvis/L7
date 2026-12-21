import type { AnalysisOptions } from '../types';
import { matches, readPair, result } from '../utils';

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
  const features = source.map((feature) => {
    const intersects = target.some((other) => matches(feature, other, 'intersects'));
    return { ...feature, properties: { ...feature.properties, intersects } };
  });

  return result(features);
}
