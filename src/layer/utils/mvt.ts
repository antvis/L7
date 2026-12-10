import { VectorTile } from '@mapbox/vector-tile';
import { PbfReader } from 'pbf';
import type { Feature } from '../../source';
import type { Tile } from '../raster-tile/tile';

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
): MvtFeatureGroups {
  const tile = new VectorTile(new PbfReader(bytes));
  const groups: MvtFeatureGroups = { points: [], lines: [], polygons: [] };
  const names = sourceLayers ?? Object.keys(tile.layers);
  for (const name of names) {
    const layer = tile.layers[name];
    if (!layer) continue;
    for (let index = 0; index < layer.length; index++) {
      const value = layer.feature(index).toGeoJSON(tileId.x, tileId.y, tileId.z) as {
        id?: string | number;
        geometry: GeoJsonGeometry;
        properties?: Record<string, unknown>;
      };
      const properties = {
        ...(value.properties ?? {}),
        sourceLayer: name,
        ...(value.id === undefined ? {} : { id: value.id }),
      };
      const geometry = value.geometry;
      if (geometry.type === 'Point') {
        groups.points.push({ geometry: geometry as Feature['geometry'], properties });
      } else if (geometry.type === 'MultiPoint') {
        for (const coordinates of geometry.coordinates as [number, number][]) {
          groups.points.push({ geometry: { type: 'Point', coordinates }, properties });
        }
      } else if (geometry.type === 'LineString') {
        groups.lines.push({
          geometry: {
            type: 'MultiLineString',
            coordinates: [geometry.coordinates as [number, number][]],
          },
          properties,
        });
      } else if (geometry.type === 'MultiLineString') {
        groups.lines.push({ geometry: geometry as Feature['geometry'], properties });
      } else if (geometry.type === 'Polygon') {
        groups.polygons.push({
          geometry: {
            type: 'MultiPolygon',
            coordinates: [geometry.coordinates as [number, number][][]],
          },
          properties,
        });
      } else if (geometry.type === 'MultiPolygon') {
        groups.polygons.push({ geometry: geometry as Feature['geometry'], properties });
      }
    }
  }
  return groups;
}
