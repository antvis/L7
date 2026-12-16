import type { Aggregate, PointFeature } from '../types';
import { pointSearch, requirePositive, result, summarize } from '../utils';

/**
 * Aggregate points within a radius of each center. The radius is inclusive.
 *
 * @example
 * await analyze({
 *   type: 'summarize-nearby',
 *   source: { data: stations },
 *   around: { data: schools },
 *   distance: 500, // meters
 *   aggregates: [{ op: 'count', as: 'stations' }],
 * });
 */
export function summarizeNearby(
  source: PointFeature[],
  around: PointFeature[],
  distance: number,
  aggregates: readonly Aggregate[],
) {
  requirePositive(distance, 'distance', true);

  const search = pointSearch(source);
  const features = around.map((point) => {
    const stats = summarize(search.nearby(point.geometry.coordinates, distance), aggregates);
    return { ...point, properties: { ...point.properties, ...stats } };
  });

  return result(features);
}
