import type { AnalysisOptions } from '../types';
import { polygons, readFeatures, result } from '../utils';

/**
 * Merge all input areas into one Polygon or MultiPolygon without attributes.
 *
 * @example
 * await union({
 *   source: { data: districts },
 * });
 */
export async function union({ source }: AnalysisOptions<'union'>) {
  const features = polygons(await readFeatures(source));
  const { mergedPolygons, polygonGeometry } = await import('../utils/overlay');
  const coordinates = mergedPolygons(features);
  if (!coordinates.length) return result([]);

  return result([{
    type: 'Feature',
    geometry: polygonGeometry(coordinates),
    properties: {},
  }]);
}
