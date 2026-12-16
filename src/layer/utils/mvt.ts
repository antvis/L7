import { VectorTile } from '@mapbox/vector-tile';
import { PbfReader } from 'pbf';
import type { Feature } from '../../source';
import type { Tile } from './tile';

export interface MvtFeatureGroups {
  points: Feature[];
  lines: Feature[];
  polygons: Feature[];
}

interface GeoJsonGeometry {
  type: string;
  coordinates: unknown;
}

/** MVT PBF → 按几何类型分组的 GeoJSON，便于复用现有 Layer。 */
export function decodeMvtTile(
  bytes: Uint8Array,
  tileId: Tile,
  sourceLayers?: readonly string[],
  promoteId?: string | Record<string, string>,
  filter?: (properties: Readonly<Record<string, unknown>>, sourceLayer: string) => boolean,
): MvtFeatureGroups {
  const tile = new VectorTile(new PbfReader(bytes));
  const groups: MvtFeatureGroups = { points: [], lines: [], polygons: [] };
  const names = sourceLayers ?? Object.keys(tile.layers);
  for (const name of names) {
    const layer = tile.layers[name];
    if (!layer) continue;
    for (let index = 0; index < layer.length; index++) {
      const rawFeature = layer.feature(index);
      if (filter && !filter(rawFeature.properties, name)) continue;
      const value = rawFeature.toGeoJSON(tileId.x, tileId.y, tileId.z) as {
        id?: string | number;
        geometry: GeoJsonGeometry;
        properties?: Record<string, unknown>;
      };
      const properties = {
        ...(value.properties ?? {}),
        sourceLayer: name,
        ...(value.id === undefined ? {} : { id: value.id }),
      };
      const field = typeof promoteId === 'string' ? promoteId : promoteId?.[name];
      const id = field === undefined ? value.id : value.properties?.[field];
      const feature = {
        ...(typeof id === 'string' || typeof id === 'number' ? { id: JSON.stringify([name, id]) } : {}),
        properties,
      };
      const geometry = value.geometry;
      if (geometry.type === 'Point') {
        groups.points.push({ ...feature, geometry: geometry as Feature['geometry'] });
      } else if (geometry.type === 'MultiPoint') {
        for (const coordinates of geometry.coordinates as [number, number][]) {
          groups.points.push({ ...feature, geometry: { type: 'Point', coordinates } });
        }
      } else if (geometry.type === 'LineString') {
        groups.lines.push({
          geometry: {
            type: 'MultiLineString',
            coordinates: [geometry.coordinates as [number, number][]],
          },
          ...feature,
        });
      } else if (geometry.type === 'MultiLineString') {
        groups.lines.push({ ...feature, geometry: geometry as Feature['geometry'] });
      } else if (geometry.type === 'Polygon') {
        groups.polygons.push({
          geometry: {
            type: 'MultiPolygon',
            coordinates: [geometry.coordinates as [number, number][][]],
          },
          ...feature,
        });
      } else if (geometry.type === 'MultiPolygon') {
        groups.polygons.push({ ...feature, geometry: geometry as Feature['geometry'] });
      }
    }
  }
  return groups;
}
