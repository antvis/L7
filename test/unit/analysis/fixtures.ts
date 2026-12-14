import type {
  Feature,
  FeatureCollection,
  GeoJsonProperties,
  LineString,
  MultiLineString,
  MultiPolygon,
  Point,
  Polygon,
} from 'geojson';

export function input(...features: Feature[]): { data: FeatureCollection } {
  return { data: { type: 'FeatureCollection', features } };
}

export function point(x: number, y: number, properties: GeoJsonProperties = {}): Feature<Point> {
  return { type: 'Feature', geometry: { type: 'Point', coordinates: [x, y] }, properties };
}

export function line(...coordinates: number[][]): Feature<LineString> {
  return { type: 'Feature', geometry: { type: 'LineString', coordinates }, properties: {} };
}

export function multiLine(...lines: Feature<LineString>[]): Feature<MultiLineString> {
  return {
    type: 'Feature',
    geometry: { type: 'MultiLineString', coordinates: lines.map(({ geometry }) => geometry.coordinates) },
    properties: {},
  };
}

export function rectangle(
  west: number,
  south: number,
  east: number,
  north: number,
  properties: GeoJsonProperties = {},
): Feature<Polygon> {
  return {
    type: 'Feature',
    geometry: {
      type: 'Polygon',
      coordinates: [[[west, south], [east, south], [east, north], [west, north], [west, south]]],
    },
    properties,
  };
}

export function multiPolygon(...polygons: Feature<Polygon>[]): Feature<MultiPolygon> {
  return {
    type: 'Feature',
    geometry: { type: 'MultiPolygon', coordinates: polygons.map(({ geometry }) => geometry.coordinates) },
    properties: {},
  };
}
