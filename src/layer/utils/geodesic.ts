import { GeodesicPath } from '@math.gl/geospatial/geodesics';
import type { Point } from './geometry';
import type { LinePosition } from './line-stroke';

const STEP_METERS = 222_000;

/** WGS84 最短测地线插值，步数约为每 2° 一段并限制在 4-64。 */
export function densifyArc(a: Point, b: Point, minSteps = 4): Point[] {
  const path = new GeodesicPath(a, b);
  if (path.length < 7 && minSteps === 4) return [a, b];
  const steps = Math.min(64, Math.max(4, Math.round(path.length / STEP_METERS)));
  const count = minSteps === 4 ? steps : Math.max(minSteps, steps + steps % 2);
  return Array.from({ length: count + 1 }, (_, index) => {
    const point = path.sample(index / count);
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

/** Treat each pair of consecutive waypoints as a separate arch. */
export function elevateArcPath(path: Point[], height: number): LinePosition[] {
  const positions: LinePosition[] = [];
  for (let index = 1; index < path.length; index++) {
    const segment = densifyArc(path[index - 1], path[index], 16);
    const steps = segment.length - 1;
    for (let step = 0; step < steps; step++) {
      const progress = step / steps;
      const [longitude, latitude] = segment[step];
      positions.push([longitude, latitude, 4 * height * progress * (1 - progress)]);
    }
  }
  if (path.length) positions.push(path[path.length - 1]);
  return positions;
}

/** 经纬度线性插值，写入每段的起点与中间点，末点由调用方补齐。 */
export function sampleGlobeSegment(a: Point, b: Point, write: (point: Point, t: number) => void): void {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) / 2));
  write(a, 0);
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    write([a[0] + dx * t, a[1] + dy * t], t);
  }
}
