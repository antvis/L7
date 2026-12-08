import type { RenderViewport } from '../../engine';
import type { Point } from '../utils';

/** XYZ 瓦片。 */
export interface Tile {
  z: number;
  x: number;
  y: number;
}

const MERCATOR_MAX_LAT = 85.05112878;

/** 瓦片四角经纬度：[左上, 右上, 右下, 左下]（与 buildImageQuad 约定一致）。 */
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

/** 视口可见瓦片：四角 unproject 外包盒 + 一圈余量（含旋转视口）。 */
export function visibleTiles(viewport: RenderViewport, maxZoom = 22, worldCopies = false): Tile[] {
  if (viewport.projection) return [];
  const z = Math.max(0, Math.min(maxZoom, Math.floor(viewport.zoom)));
  const n = 2 ** z;
  let west = Infinity;
  let east = -Infinity;
  let south = Infinity;
  let north = -Infinity;
  for (const [px, py] of [
    [0, 0],
    [viewport.width, 0],
    [0, viewport.height],
    [viewport.width, viewport.height],
  ]) {
    const [lng, lat] = viewport.unproject([px, py]);
    west = Math.min(west, lng);
    east = Math.max(east, lng);
    south = Math.min(south, Math.max(-MERCATOR_MAX_LAT, Math.min(MERCATOR_MAX_LAT, lat)));
    north = Math.max(north, Math.max(-MERCATOR_MAX_LAT, Math.min(MERCATOR_MAX_LAT, lat)));
  }
  const y0 = Math.max(0, Math.floor(latToRow(north, n)) - 1);
  const y1 = Math.min(n - 1, Math.floor(latToRow(south, n)) + 1);
  const x0 = Math.floor(((west + 180) / 360) * n) - 1;
  const x1 = Math.floor(((east + 180) / 360) * n) + 1;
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

/** 瓦片行顶部纬度（Web Mercator 标准公式）。 */
function tileLat(y: number, z: number): number {
  return (Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / 2 ** z))) * 180) / Math.PI;
}

/** 纬度 → 瓦片行坐标（连续值）。 */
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

/** 世界副本共享标准 XYZ 列对应的图片。 */
export function sourceTile(tile: Tile): Tile {
  return { ...tile, x: wrapColumn(tile.x, 2 ** tile.z) };
}

function wrapColumn(x: number, n: number): number {
  return ((x % n) + n) % n;
}
