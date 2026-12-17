import type { PolygonFeature } from '../types';
import { mergedPolygons, polygonGeometry, result } from '../utils';

/**
 * Merge all input areas into one Polygon or MultiPolygon without attributes.
 *
 * @example
 * await analyze({
 *   type: 'union',
 *   source: { data: districts },
 * });
 */
export function union(source: PolygonFeature[]) {
  const coordinates = mergedPolygons(source);
  if (!coordinates.length) return result([]);

  return result([{
    type: 'Feature',
    geometry: polygonGeometry(coordinates),
    properties: {},
  }]);
}
