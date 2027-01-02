import {
  Bool,
  builderThroughIterable,
  Dictionary,
  Field,
  FixedSizeList,
  Float64,
  Int32,
  Int64,
  List,
  Null,
  Struct,
  tableFromArrays,
  TimestampMillisecond,
  Utf8,
  vectorFromArray,
  type DataType,
} from 'apache-arrow';
import { assert } from '../utils/assert';
import type { Loader } from './loader';
import type { DataTable, FeatureId } from './table';

export type Position = [number, number];
export type SpatialPosition = Position | [number, number, number];
export type LinePosition = SpatialPosition;

/** GeoJSON geometry (the subset L7 currently supports). */
export type Geometry =
  | { type: 'Point'; coordinates: SpatialPosition }
  | { type: 'MultiPoint'; coordinates: SpatialPosition[] }
  | { type: 'LineString'; coordinates: LinePosition[] }
  | { type: 'MultiLineString'; coordinates: LinePosition[][] }
  | { type: 'Polygon'; coordinates: Position[][] }
  | { type: 'MultiPolygon'; coordinates: Position[][][] };

export type Feature = {
  type?: 'Feature';
  id?: FeatureId;
  geometry: Geometry;
  properties?: Record<string, unknown> | null;
};

export type FeatureCollection = {
  type: 'FeatureCollection';
  features: Feature[];
};

// GeoArrow layout: Point = FS2; LineString = List<FS2>;
// MultiLineString / Polygon share List<List<FS2>>; MultiPolygon = List<List<List<FS2>>>
const XY = new FixedSizeList(2, new Field('xy', new Float64()));
const PATH = new List(new Field('coords', XY));
const XYZ = new FixedSizeList(3, new Field('xyz', new Float64()));
const PATH_3D = new List(new Field('coords', XYZ));
const PATHS_3D = new List(new Field('paths', PATH_3D));
const RINGS = new List(new Field('paths', PATH));
const POLYGON = new List(new Field('rings', RINGS));

function arrowTypeFor(type: Geometry['type']) {
  switch (type) {
    case 'Point':
      return XY;
    case 'LineString':
      return PATH;
    case 'MultiLineString':
    case 'Polygon':
      return RINGS;
    case 'MultiPolygon':
      return POLYGON;
    default:
      assert(false, `Unsupported GeoJSON geometry: ${type}`);
  }
}

function isDate(value: unknown): value is Date {
  return Object.prototype.toString.call(value) === '[object Date]';
}

function isObjectRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value) && !isDate(value);
}

function isScalarSample(value: unknown): boolean {
  return value != null && (typeof value !== 'object' || isDate(value));
}

function mergeSample(target: unknown, value: unknown): unknown {
  if (value == null) return target;
  if (target == null) {
    if (isObjectRecord(value)) return mergeSample(Object.create(null), value);
    if (Array.isArray(value)) return mergeSample([], value);
    return value;
  }
  if (Array.isArray(target)) {
    if (!Array.isArray(value)) return target;
    if (target.length > 0 && isScalarSample(target[0])) return target;
    let element = target[0];
    for (const item of value) {
      if (item == null) continue;
      element = mergeSample(element, item);
      if (isScalarSample(element)) break;
    }
    if (element !== undefined) target[0] = element;
    return target;
  }
  if (isObjectRecord(target)) {
    if (!isObjectRecord(value)) return target;
    for (const key of Object.keys(value)) {
      const current = target[key];
      if (isScalarSample(current)) continue;
      const next = mergeSample(current, value[key]);
      if (next !== undefined) target[key] = next;
    }
    return target;
  }
  return target;
}

