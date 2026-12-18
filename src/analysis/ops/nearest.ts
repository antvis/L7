import type { AnalysisOptions } from '../types';
import { metersBetween, points, readPair, result } from '../utils';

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
  const features = source.map((point) => {
    let distance = Infinity;
    let nearestIndex: number | null = null;

    for (let i = 0; i < target.length; i++) {
      const next = metersBetween(point.geometry.coordinates, target[i].geometry.coordinates);
      if (next < distance) {
        distance = next;
        nearestIndex = i;
      }
    }

    return {
      ...point,
      properties: { ...point.properties, nearestIndex, distance: nearestIndex === null ? null : distance },
    };
  });

  return result(features);
}
