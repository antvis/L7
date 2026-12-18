import type { AnalysisOptions } from '../types';
import { pointSearch, points, polygons, readPair, result, summarize } from '../utils';

/**
 * Aggregate points separately for each polygon, keeping unmatched polygons.
 *
 * @example
 * await summarizeWithin({
 *   points: { data: stations },
 *   polygons: { data: districts },
 *   aggregates: [{ op: 'count', as: 'stations' }],
 * });
 */
export async function summarizeWithin(options: AnalysisOptions<'summarize-within'>) {
  const [source, target] = await readPair(options.points, options.polygons);
  const pointFeatures = points(source);
  const polygonFeatures = polygons(target);
  const { aggregates } = options;
  const includeBoundary = options.includeBoundary ?? true;
  const search = pointSearch(pointFeatures);
  const features = polygonFeatures.map((polygon) => {
    const stats = summarize(search.within(polygon, includeBoundary), aggregates);
    return { ...polygon, properties: { ...polygon.properties, ...stats } };
  });

  return result(features);
}
