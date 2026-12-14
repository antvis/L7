import type { AnalysisFeature } from '../types';
import { matches, result } from '../utils';

/**
 * Keep every source feature and attach properties from its first target match.
 *
 * @example
 * await analyze({
 *   type: 'spatial-join',
 *   source: { data: stations },
 *   target: { data: districts },
 *   predicate: 'within', // defaults to intersects
 * });
 */
export function spatialJoin(
  source: AnalysisFeature[],
  target: AnalysisFeature[],
  predicate: 'intersects' | 'within' | 'contains',
) {
  const features = source.map((feature) => {
    const index = target.findIndex((other) => matches(feature, other, predicate));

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
