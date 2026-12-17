import type { PointFeature, PolygonFeature } from '../types';
import { pointSearch, result } from '../utils';

/**
 * Keep each point that belongs to at least one polygon, in input order.
 *
 * @example
 * await analyze({
 *   type: 'filter-within',
 *   points: { data: stations },
 *   polygons: { data: districts },
 * });
 */
export function filterWithin(points: PointFeature[], polygons: PolygonFeature[], includeBoundary: boolean) {
  const search = pointSearch(points);
  const matched = new Set(polygons.flatMap((polygon) => search.within(polygon, includeBoundary)));

  return result(points.filter((point) => matched.has(point)));
}
