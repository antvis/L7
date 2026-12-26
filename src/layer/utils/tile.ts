import { GlobeViewport, WebMercatorViewport, type RenderViewport } from '../../engine';
import type { Point } from './geometry';
import { buildImageQuad } from './quad';

/** XYZ tile. */
export interface Tile {
  z: number;
  x: number;
  y: number;
}

const MERCATOR_MAX_LAT = 85.05112878;
const XYZ_TILE_SIZE = 256;
const RASTER_TILE_BUDGET = 256;

function tileColumns(z: number, geodetic: boolean): number {
  return 2 ** (z + (geodetic ? 1 : 0));
}

export function tileCenter({ z, x, y }: Tile, geodetic = false): Point {
  return [((x + 0.5) / tileColumns(z, geodetic)) * 360 - 180, tileLat(y + 0.5, z, geodetic)];
}

/** Tile corner longitudes/latitudes: [top-left, top-right, bottom-right, bottom-left] (same convention as buildImageQuad). */
export function tileCorners(z: number, x: number, y: number, geodetic = false): [Point, Point, Point, Point] {
  const columns = tileColumns(z, geodetic);
  const west = (x / columns) * 360 - 180;
  const east = ((x + 1) / columns) * 360 - 180;
  const north = tileLat(y, z, geodetic);
  const south = tileLat(y + 1, z, geodetic);
  return [
    [west, north],
    [east, north],
    [east, south],
    [west, south],
  ];
}

/** Samples the sphere texture by tile row so UVs within the tile match the source image. */
export function buildTileQuad(
  { z, x, y }: Tile, globe: boolean, sourceZoom = z, geodetic = false,
): ReturnType<typeof buildImageQuad> {
  const corners = tileCorners(z, x, y, geodetic);
  const divisions = 2 ** Math.max(0, 6 - z);
  const quad = globe ? buildImageQuad(corners, divisions, (v) => tileLat(y + v, z, geodetic)) : buildImageQuad(corners);
  if (sourceZoom < z) {
    const scale = 2 ** (z - sourceZoom);
    const column = wrapColumn(x, scale);
    const row = y % scale;
    for (let index = 0; index < quad.uvs.length; index += 2) {
      quad.uvs[index] = (column + quad.uvs[index]) / scale;
      quad.uvs[index + 1] = (row + quad.uvs[index + 1]) / scale;
    }
  }
  return quad;
}

export function ancestorTile(tile: Tile, z: number): Tile {
  const scale = 2 ** (tile.z - z);
  return { z, x: Math.floor(tile.x / scale), y: Math.floor(tile.y / scale) };
}

/** Planar view selects tiles by the viewport bounding box; the globe clips by horizon and screen extent. */
export function visibleTiles(viewport: RenderViewport, maxZoom = 22, worldCopies = false, maxTiles = Infinity, zoomOffset = 0): Tile[] {
  const z = Math.max(0, Math.min(maxZoom, Math.floor(viewport.zoom) + zoomOffset));
  if (viewport instanceof GlobeViewport) return visibleGlobeTiles(viewport, z);
  if (viewport.projection) return [];
  return visiblePlanarTiles(viewport, z, worldCopies, maxTiles);
}

function visiblePlanarTiles(viewport: RenderViewport, z: number, worldCopies: boolean, maxTiles: number, geodetic = false): Tile[] {
  const rowCount = 2 ** z;
  const columnCount = tileColumns(z, geodetic);
  let west = Infinity;
  let east = -Infinity;
  let south = Infinity;
  let north = -Infinity;
  const corners = viewport instanceof WebMercatorViewport
    ? viewport.groundCorners()
    : viewportCorners(viewport);
  for (const [lng, lat] of corners) {
    west = Math.min(west, lng);
    east = Math.max(east, lng);
    south = Math.min(south, lat);
    north = Math.max(north, lat);
  }
  if (geodetic && (east <= -180 || west >= 180 || north <= -90 || south >= 90)) return [];
  const y0 = Math.max(0, Math.floor(latToRow(north, rowCount, geodetic)) - 1);
  const y1 = Math.min(rowCount - 1, Math.floor(latToRow(south, rowCount, geodetic)) + 1);
  let x0 = Math.floor(((west + 180) / 360) * columnCount) - 1;
  let x1 = Math.floor(((east + 180) / 360) * columnCount) + 1;
  if (geodetic || (Number.isFinite(maxTiles) && viewport.wrapLongitude === false)) {
    x0 = Math.max(0, x0);
    x1 = Math.min(columnCount - 1, x1);
  }
  if (Number.isFinite(maxTiles) && (x1 - x0 + 1) * (y1 - y0 + 1) > maxTiles) {
    if (z > 0) return visiblePlanarTiles(viewport, Math.max(0, z - 1), worldCopies, maxTiles, geodetic);
    const centerColumn = Math.floor(viewport.centerWorld[0] / 512);
    x0 = Math.max(x0, centerColumn - Math.floor(maxTiles / 2));
    x1 = Math.min(x1, x0 + maxTiles - 1);
  }
  const columns = new Set<number>();
  if (worldCopies || geodetic) {
    for (let x = x0; x <= x1; x++) columns.add(x);
  } else if (east - west >= 360) {
    for (let x = 0; x < columnCount; x++) columns.add(x);
  } else {
    for (let x = x0; x <= x1; x++) columns.add(wrapColumn(x, columnCount));
  }
  const tiles: Tile[] = [];
  for (const x of columns) {
    for (let y = y0; y <= y1; y++) tiles.push({ z, x, y });
  }
  return tiles;
}

