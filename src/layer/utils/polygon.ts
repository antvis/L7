import type { Viewport } from '../../engine';
import { triangulate } from '../polygon/triangulate';
import type { Point } from './geometry';

export interface PolygonMesh {
  positions: Float32Array;
  featureIndexes: Uint32Array;
  shades: Float32Array;
}

function samePoint(a: Point, b: Point): boolean {
  return a[0] === b[0] && a[1] === b[1];
}

/** Polygon / MultiPolygon → 可选挤出的顶面与侧墙三角形。 */
export function buildPolygonMesh(
  polygons: Point[][][][],
  elevations: ArrayLike<number>,
  extruded: boolean,
): PolygonMesh {
  const positions: number[] = [];
  const featureIndexes: number[] = [];
  const shades: number[] = [];

  const write = (point: Point, elevation: number, featureIndex: number, shade: number): void => {
    positions.push(point[0], point[1], elevation);
    featureIndexes.push(featureIndex);
    shades.push(shade);
  };

  for (let featureIndex = 0; featureIndex < polygons.length; featureIndex++) {
    const elevation = extruded ? Math.max(0, elevations[featureIndex] ?? 0) : 0;
    for (const rings of polygons[featureIndex]) {
      for (const triangle of triangulate(rings)) {
        for (const point of triangle) write(point, elevation, featureIndex, 1);
      }
      if (!extruded || elevation === 0) continue;
      for (const ring of rings) {
        if (ring.length < 2) continue;
        const edgeCount = samePoint(ring[0], ring[ring.length - 1]) ? ring.length - 1 : ring.length;
        for (let index = 0; index < edgeCount; index++) {
          const a = ring[index];
          const b = ring[(index + 1) % edgeCount];
          const dx = b[0] - a[0];
          const dy = b[1] - a[1];
          const length = Math.hypot(dx, dy) || 1;
          const light = Math.max(0.48, Math.min(0.86, 0.66 + (dy * -0.4 - dx * 0.6) / length * 0.18));
          write(a, 0, featureIndex, light);
          write(b, 0, featureIndex, light);
          write(b, elevation, featureIndex, light);
          write(a, 0, featureIndex, light);
          write(b, elevation, featureIndex, light);
          write(a, elevation, featureIndex, light);
        }
      }
    }
  }

  return {
    positions: Float32Array.from(positions),
    featureIndexes: Uint32Array.from(featureIndexes),
    shades: Float32Array.from(shades),
  };
}

export function containsProjectedRing(ring: Point[], pixel: Point, viewport: Viewport): boolean {
  if (ring.length < 3) return false;
  let inside = false;
  let [ax, ay] = viewport.project(ring[ring.length - 1]);
  for (const point of ring) {
    const [bx, by] = viewport.project(point);
    if ((ay > pixel[1]) !== (by > pixel[1]) &&
        pixel[0] < ax + ((bx - ax) * (pixel[1] - ay)) / (by - ay)) {
      inside = !inside;
    }
    ax = bx;
    ay = by;
  }
  return inside;
}

/** 在屏幕空间对所有环应用偶奇规则，内环自然成为洞。 */
export function containsProjectedPolygon(rings: Point[][], pixel: Point, viewport: Viewport): boolean {
  let inside = false;
  for (const ring of rings) {
    if (containsProjectedRing(ring, pixel, viewport)) inside = !inside;
  }
  return inside;
}
