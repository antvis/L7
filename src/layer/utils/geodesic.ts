import { GeodesicPath } from '@math.gl/geospatial/geodesics';
import type { Point } from './geometry';
import type { LinePosition } from '../../source/geojson';
import { globePosition } from '../../utils/viewport';

const STEP_METERS = 222_000;
const DECK_EARTH_RADIUS = 6_370_972;
const DECK_ARC_VERTICES = 50;
const RADIANS_PER_DEGREE = Math.PI / 180;

/** WGS84 shortest-geodesic interpolation; roughly one segment per 2°, clamped to 4-64. */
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

/** Densifies a path segment by segment along geodesics; endpoints are not duplicated. */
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
export function elevateArcPath(path: LinePosition[], height: number): LinePosition[] {
  const positions: LinePosition[] = [];
  for (let index = 1; index < path.length; index++) {
    const [x0, y0, z0 = 0] = path[index - 1];
    const [x1, y1, z1 = 0] = path[index];
    const segment = densifyArc([x0, y0], [x1, y1], 16);
    const steps = segment.length - 1;
    for (let step = 0; step < steps; step++) {
      const progress = step / steps;
      const [longitude, latitude] = segment[step];
      const elevation = z0 + (z1 - z0) * progress + 4 * height * progress * (1 - progress);
      positions.push([longitude, latitude, elevation]);
    }
  }
  if (path.length) positions.push(path[path.length - 1]);
  return positions;
}

/**
 * deck.gl v9.4 ArcLayer's great-circle mode and relative elevation profile.
 * https://github.com/visgl/deck.gl/blob/v9.4.0/modules/layers/src/arc-layer/arc-layer-vertex.glsl.ts
 */
export function scaleArcPath(path: LinePosition[], scale: number): LinePosition[] {
  const positions: LinePosition[] = [];
  for (let index = 1; index < path.length; index++) {
    const [x0, y0, z0 = 0] = path[index - 1];
    const [x1, y1, z1 = 0] = path[index];
    const haversine = Math.sin((y1 - y0) * RADIANS_PER_DEGREE / 2) ** 2
      + Math.cos(y0 * RADIANS_PER_DEGREE) * Math.cos(y1 * RADIANS_PER_DEGREE)
      * Math.sin((x1 - x0) * RADIANS_PER_DEGREE / 2) ** 2;
    const angle = 2 * Math.asin(Math.sqrt(Math.min(1, haversine)));
    const a = globePosition([x0, y0]);
    const b = globePosition([x1, y1]);
    const height = DECK_EARTH_RADIUS * angle * Math.max(0, scale);
    const delta = z1 - z0;
    positions.push(path[index - 1]);
    for (let step = 1; step < DECK_ARC_VERTICES - 1; step++) {
      const fraction = step / (DECK_ARC_VERTICES - 1);
      const t = fraction * fraction * (3 - 2 * fraction);
      let longitude = x0 + (x1 - x0) * t;
      let latitude = y0 + (y1 - y0) * t;
      if (angle > 0 && Math.abs(Math.PI - angle) >= 0.001) {
        const weightA = Math.sin((1 - t) * angle);
        const weightB = Math.sin(t * angle);
        const x = a[0] * weightA + b[0] * weightB;
        const y = a[1] * weightA + b[1] * weightB;
        const z = a[2] * weightA + b[2] * weightB;
        longitude = Math.atan2(y, x) / RADIANS_PER_DEGREE;
        latitude = Math.atan2(z, Math.hypot(x, y)) / RADIANS_PER_DEGREE;
      }
      const ratio = delta < 0 ? 1 - t : t;
      const elevation = height === 0 ? z0 + delta * t
        : Math.min(z0, z1) + Math.sqrt(ratio * (height ** 2 * (1 - ratio) + delta ** 2));
      positions.push([longitude, latitude, elevation]);
    }
  }
  if (path.length) positions.push(path[path.length - 1]);
  return positions;
}

/** Linear longitude/latitude interpolation; writes the start and middle points of each segment, the caller appends the last point. */
export function sampleGlobeSegment(a: Point, b: Point, write: (point: Point, t: number) => void): void {
  const dx = globeLongitudeDelta(b[0] - a[0]);
  const dy = b[1] - a[1];
  const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) / 2));
  write(a, 0);
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    write([a[0] + dx * t, a[1] + dy * t], t);
  }
}

/** Longitude continues along the shorter direction; edges explicitly crossing the full circle are preserved. */
export function globeLongitudeDelta(delta: number): number {
  return Math.abs(delta) > 180 && Math.abs(delta) < 360
    ? delta - 360 * Math.sign(delta)
    : delta;
}
