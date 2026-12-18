import type { AnalysisOptions } from '../types';
import { pointSearch, points, readPair, requirePositive, result, summarize } from '../utils';

/**
 * Aggregate points within a radius of each center. The radius is inclusive.
 *
 * @example
 * await summarizeNearby({
 *   source: { data: stations },
 *   around: { data: schools },
 *   distance: 500, // meters
 *   aggregates: [{ op: 'count', as: 'stations' }],
 * });
 */
export async function summarizeNearby(options: AnalysisOptions<'summarize-nearby'>) {
  const [sourceFeatures, aroundFeatures] = await readPair(options.source, options.around);
  const source = points(sourceFeatures);
  const around = points(aroundFeatures);
  const { distance, aggregates } = options;
  requirePositive(distance, 'distance', true);

  const search = pointSearch(source);
  const features = around.map((point) => {
    const stats = summarize(search.nearby(point.geometry.coordinates, distance), aggregates);
    return { ...point, properties: { ...point.properties, ...stats } };
  });

  return result(features);
}
