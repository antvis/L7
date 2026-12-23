import type { AnalysisOptions } from '../types';
import { createMatcher, readPair, result } from '../utils';

/**
 * Keep every source feature and attach properties from its first target match.
 *
 * @example
 * await spatialJoin({
 *   source: { data: stations },
 *   target: { data: districts },
 *   predicate: 'within', // defaults to intersects
 * });
 */
export async function spatialJoin(options: AnalysisOptions<'spatial-join'>) {
  const [source, target] = await readPair(options.source, options.target);
  const matches = await createMatcher(source, target, options.predicate ?? 'intersects');
  const features = source.map((feature) => {
    const index = target.findIndex((other) => matches(feature, other));

    return {
      ...feature,
      properties: {
        ...feature.properties,
        joinIndex: index < 0 ? null : index,
        joined: target[index]?.properties ?? null,
      },
    };
  });

  return result(features);
}
