import earcut from 'earcut';
import type { Point } from '../utils';

/** 按 Earcut 的顺序逐个写出三角形，不分配中间三角形数组。 */
export function forEachTriangle(
  rings: Point[][],
  write: (a: Point, b: Point, c: Point) => void,
  project?: (point: Point) => Point,
): void {
  const flat: number[] = [];
  const singleRing = rings.length === 1;
  const points: Point[] = singleRing ? rings[0] : [];
  const holeIndices: number[] = [];
  for (const ring of rings) {
    if (ring.length < 3) continue;
    if (flat.length > 0) holeIndices.push(flat.length / 2);
    for (const point of ring) {
      const [x, y] = project ? project(point) : point;
      flat.push(x, y);
      if (!singleRing) points.push(point);
    }
  }
  if (flat.length === 0) return;
  const indices = earcut(flat, holeIndices);
  for (let i = 0; i < indices.length; i += 3) {
    write(points[indices[i]], points[indices[i + 1]], points[indices[i + 2]]);
  }
}
