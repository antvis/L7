import { VectorTile } from '@mapbox/vector-tile';
import { PbfReader } from 'pbf';
import type { Feature } from '../../source';
import type { Tile } from './tile';

export interface MvtFeatureGroups {
  points: Feature[];
  lines: Feature[];
  polygons: Feature[];
}

interface MvtFeature {
  getFeature(): Feature;
  properties: Readonly<Record<string, unknown>>;
}

export type DecodedMvtTile = ReadonlyMap<string, () => readonly MvtFeature[]>;

export type MvtFilter = (properties: Readonly<Record<string, unknown>>, sourceLayer: string) => boolean;

/** Decode the tile independently of any drawing layer's filters. */
export function decodeMvtTile(
  bytes: Uint8Array,
  { z, x, y }: Tile,
  promoteId?: string | Record<string, string>,
): DecodedMvtTile {
  const tile = new VectorTile(new PbfReader(bytes));
  const layers = new Map<string, () => readonly MvtFeature[]>();
  for (const [name, layer] of Object.entries(tile.layers)) {
    const field = typeof promoteId === 'string' ? promoteId : promoteId?.[name];
    let features: MvtFeature[] | undefined;
    layers.set(name, () => features ??= Array.from({ length: layer.length }, (_, index) => {
      const raw = layer.feature(index);
      const properties = raw.properties;
      let feature: Feature | undefined;
      return {
        properties,
        getFeature: () => {
          if (feature) return feature;
          const id = field === undefined ? raw.id : properties[field];
          feature = {
            ...(typeof id === 'string' || typeof id === 'number'
              ? { id: JSON.stringify(field === undefined ? [name, z, x, y, id] : [name, id]) }
              : {}),
            geometry: raw.toGeoJSON(x, y, z).geometry as Feature['geometry'],
            properties: { sourceLayer: name, ...(raw.id === undefined ? {} : { id: raw.id }), ...properties },
          };
          return feature;
        },
      };
    }));
  }
  return layers;
}

/** Select the features needed by one drawing layer without changing the cached tile. */
export function selectMvtFeatures(tile: DecodedMvtTile, names?: readonly string[], filter?: MvtFilter): MvtFeatureGroups {
  const groups: MvtFeatureGroups = { points: [], lines: [], polygons: [] };
  for (const name of names ?? tile.keys()) {
    for (const { getFeature, properties } of tile.get(name)?.() ?? []) {
      if (filter && !filter(properties, name)) continue;
      const feature = getFeature();
      switch (feature.geometry.type) {
        case 'Point':
        case 'MultiPoint':
          groups.points.push(feature);
          break;
        case 'LineString':
        case 'MultiLineString':
          groups.lines.push(feature);
          break;
        case 'Polygon':
        case 'MultiPolygon':
          groups.polygons.push(feature);
          break;
      }
    }
  }
  return groups;
}
