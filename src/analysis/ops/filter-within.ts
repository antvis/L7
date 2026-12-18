import type { AnalysisOptions } from '../types';
import { pointSearch, points, polygons, readPair, result } from '../utils';

/**
 * Keep each point that belongs to at least one polygon, in input order.
 *
 * @example
 * await filterWithin({
 *   points: { data: stations },
 *   polygons: { data: districts },
 * });
 */
export async function filterWithin(options: AnalysisOptions<'filter-within'>) {
  const [source, target] = await readPair(options.points, options.polygons);
  const pointFeatures = points(source);
  const polygonFeatures = polygons(target);
  const includeBoundary = options.includeBoundary ?? true;
  const search = pointSearch(pointFeatures);
  const matched = new Set(polygonFeatures.flatMap((polygon) => search.within(polygon, includeBoundary)));

  return result(pointFeatures.filter((point) => matched.has(point)));
}
