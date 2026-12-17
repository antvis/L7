import { intersection as intersectPolygons } from 'polyclip-ts';
import type { PolygonFeature } from '../types';
import { polygonGeometry, result } from '../utils';

/**
 * Return the polygon overlap of each matching source and target pair.
 *
 * @example
 * await analyze({
 *   type: 'intersection',
 *   source: { data: districts },
 *   target: { data: floodZones },
 * });
 */
export function intersection(source: PolygonFeature[], target: PolygonFeature[]) {
  const features: PolygonFeature[] = [];

  for (const [sourceIndex, feature] of source.entries()) {
    for (const [targetIndex, other] of target.entries()) {
      const coordinates = intersectPolygons(feature.geometry.coordinates, other.geometry.coordinates);
      if (!coordinates.length) continue;

      features.push({
        type: 'Feature',
        geometry: polygonGeometry(coordinates),
        properties: { ...feature.properties, sourceIndex, targetIndex, joined: other.properties },
      });
    }
  }

  return result(features);
}
