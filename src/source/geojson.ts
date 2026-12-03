import { FixedSizeList, Float64, Field, Table, vectorFromArray } from 'apache-arrow';
import type { Loader } from './loader';
import type { DataTable } from './table';

type PointFeature = {
  geometry: { type: 'Point'; coordinates: [number, number] };
};

export type PointCollection = {
  type: 'FeatureCollection';
  features: PointFeature[];
};

/** GeoJSON FeatureCollection（仅 Point）→ GeoArrow 列存。 */
export function tableFromGeoJSON(geojson: PointCollection): DataTable {
  const geometry = vectorFromArray(
    geojson.features.map((f) => f.geometry.coordinates),
    new FixedSizeList(2, new Field('xy', new Float64())),
  );
  const arrow = new Table({ geometry });
  return { arrow, geometryColumn: 'geometry', length: arrow.numRows };
}

export const geojsonLoader: Loader = async (input) => {
  const text =
    typeof input === 'string'
      ? await (await fetch(input)).text()
      : new TextDecoder().decode(input);
  return tableFromGeoJSON(JSON.parse(text) as PointCollection);
};
