import type { Aggregate, PointFeature, PolygonFeature } from '../types';
import { pointSearch, result, summarize } from '../utils';

/**
 * Aggregate points separately for each polygon, keeping unmatched polygons.
 *
 * @example
 * await analyze({
 *   type: 'summarize-within',
 *   points: { data: stations },
 *   polygons: { data: districts },
 *   aggregates: [{ op: 'count', as: 'stations' }],
 * });
 */
export function summarizeWithin(
  points: PointFeature[],
  polygons: PolygonFeature[],
  aggregates: readonly Aggregate[],
  includeBoundary: boolean,
) {
  const search = pointSearch(points);
  const features = polygons.map((polygon) => {
    const stats = summarize(search.within(polygon, includeBoundary), aggregates);
    return { ...polygon, properties: { ...polygon.properties, ...stats } };
  });

  return result(features);
}
