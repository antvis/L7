import type { Aggregate, PointFeature, PolygonFeature, Position } from '../types';
import { cellRing, gridCell, requirePositive, result, summarize, toGrid } from '../utils';

/**
 * Group points into occupied Web Mercator cells and return their polygons.
 *
 * @example
 * await analyze({
 *   type: 'bin',
 *   source: { data: stations },
 *   shape: 'hexagon',
 *   size: 500, // circumradius in projected meters
 * });
 */
export function bin(
  source: PointFeature[],
  shape: 'square' | 'hexagon',
  size: number,
  aggregates: readonly Aggregate[],
) {
  requirePositive(size, 'size');
  const cells = new Map<string, { cell: Position; points: PointFeature[] }>();

  for (const point of source) {
    const cell = gridCell(toGrid(point.geometry.coordinates), size, shape);
    const key = cell.join(':');
    const entry = cells.get(key);

    if (entry) entry.points.push(point);
    else cells.set(key, { cell, points: [point] });
  }

  const features: PolygonFeature[] = Array.from(cells, ([id, entry]) => ({
    type: 'Feature',
    id,
    geometry: { type: 'Polygon', coordinates: [cellRing(entry.cell, size, shape)] },
    properties: { count: entry.points.length, ...summarize(entry.points, aggregates) },
  }));

  return result(features);
}
