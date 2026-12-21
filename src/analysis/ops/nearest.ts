import type { AnalysisOptions } from '../types';
import { points, readPair, result, spherePointIndex } from '../utils';

/**
 * Attach the nearest target's index and distance in meters to each source point.
 *
 * @example
 * await nearest({
 *   source: { data: schools },
 *   target: { data: stations },
 * });
 */
export async function nearest(options: AnalysisOptions<'nearest'>) {
  const [sourceFeatures, targetFeatures] = await readPair(options.source, options.target);
  const source = points(sourceFeatures);
  const target = points(targetFeatures);
  if (!source.length) return result([]);

  const index = spherePointIndex(target);
  const features = source.map((point) => {
    const { index: nearestIndex, distance } = index.nearest(point.geometry.coordinates);
    return {
      ...point,
      properties: { ...point.properties, nearestIndex, distance },
    };
  });

  return result(features);
}
