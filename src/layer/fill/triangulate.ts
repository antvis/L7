import earcut from 'earcut';
import type { Point } from '../geometry';

/** 单个多边形（含洞）→ 三角形顶点序列 [环点, 环点, 环点] × N。 */
export function triangulate(rings: Point[][]): Point[][] {
  const flat: number[] = [];
  const holeIndices: number[] = [];
  for (const ring of rings) {
    if (ring.length < 3) continue;
    if (flat.length > 0) holeIndices.push(flat.length / 2);
    for (const point of ring) flat.push(point[0], point[1]);
  }
  if (flat.length === 0) return [];
  const indices = earcut(flat, holeIndices);
  const tris: Point[][] = [];
  for (let i = 0; i < indices.length; i += 3) {
    tris.push([
      [flat[indices[i] * 2], flat[indices[i] * 2 + 1]],
      [flat[indices[i + 1] * 2], flat[indices[i + 1] * 2 + 1]],
      [flat[indices[i + 2] * 2], flat[indices[i + 2] * 2 + 1]],
    ] as Point[]);
  }
  return tris;
}
