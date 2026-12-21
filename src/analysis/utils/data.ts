import type { FeatureCollection, Geometry } from 'geojson';
import type { AnalysisFeature, AnalysisInput, AnalysisResult, PointFeature, PolygonFeature, Position } from '../types';

function finite(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new Error('[l7/analysis] Coordinates must be finite numbers');
  }
  return value;
}

function arrayOf(value: unknown, label: string): unknown[] {
  if (!Array.isArray(value)) throw new Error(`[l7/analysis] Invalid ${label} coordinates`);
  return value;
}

function xy(position: unknown): Position {
  if (!Array.isArray(position) || position.length < 2) {
    throw new Error('[l7/analysis] Position must have at least two finite numbers');
  }
  return [finite(position[0]), finite(position[1])];
}

export function xyz(position: unknown): [number, number] | [number, number, number] {
  const pair = xy(position);
  return (position as unknown[]).length < 3 ? pair : [pair[0], pair[1], finite((position as unknown[])[2])];
}

export function geometryOf(geometry: Exclude<Geometry, { type: 'MultiPoint' }>): AnalysisFeature['geometry'] {
  switch (geometry.type) {
    case 'Point':
      return { type: geometry.type, coordinates: xyz(geometry.coordinates) };
    case 'LineString':
      return { type: geometry.type, coordinates: arrayOf(geometry.coordinates, 'LineString').map(xyz) };
    case 'MultiLineString':
      return {
        type: geometry.type,
        coordinates: arrayOf(geometry.coordinates, 'MultiLineString').map((line) => arrayOf(line, 'LineString').map(xyz)),
      };
    case 'Polygon':
      return {
        type: geometry.type,
        coordinates: arrayOf(geometry.coordinates, 'Polygon').map((ring) => arrayOf(ring, 'Polygon').map(xy)),
      };
    case 'MultiPolygon':
      return {
        type: geometry.type,
        coordinates: arrayOf(geometry.coordinates, 'MultiPolygon').map((polygon) => (
          arrayOf(polygon, 'Polygon').map((ring) => arrayOf(ring, 'Polygon').map(xy))
        )),
      };
    case 'GeometryCollection':
      throw new Error('[l7/analysis] GeometryCollection is not supported');
    default:
      throw new Error(`[l7/analysis] Unsupported geometry type: ${String((geometry as { type?: unknown }).type)}`);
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

  if (collection?.type !== 'FeatureCollection' || !Array.isArray(collection.features)) {
    throw new Error('[l7/analysis] Expected a GeoJSON FeatureCollection');
  }

  return collection.features.flatMap((feature, index): AnalysisFeature[] => {
    if (!feature || typeof feature !== 'object' || Array.isArray(feature) || feature.type !== 'Feature') {
      throw new Error(`[l7/analysis] Expected a GeoJSON Feature at features[${index}]`);
    }

    const { id, geometry, properties } = feature;
    if (geometry === null) return [];
    if (!geometry || typeof geometry !== 'object' || Array.isArray(geometry)) {
      throw new Error(`[l7/analysis] Invalid geometry at features[${index}]`);
    }

    if (geometry.type === 'MultiPoint') {
      return arrayOf(geometry.coordinates, 'MultiPoint').map((position) => ({
        type: 'Feature',
        geometry: { type: 'Point', coordinates: xyz(position) },
        properties: { ...properties },
      }));
    }

    return [{
      type: 'Feature',
      ...(id === undefined ? {} : { id }),
      geometry: geometryOf(geometry),
      properties: { ...properties },
    }];
  });
}

export function readPair(source: AnalysisInput, target: AnalysisInput) {
  return Promise.all([readFeatures(source), readFeatures(target)]);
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
