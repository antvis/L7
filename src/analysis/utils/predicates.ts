import { booleanIntersects } from '@turf/boolean-intersects';
import { booleanWithin } from '@turf/boolean-within';
import type { AnalysisFeature, PolygonFeature } from '../types';

type Geometry = AnalysisFeature['geometry'];
type Matcher = (source: AnalysisFeature, target: AnalysisFeature) => boolean;

function isPolygon(geometry: Geometry): geometry is PolygonFeature['geometry'] {
  return geometry.type === 'Polygon' || geometry.type === 'MultiPolygon';
}

function hasHoles(geometry: Geometry): boolean {
  if (geometry.type === 'Polygon') return geometry.coordinates.length > 1;
  return geometry.type === 'MultiPolygon' && geometry.coordinates.some((polygon) => polygon.length > 1);
}

function isWithin(inner: Geometry, outer: Geometry, overlay?: typeof import('./overlay')): boolean {
  if (outer.type === 'Point') return inner.type === 'Point' && booleanWithin(inner, outer);
  if (outer.type === 'LineString' || outer.type === 'MultiLineString') {
    if (isPolygon(inner)) return false;
    const lines = outer.type === 'LineString' ? [outer.coordinates] : outer.coordinates;
    const parts: Geometry[] = inner.type === 'MultiLineString'
      ? inner.coordinates.map((coordinates) => ({ type: 'LineString', coordinates })) : [inner];
    return parts.every((part) => lines.some((coordinates) => booleanWithin(part, { type: 'LineString', coordinates })));
  }
  const multiPolygon: PolygonFeature['geometry'] = outer.type === 'MultiPolygon'
    ? outer : { type: 'MultiPolygon', coordinates: [outer.coordinates] };
  if (!booleanWithin(inner, multiPolygon)) return false;
  // A parcel's boundary can be entirely inside a district even when the parcel covers a district hole.
  if (overlay && isPolygon(inner) && hasHoles(outer)) {
    return overlay.subtractPolygons(inner.coordinates, outer.coordinates).length === 0;
  }
  return true;
}

export async function createMatcher(
  source: AnalysisFeature[],
  target: AnalysisFeature[],
  predicate: 'intersects' | 'within' | 'contains',
): Promise<Matcher> {
  if (predicate === 'intersects') return (a, b) => booleanIntersects(a, b);
  const [inner, outer] = predicate === 'within' ? [source, target] : [target, source];
  const needsOverlay = inner.some(({ geometry }) => isPolygon(geometry))
    && outer.some(({ geometry }) => hasHoles(geometry));
  const overlay = needsOverlay ? await import('./overlay') : undefined;

  return predicate === 'within'
    ? (a, b) => isWithin(a.geometry, b.geometry, overlay)
    : (a, b) => isWithin(b.geometry, a.geometry, overlay);
}