function inferPropertyType(value: unknown): DataType {
  if (value == null) return new Null();
  if (typeof value === 'number') return new Float64();
  if (typeof value === 'string') return new Dictionary(new Utf8(), new Int32());
  if (typeof value === 'boolean') return new Bool();
  if (typeof value === 'bigint') return new Int64();
  if (isDate(value)) return new TimestampMillisecond();
  if (Array.isArray(value)) return new List(new Field('', inferPropertyType(value[0]), true));
  if (typeof value === 'object') {
    return new Struct(Object.entries(value).map(([key, child]) => new Field(key, inferPropertyType(child), true)));
  }
  throw new TypeError('Unable to infer Vector type from input values, explicit type declaration expected.');
}

/** GeoJSON FeatureCollection → GeoArrow columnar storage (geometry + properties). */
export function tableFromGeoJSON(geojson: FeatureCollection): DataTable {
  assert(
    geojson?.type === 'FeatureCollection' && Array.isArray(geojson.features),
    "Expected a GeoJSON FeatureCollection: { type: 'FeatureCollection', features }",
    TypeError,
  );
  const features = geojson.features.flatMap((feature, index): Feature[] => {
    const { geometry } = feature;
    assert(geometry.coordinates !== null, `features[${index}].geometry.coordinates must not be null`, TypeError);
    return geometry.type === 'MultiPoint'
      ? geometry.coordinates.map((coordinates) => ({ ...feature, geometry: { type: 'Point', coordinates } }))
      : [feature];
  });
  if (features.length === 0) return { arrow: tableFromArrays({}), length: 0 };
  let type = features[0].geometry.type;
  for (const f of features) {
    const next = f.geometry.type;
    if (next === type || `Multi${next}` === type) continue;
    assert(next === `Multi${type}`, `Cannot mix ${type} and ${next} geometries in one FeatureCollection`);
    type = next;
  }
  const coordinates = features.map(({ geometry }) => geometry.type === type ? geometry.coordinates : [geometry.coordinates]);
  let geometryType = arrowTypeFor(type);
  if (type === 'Point' && (coordinates as SpatialPosition[]).some((position) => position.length === 3)) {
    geometryType = XYZ;
    for (const [index, [x, y, z = 0]] of (coordinates as SpatialPosition[]).entries()) {
      coordinates[index] = [x, y, z];
    }
  } else if (type === 'LineString' || type === 'MultiLineString') {
    const paths = (type === 'LineString' ? coordinates.map((path) => [path]) : coordinates) as LinePosition[][][];
    if (paths.some((feature) => feature.some((path) => path.some((position) => position.length === 3)))) {
      geometryType = type === 'LineString' ? PATH_3D : PATHS_3D;
      for (const [index, feature] of paths.entries()) {
        const normalized = feature.map((path) => path.map(([x, y, z = 0]) => [x, y, z] as LinePosition));
        coordinates[index] = type === 'LineString' ? normalized[0] : normalized;
      }
    }
  }
  const geometry = vectorFromArray(coordinates, geometryType);
  // Arrow only reads null as missing by default, but features can also leave a property out.
  const rows = features.map((f) => f.properties ?? {});
  const sample: Record<string, unknown> = Object.create(null);
  for (const row of rows) mergeSample(sample, row);
  const propertiesType = inferPropertyType(sample);
  const [properties] = builderThroughIterable<DataType>({ type: propertiesType, nullValues: [null, undefined] })(rows);
  const arrow = tableFromArrays({
    // The runtime accepts Vector columns even though the type signature does not cover them (tableFromArrays only declares arrays)
    geometry: geometry as unknown as readonly unknown[],
    properties: properties as unknown as readonly unknown[],
  });
  const featureIds = features.some(({ id }) => id !== undefined) ? features.map(({ id }) => id) : undefined;
  return { arrow, geometryColumn: 'geometry', length: arrow.numRows, ...(featureIds && { featureIds }) };
}

export const geojsonLoader: Loader = async (input) => {
  let text: string;
  if (typeof input === 'string') {
    const response = await fetch(input);
    assert(response.ok, `GeoJSON request failed: ${response.status}`);
    text = await response.text();
  } else {
    text = new TextDecoder().decode(input);
  }
  return tableFromGeoJSON(JSON.parse(text) as FeatureCollection);
};
