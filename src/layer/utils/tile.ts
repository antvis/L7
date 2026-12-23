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

/** Tile corner longitudes/latitudes: [top-left, top-right, bottom-right, bottom-left] (same convention as buildImageQuad). */
export function tileCorners(z: number, x: number, y: number): [Point, Point, Point, Point] {
  const n = 2 ** z;
  const west = (x / n) * 360 - 180;
  const east = ((x + 1) / n) * 360 - 180;
  const north = tileLat(y, z);
  const south = tileLat(y + 1, z);
  return [
    [west, north],
    [east, north],
    [east, south],
    [west, south],
  ];
}

/** Samples the sphere texture by Mercator row so UVs within the tile match the source image. */
export function buildTileQuad(
  { z, x, y }: Tile, globe: boolean, sourceZoom = z,
): ReturnType<typeof buildImageQuad> {
  const corners = tileCorners(z, x, y);
  const divisions = 2 ** Math.max(0, 6 - z);
  const quad = globe ? buildImageQuad(corners, divisions, (v) => tileLat(y + v, z)) : buildImageQuad(corners);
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
  const n = 2 ** z;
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
    south = Math.min(south, Math.max(-MERCATOR_MAX_LAT, Math.min(MERCATOR_MAX_LAT, lat)));
    north = Math.max(north, Math.max(-MERCATOR_MAX_LAT, Math.min(MERCATOR_MAX_LAT, lat)));
  }
  const y0 = Math.max(0, Math.floor(latToRow(north, n)) - 1);
  const y1 = Math.min(n - 1, Math.floor(latToRow(south, n)) + 1);
  let x0 = Math.floor(((west + 180) / 360) * n) - 1;
  let x1 = Math.floor(((east + 180) / 360) * n) + 1;
  if (Number.isFinite(maxTiles)) {
    if (viewport.wrapLongitude === false) {
      x0 = Math.max(0, x0);
      x1 = Math.min(n - 1, x1);
    }
    if ((x1 - x0 + 1) * (y1 - y0 + 1) > maxTiles) {
      if (z > 0) return visibleTiles(viewport, z - 1, worldCopies, maxTiles, zoomOffset);
      const centerColumn = Math.floor(viewport.centerWorld[0] / 512);
      x0 = Math.max(x0, centerColumn - Math.floor(maxTiles / 2));
      x1 = Math.min(x1, x0 + maxTiles - 1);
    }
  }
  const columns = new Set<number>();
  if (worldCopies) {
    for (let x = x0; x <= x1; x++) columns.add(x);
  } else if (east - west >= 360) {
    for (let x = 0; x < n; x++) columns.add(x);
  } else {
    for (let x = x0; x <= x1; x++) columns.add(wrapColumn(x, n));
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

export function visibleRasterTiles(viewport: RenderViewport, maxZoom: number): Tile[] {
  if (!(viewport instanceof GlobeViewport)) return visibleTiles(viewport, maxZoom, true, 256);
  // Globe camera zoom is based on the viewport size, matching screen pixels to tile pixels via the equatorial circumference.
  const worldPixels = 2 * Math.PI * viewport.radius;
  const z = Math.max(0, Math.min(Math.floor(maxZoom), Math.round(Math.log2(worldPixels / XYZ_TILE_SIZE))));
  const tiles = visibleGlobeTiles(viewport, z);
  if (!viewport.mercator?.wrapLongitude) return tiles;
  const n = 2 ** z;
  const center = viewport.mercator.centerWorld[0] * n / 512;
  return tiles.map((tile) => ({ ...tile, x: tile.x - Math.round((tile.x + 0.5 - center) / n) * n }));
}

function visibleGlobeTiles(viewport: GlobeViewport, targetZoom: number): Tile[] {
  const tiles: Tile[] = [];
  const visit = (z: number, x: number, y: number): void => {
    const [northwest, , southeast] = tileCorners(z, x, y);
    const [west, north] = northwest;
    const [east, south] = southeast;
    const latitude = (north + south) / 2;
    const center: Point = [(west + east) / 2, latitude];
    // Bounds the angular distance first along the center parallel, then along meridians, covering the whole tile including its curved edges.
    const angle = (north - south + (east - west) * Math.cos(latitude * Math.PI / 180)) * Math.PI / 360;
    const chord = 2 * Math.sin(Math.min(Math.PI, angle) / 2) + 1e-12;
    if (viewport.projectDepth(center) > 1 + chord) return;
    const [px, py] = viewport.projectGlobe(center);
    const radius = chord * viewport.radius;
    if (px + radius < 0 || px - radius > viewport.width || py + radius < 0 || py - radius > viewport.height) return;
    if (z === targetZoom) {
      tiles.push({ z, x, y });
      return;
    }
    for (let dy = 0; dy < 2; dy++) {
      for (let dx = 0; dx < 2; dx++) visit(z + 1, x * 2 + dx, y * 2 + dy);
    }
  };
  visit(0, 0, 0);
  return tiles;
}

/** Top latitude of a tile row (standard Web Mercator formula). */
export function tileLat(y: number, z: number): number {
  return (Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / 2 ** z))) * 180) / Math.PI;
}

/** Latitude → tile row coordinate (continuous). */
function latToRow(lat: number, n: number): number {
  const latR = (lat * Math.PI) / 180;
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
export function sourceTile(tile: Tile): Tile {
  return { ...tile, x: wrapColumn(tile.x, 2 ** tile.z) };
}

function wrapColumn(x: number, n: number): number {
  return ((x % n) + n) % n;
}
