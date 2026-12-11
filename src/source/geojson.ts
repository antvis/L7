import { FixedSizeList, Float64, Field, List, vectorFromArray, tableFromArrays } from 'apache-arrow';
import type { Loader } from './loader';
import type { DataTable } from './table';

export type Position = [number, number];

/** GeoJSON 几何（L7 当前支持的子集）。 */
export type Geometry =
  | { type: 'Point'; coordinates: Position }
  | { type: 'LineString'; coordinates: Position[] }
  | { type: 'MultiLineString'; coordinates: Position[][] }
  | { type: 'Polygon'; coordinates: Position[][] }
  | { type: 'MultiPolygon'; coordinates: Position[][][] };

export type Feature = {
  type?: 'Feature';
  geometry: Geometry;
  properties?: Record<string, unknown> | null;
};

export type FeatureCollection = {
  type: 'FeatureCollection';
  features: Feature[];
};

/** 兼容别名：早期仅支持 Point 时的类型名。 */
export type PointCollection = FeatureCollection;

// GeoArrow 结构：Point = FS2；LineString = List<FS2>；
// MultiLineString / Polygon 同构 List<List<FS2>>；MultiPolygon = List<List<List<FS2>>>
const XY = new FixedSizeList(2, new Field('xy', new Float64()));
const PATH = new List(new Field('coords', XY));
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
  }
}

/** GeoJSON FeatureCollection → GeoArrow 列存（geometry + properties）。 */
export function tableFromGeoJSON(geojson: FeatureCollection): DataTable {
  const features = geojson.features;
  if (features.length === 0) return { arrow: tableFromArrays({}), length: 0 };
  const type = features[0].geometry.type;
  for (const f of features) {
    if (f.geometry.type !== type) {
      throw new Error(`[l7] 一个集合一种几何类型：${type} 与 ${f.geometry.type} 混用`);
    }
  }
  const geometry = vectorFromArray(
    features.map((f) => f.geometry.coordinates),
    arrowTypeFor(type),
  );
  const arrow = tableFromArrays({
    // 运行时接受 Vector 列，类型签名未覆盖（tableFromArrays 只声明了数组）
    geometry: geometry as unknown as readonly unknown[],
    properties: features.map((f) => f.properties ?? {}),
  });
  return { arrow, geometryColumn: 'geometry', length: arrow.numRows };
}

export const geojsonLoader: Loader = async (input) => {
  const text =
    typeof input === 'string'
      ? await (await fetch(input)).text()
      : new TextDecoder().decode(input);
  return tableFromGeoJSON(JSON.parse(text) as FeatureCollection);
};
