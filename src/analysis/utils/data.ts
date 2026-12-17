import type { FeatureCollection, Geometry } from 'geojson';
import type { AnalysisFeature, AnalysisInput, AnalysisResult, PointFeature, PolygonFeature, Position } from '../types';

function xy([x, y]: number[]): Position {
  return [x, y];
}

function xyz(position: number[]): [number, number] | [number, number, number] {
  return position.length < 3 ? xy(position) : [position[0], position[1], position[2]];
}

export function geometryOf(geometry: Exclude<Geometry, { type: 'MultiPoint' }>): AnalysisFeature['geometry'] {
  switch (geometry.type) {
    case 'Point':
      return { type: geometry.type, coordinates: xyz(geometry.coordinates) };
    case 'LineString':
      return { type: geometry.type, coordinates: geometry.coordinates.map(xyz) };
    case 'MultiLineString':
      return { type: geometry.type, coordinates: geometry.coordinates.map((line) => line.map(xyz)) };
    case 'Polygon':
      return { type: geometry.type, coordinates: geometry.coordinates.map((ring) => ring.map(xy)) };
    case 'MultiPolygon':
      return {
        type: geometry.type,
        coordinates: geometry.coordinates.map((polygon) => polygon.map((ring) => ring.map(xy))),
      };
    case 'GeometryCollection':
      throw new Error('[l7/analysis] GeometryCollection is not supported');
  }
}

export async function readFeatures({ data }: AnalysisInput): Promise<AnalysisFeature[]> {
  let collection: FeatureCollection;

  if (typeof data === 'string') {
    const response = await fetch(data);
    if (!response.ok) throw new Error(`[l7/analysis] GeoJSON request failed: ${response.status}`);
    collection = await response.json() as FeatureCollection;
  } else {
    collection = data instanceof Uint8Array ? JSON.parse(new TextDecoder().decode(data)) as FeatureCollection : data;
  }

  if (collection?.type !== 'FeatureCollection') {
    throw new Error('[l7/analysis] Expected a GeoJSON FeatureCollection');
  }

  return collection.features.flatMap(({ id, geometry, properties }): AnalysisFeature[] => {
    if (!geometry) return [];

    if (geometry.type === 'MultiPoint') {
      return geometry.coordinates.map((position) => ({
        type: 'Feature',
        geometry: { type: 'Point', coordinates: xyz(position) },
        properties: properties ?? {},
      }));
    }

    return [{
      type: 'Feature',
      ...(id === undefined ? {} : { id }),
      geometry: geometryOf(geometry),
      properties: properties ?? {},
    }];
  });
}

export function points(features: AnalysisFeature[]): PointFeature[] {
  if (features.some(({ geometry }) => geometry.type !== 'Point')) throw new Error('[l7/analysis] Expected Point features');
  return features as PointFeature[];
}

export function polygons(features: AnalysisFeature[]): PolygonFeature[] {
  if (features.some(({ geometry }) => geometry.type !== 'Polygon' && geometry.type !== 'MultiPolygon')) {
    throw new Error('[l7/analysis] Expected Polygon or MultiPolygon features');
  }
  return features as PolygonFeature[];
}

export function result(features: AnalysisFeature[], metrics: Record<string, number> = {}): AnalysisResult {
  return { data: { type: 'FeatureCollection', features }, summary: { count: features.length, ...metrics } };
}
