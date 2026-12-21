import { booleanPointInPolygon } from '@turf/boolean-point-in-polygon';
import { lineSplit } from '@turf/line-split';
import type { AnalysisFeature, AnalysisOptions, PolygonFeature, Position } from '../types';
import { polygons, readPair, result } from '../utils';

function clippedLine(
  geometry: Extract<AnalysisFeature['geometry'], { type: 'LineString' | 'MultiLineString' }>,
  mask: PolygonFeature,
) {
  const paths = geometry.type === 'LineString' ? [geometry.coordinates] : geometry.coordinates;

  return paths.flatMap((coordinates) => {
    if (coordinates.length < 2) return [];

    const line = { type: 'LineString' as const, coordinates };
    const parts = lineSplit(line, mask).features;
    const candidates = parts.length ? parts.map((part) => part.geometry.coordinates) : [coordinates];

    // No interior edge of a split part crosses the mask, so one midpoint is enough.
    return candidates.flatMap((part) => {
      const [x, y] = part[0];
      const next = part.find(([px, py]) => px !== x || py !== y);
      if (!next) return [];

      const midpoint: Position = [(x + next[0]) / 2, (y + next[1]) / 2];
      if (!booleanPointInPolygon(midpoint, mask)) return [];

      return [part.map(([px, py]): Position => [px, py])];
    });
  });
}

/**
 * Clip points, lines, or polygons to a polygon mask, keeping source attributes.
 *
 * @example
 * await clip({
 *   source: { data: roads },
 *   mask: { data: cityBoundary },
 * });
 */
export async function clip(options: AnalysisOptions<'clip'>) {
  const [source, mask] = await readPair(options.source, options.mask);
  const maskPolygons = polygons(mask);
  const { intersectPolygons, mergedPolygons, polygonGeometry } = await import('../utils/overlay');
  const merged = mergedPolygons(maskPolygons);
  if (!merged.length) return result([]);

  const maskGeometry = polygonGeometry(merged);
  const maskFeature: PolygonFeature = { type: 'Feature', geometry: maskGeometry, properties: {} };

  const features = source.flatMap((feature): AnalysisFeature[] => {
    const { geometry } = feature;

    switch (geometry.type) {
      case 'Point':
        return booleanPointInPolygon(geometry, maskGeometry) ? [feature] : [];

      case 'LineString':
      case 'MultiLineString': {
        const paths = clippedLine(geometry, maskFeature);
        if (!paths.length) return [];

        return [{ ...feature, geometry: { type: 'MultiLineString', coordinates: paths } }];
      }

      case 'Polygon':
      case 'MultiPolygon': {
        const coordinates = intersectPolygons(geometry.coordinates, merged);
        return coordinates.length ? [{ ...feature, geometry: polygonGeometry(coordinates) }] : [];
      }
    }
  });

  return result(features);
}
