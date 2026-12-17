import { difference as subtractPolygons } from 'polyclip-ts';
import type { PolygonFeature } from '../types';
import { mergedPolygons, polygonGeometry, result } from '../utils';

/**
 * Subtract the combined target area from each source polygon.
 *
 * @example
 * await analyze({
 *   type: 'difference',
 *   source: { data: districts },
 *   target: { data: lakes },
 * });
 */
export function difference(source: PolygonFeature[], target: PolygonFeature[]) {
  const mask = mergedPolygons(target);
  if (!mask.length) return result(source);

  const features = source.flatMap((feature) => {
    const coordinates = subtractPolygons(feature.geometry.coordinates, mask);
    return coordinates.length ? [{ ...feature, geometry: polygonGeometry(coordinates) }] : [];
  });

  return result(features);
}
