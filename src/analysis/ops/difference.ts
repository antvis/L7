import type { AnalysisOptions } from '../types';
import { polygons, readPair, result } from '../utils';

/**
 * Subtract the combined target area from each source polygon.
 *
 * @example
 * await difference({
 *   source: { data: districts },
 *   target: { data: lakes },
 * });
 */
export async function difference(options: AnalysisOptions<'difference'>) {
  const [sourceFeatures, targetFeatures] = await readPair(options.source, options.target);
  const source = polygons(sourceFeatures);
  const target = polygons(targetFeatures);
  const { mergedPolygons, polygonGeometry, subtractPolygons } = await import('../utils/overlay');
  const mask = mergedPolygons(target);
  if (!mask.length) return result(source);

  const features = source.flatMap((feature) => {
    const coordinates = subtractPolygons(feature.geometry.coordinates, mask);
    return coordinates.length ? [{ ...feature, geometry: polygonGeometry(coordinates) }] : [];
  });

  return result(features);
}