function viewportCorners(viewport: RenderViewport): [number, number][] {
  return [
    viewport.unproject([0, 0]),
    viewport.unproject([viewport.width, 0]),
    viewport.unproject([0, viewport.height]),
    viewport.unproject([viewport.width, viewport.height]),
  ];
}

export function visibleRasterTiles(viewport: RenderViewport, maxZoom: number, geodetic = false): Tile[] {
  if (!(viewport instanceof GlobeViewport)) {
    if (!geodetic) return visibleTiles(viewport, maxZoom, true, RASTER_TILE_BUDGET);
    if (viewport.projection !== 'cartesian') return [];
    const z = Math.max(0, Math.min(Math.floor(maxZoom), Math.floor(viewport.zoom) + 1));
    return visiblePlanarTiles(viewport, z, false, RASTER_TILE_BUDGET, true);
  }
  const worldPixels = 2 * Math.PI * viewport.radius;
  const rootPixels = tileColumns(0, geodetic) * XYZ_TILE_SIZE;
  const z = Math.max(0, Math.min(Math.floor(maxZoom), Math.round(Math.log2(worldPixels / rootPixels))));
  const tiles = visibleGlobeTiles(viewport, z, geodetic, geodetic ? RASTER_TILE_BUDGET : Infinity);
  const mercator = viewport.mercator;
  if (!mercator?.wrapLongitude) return tiles;
  return tiles.map((tile) => {
    const columns = tileColumns(tile.z, geodetic);
    const center = mercator.centerWorld[0] * columns / 512;
    return { ...tile, x: tile.x - Math.round((tile.x + 0.5 - center) / columns) * columns };
  });
}

function visibleGlobeTiles(viewport: GlobeViewport, targetZoom: number, geodetic = false, maxTiles = Infinity): Tile[] {
  const isVisible = ({ z, x, y }: Tile): boolean => {
    const [northwest, , southeast] = tileCorners(z, x, y, geodetic);
    const [west, north] = northwest;
    const [east, south] = southeast;
    const latitude = (north + south) / 2;
    const center: Point = [(west + east) / 2, latitude];
    // Bounds the angular distance first along the center parallel, then along meridians, covering the whole tile including its curved edges.
    const angle = (north - south + (east - west) * Math.cos(latitude * Math.PI / 180)) * Math.PI / 360;
    const chord = 2 * Math.sin(Math.min(Math.PI, angle) / 2) + 1e-12;
    if (viewport.projectDepth(center) > 1 + chord) return false;
    const [px, py] = viewport.projectGlobe(center);
    const radius = chord * viewport.radius;
    return px + radius >= 0 && px - radius <= viewport.width && py + radius >= 0 && py - radius <= viewport.height;
  };

  let tiles = Array.from({ length: tileColumns(0, geodetic) }, (_, x) => ({ z: 0, x, y: 0 })).filter(isVisible);
  for (let z = 1; z <= targetZoom && tiles.length; z++) {
    const children: Tile[] = [];
    for (const { x, y } of tiles) {
      for (let dy = 0; dy < 2; dy++) {
        for (let dx = 0; dx < 2; dx++) {
          const tile = { z, x: x * 2 + dx, y: y * 2 + dy };
          if (!isVisible(tile)) continue;
          // Keep the previous level's complete coverage instead of dropping part of a polar row.
          if (children.length === maxTiles) return tiles;
          children.push(tile);
        }
      }
    }
    tiles = children;
  }
  return tiles;
}

/** Top latitude of a tile row: standard Web Mercator formula, or linear EPSG:4326 latitude when geodetic. */
export function tileLat(y: number, z: number, geodetic = false): number {
  if (geodetic) return 90 - ((y / 2 ** z) * 180);
  return (Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / 2 ** z))) * 180) / Math.PI;
}

/** Latitude → tile row coordinate (continuous). */
function latToRow(lat: number, n: number, geodetic: boolean): number {
  if (geodetic) return ((90 - lat) / 180) * n;
  const latR = (Math.max(-MERCATOR_MAX_LAT, Math.min(MERCATOR_MAX_LAT, lat)) * Math.PI) / 180;
  return ((1 - Math.asinh(Math.tan(latR)) / Math.PI) / 2) * n;
}

export function tileId(tile: Tile): string {
  return `${tile.z}/${tile.x}/${tile.y}`;
}

export function tileFromId(id: string): Tile {
  const [z, x, y] = id.split('/').map(Number);
  return { z, x, y };
}

/** World copies share the image of the corresponding standard XYZ column. */
export function sourceTile(tile: Tile, geodetic = false): Tile {
  return { ...tile, x: wrapColumn(tile.x, tileColumns(tile.z, geodetic)) };
}

function wrapColumn(x: number, n: number): number {
  return ((x % n) + n) % n;
}
