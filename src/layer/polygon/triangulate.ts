import earcut from 'earcut';
import type { Point } from '../utils';

/** Single polygon (with holes) → triangle vertex sequence [ring point, ring point, ring point] × N. */
export function triangulate(rings: Point[][], project?: (point: Point) => Point): Point[][] {
  const flat: number[] = [];
  const points: Point[] = [];
  const holeIndices: number[] = [];
  for (const ring of rings) {
    if (ring.length < 3) continue;
    if (flat.length > 0) holeIndices.push(flat.length / 2);
    for (const point of ring) {
      const [x, y] = project ? project(point) : point;
      flat.push(x, y);
      points.push(point);
    }
  }
  if (flat.length === 0) return [];
  const indices = earcut(flat, holeIndices);
  const tris: Point[][] = [];
  for (let i = 0; i < indices.length; i += 3) {
    tris.push([points[indices[i]], points[indices[i + 1]], points[indices[i + 2]]]);
  }
  return tris;
}
