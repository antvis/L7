import type { AnalysisOptions, PolygonFeature } from '../types';
import { polygons, readPair, result } from '../utils';

/**
 * Return the polygon overlap of each matching source and target pair.
 *
 * @example
 * await intersection({
 *   source: { data: districts },
 *   target: { data: floodZones },
 * });
 */
export async function intersection(options: AnalysisOptions<'intersection'>) {
  const [sourceFeatures, targetFeatures] = await readPair(options.source, options.target);
  const source = polygons(sourceFeatures);
  const target = polygons(targetFeatures);
  const { intersectPolygons, polygonGeometry } = await import('../utils/overlay');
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
