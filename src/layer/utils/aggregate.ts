import type { Point } from './geometry';
import type { Viewport } from '../../engine';
import { containsProjectedRing, containsRing, subdivideGlobeTriangle } from './polygon';

/** Web Mercator 赤道周长（米） */
export const EARTH_WIDTH = 40075016.686;
const MAX_LATITUDE = 85.05112878;

/** 经纬度 → 墨卡托米（x: 0..EARTH_WIDTH；y 向下，北极为 0）。 */
export function toMercatorMeters(lng: number, lat: number): [number, number] {
  const latitude = Math.max(-MAX_LATITUDE, Math.min(MAX_LATITUDE, lat));
  const x = ((lng + 180) / 360) * EARTH_WIDTH;
  const y =
    (EARTH_WIDTH / (2 * Math.PI)) *
    (Math.PI - Math.asinh(Math.tan((latitude * Math.PI) / 180)));
  return [x, y];
}

/** 墨卡托米 → 经纬度。 */
export function fromMercatorMeters(x: number, y: number): [number, number] {
  const lng = (x / EARTH_WIDTH) * 360 - 180;
  const lat =
    (Math.atan(Math.sinh(Math.PI - (2 * Math.PI * y) / EARTH_WIDTH)) * 180) /
    Math.PI;
  return [lng, lat];
}

/** 单元格聚合统计。 */
export type CellStats = {
  count: number;
  weightSum: number;
};

/** 聚合单元格：经纬度环（凸）+ 统计。 */
export interface AggregatedCell {
  ring: Point[];
  stats: CellStats;
  centerLongitude: number;
}

/**
 * 通用单元格聚合：逐点定位单元格，输出统计与单元格环。
 * cellKey / keyRing 由具体网格（方格 / 六边形）提供。
 */
export function aggregateCells(
  positions: Float32Array,
  weights: Float32Array,
  cellKey: (x: number, y: number) => string,
  keyRing: (key: string) => [number, number][],
): AggregatedCell[] {
  const statsByKey = new Map<string, CellStats>();
  for (let i = 0; i < positions.length; i += 2) {
    const [x, y] = toMercatorMeters(positions[i], positions[i + 1]);
    const key = cellKey(x, y);
    let stats = statsByKey.get(key);
    if (!stats) statsByKey.set(key, (stats = { count: 0, weightSum: 0 }));
    stats.count++;
    stats.weightSum += weights[i / 2];
  }
  const cells: AggregatedCell[] = [];
  for (const [key, stats] of statsByKey) {
    const ring = keyRing(key).map(([x, y]) => fromMercatorMeters(x, y));
    const centerLongitude = ring.reduce((sum, [longitude]) => sum + longitude, 0) / ring.length;
    cells.push({ ring, stats, centerLongitude });
  }
  return cells;
}

/** 凸环扇形剖分 → 独立三角形顶点（经度、纬度、单元格中心经度）和颜色。 */
export function buildCellVertices(
  cells: AggregatedCell[],
  colors: Float32Array,
  globe = false,
): { positions: Float32Array; vertColors: Float32Array } {
  const pos: number[] = [];
  const col: number[] = [];
  for (let f = 0; f < cells.length; f++) {
    const { ring, centerLongitude } = cells[f];
    const c = [colors[f * 4], colors[f * 4 + 1], colors[f * 4 + 2], colors[f * 4 + 3]];
    const write = (v: Point) => {
      pos.push(v[0], v[1], centerLongitude);
      col.push(c[0], c[1], c[2], c[3]);
    };
    for (let i = 1; i < ring.length - 1; i++) {
      if (globe) subdivideGlobeTriangle(ring[0], ring[i], ring[i + 1], write);
      else {
        write(ring[0]);
        write(ring[i]);
        write(ring[i + 1]);
      }
    }
  }
  return {
    positions: Float32Array.from(pos),
    vertColors: Float32Array.from(col),
  };
}

/** 屏幕空间偶奇规则：点在投影后的单元格环内 → 返回单元格索引。 */
export function pickCell(
  cells: AggregatedCell[],
  pixel: [number, number],
  viewport: Viewport,
): number | null {
  if (viewport.projection === 'globe') {
    const [longitude, latitude] = viewport.unproject(pixel);
    if (!Number.isFinite(longitude)) return null;
    for (let f = 0; f < cells.length; f++) {
      const { ring, centerLongitude } = cells[f];
      const x = longitude + 360 * Math.round((centerLongitude - longitude) / 360);
      if (containsRing(ring, [x, latitude])) return f;
    }
    return null;
  }
  for (let f = 0; f < cells.length; f++) {
    const { ring, centerLongitude } = cells[f];
    if (containsProjectedRing(ring, pixel, viewport, centerLongitude)) return f;
  }
  return null;
}
