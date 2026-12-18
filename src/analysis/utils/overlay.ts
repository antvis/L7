import { union } from 'polyclip-ts';
import type { PolygonFeature } from '../types';

export { difference as subtractPolygons, intersection as intersectPolygons } from 'polyclip-ts';

type MultiPolygonCoordinates = Extract<PolygonFeature['geometry'], { type: 'MultiPolygon' }>['coordinates'];

export function mergedPolygons(features: PolygonFeature[]): MultiPolygonCoordinates {
  const polygons = features.flatMap(({ geometry }) => (
    geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates
  ));

  return polygons.length ? union(polygons) : [];
}

export function polygonGeometry(coordinates: MultiPolygonCoordinates): PolygonFeature['geometry'] {
  return coordinates.length === 1
    ? { type: 'Polygon', coordinates: coordinates[0] }
    : { type: 'MultiPolygon', coordinates };
}
