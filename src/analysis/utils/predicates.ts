import { booleanIntersects } from '@turf/boolean-intersects';
import { booleanWithin } from '@turf/boolean-within';
import type { AnalysisFeature, PolygonFeature } from '../types';

type Geometry = AnalysisFeature['geometry'];

function isWithin(inner: Geometry, outer: Geometry): boolean {
  if (outer.type === 'Point') return inner.type === 'Point' && booleanWithin(inner, outer);
  if (outer.type === 'LineString' || outer.type === 'MultiLineString') {
    if (inner.type === 'Polygon' || inner.type === 'MultiPolygon') return false;
    const lines = outer.type === 'LineString' ? [outer.coordinates] : outer.coordinates;
    const parts: Geometry[] = inner.type === 'MultiLineString'
      ? inner.coordinates.map((coordinates) => ({ type: 'LineString', coordinates })) : [inner];
    return parts.every((part) => lines.some((coordinates) => booleanWithin(part, { type: 'LineString', coordinates })));
  }
  const multiPolygon: PolygonFeature['geometry'] = outer.type === 'MultiPolygon'
    ? outer : { type: 'MultiPolygon', coordinates: [outer.coordinates] };
  return booleanWithin(inner, multiPolygon);
}

export function matches(
  source: AnalysisFeature,
  target: AnalysisFeature,
  predicate: 'intersects' | 'within' | 'contains',
): boolean {
  if (predicate === 'intersects') return booleanIntersects(source, target);
  return predicate === 'within' ? isWithin(source.geometry, target.geometry) : isWithin(target.geometry, source.geometry);
}
