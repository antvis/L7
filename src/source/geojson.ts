import { FixedSizeList, Float64, Field, Table, vectorFromArray } from 'apache-arrow';
import type { Loader } from './loader';

type PointFeature = {
  geometry: { type: 'Point'; coordinates: [number, number] };
};

type PointCollection = { type: 'FeatureCollection'; features: PointFeature[] };

/** GeoJSON FeatureCollection（仅 Point）→ GeoArrow 列存。 */
export const geojsonLoader: Loader = async (input) => {
  const text =
    typeof input === 'string'
      ? await (await fetch(input)).text()
      : new TextDecoder().decode(input);
  const geojson = JSON.parse(text) as PointCollection;

  const geometry = vectorFromArray(
    geojson.features.map((f) => f.geometry.coordinates),
    new FixedSizeList(2, new Field('xy', new Float64())),
  );
  const arrow = new Table({ geometry });
  return { arrow, geometryColumn: 'geometry', length: arrow.numRows };
};
