import { GeodesicPath } from '@math.gl/geospatial/geodesics';
import type { Point } from './geometry';

const STEP_METERS = 222_000;

/** WGS84 最短测地线插值，步数约为每 2° 一段并限制在 4-64。 */
export function densifyArc(a: Point, b: Point): Point[] {
  const path = new GeodesicPath(a, b);
  if (path.length < 7) return [a, b];
  const steps = Math.min(64, Math.max(4, Math.round(path.length / STEP_METERS)));
  return Array.from({ length: steps + 1 }, (_, index) => {
    const point = path.sample(index / steps);
    return [point[0], point[1]];
  });
}

/** 路径逐段测地线加密，端点不重复。 */
export function densifyPath(path: Point[]): Point[] {
  if (path.length < 2) return path;
  const out: Point[] = [];
  for (let index = 0; index < path.length - 1; index++) {
    const segment = densifyArc(path[index], path[index + 1]);
    out.push(...segment.slice(0, -1));
  }
  out.push(path[path.length - 1]);
  return out;
}
