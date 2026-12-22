import { lngLatToWorld } from '@math.gl/geospatial/web-mercator';
import { GlobeViewport, type RenderViewport, type Viewport } from '../../engine';
import { globePosition } from '../../utils/viewport';
import type { Point } from './geometry';

type ClipPosition = [number, number, number, number];

function toClip(matrix: number[], x: number, y: number, z: number): ClipPosition {
  return [
    matrix[0] * x + matrix[4] * y + matrix[8] * z + matrix[12],
    matrix[1] * x + matrix[5] * y + matrix[9] * z + matrix[13],
    matrix[2] * x + matrix[6] * y + matrix[10] * z + matrix[14],
    matrix[3] * x + matrix[7] * y + matrix[11] * z + matrix[15],
  ];
}

function mercatorClip(
  viewport: RenderViewport, position: Point, elevation: number, east: number, north: number, wrapAnchor?: number,
): ClipPosition {
  const [x, y] = lngLatToWorld([position[0], Math.max(-85.05112878, Math.min(85.05112878, position[1]))]);
  const anchorX = wrapAnchor === undefined ? x : (wrapAnchor / 360 + 0.5) * 512;
  const wraps = viewport.wrapLongitude === false ? 0 : Math.floor((anchorX - viewport.centerWorld[0]) / 512 + 0.5);
  const scale = viewport.unitsPerMeter;
  return toClip(viewport.viewProjectionMatrix, x - wraps * 512 + east * scale, y + north * scale, elevation * scale);
}

/** Shares the same viewport, local meter offsets and hybrid projection as projectPosition / projectOffset. */
export function meshVertexClip(
  viewport: RenderViewport, position: Point, elevation: number, east = 0, north = 0, wrapAnchor?: number,
): ClipPosition {
  if (!(viewport instanceof GlobeViewport)) {
    if (viewport.projection === 'cartesian') {
      const units = viewport.unitsPerMeter;
      return toClip(viewport.viewProjectionMatrix,
        position[0] + east * units, position[1] + north * units, elevation * units,
      );
    }
    return mercatorClip(viewport, position, elevation, east, north, wrapAnchor);
  }
  const [x, y, z] = globePosition(position);
  const longitude = position[0] * Math.PI / 180;
  const sin = Math.sin(longitude);
  const cos = Math.cos(longitude);
  const scale = viewport.unitsPerMeter;
  const radius = 1 + elevation * scale;
  const globe = toClip(viewport.viewProjectionMatrix,
    x * radius - (sin * east + z * cos * north) * scale,
    y * radius + (cos * east - z * sin * north) * scale,
    z * radius + (x * cos + y * sin) * north * scale,
  );
  const { mercator, mercatorWeight: weight } = viewport;
  if (!mercator || weight === 0) return globe;
  const [mx, my, mz, mw] = mercatorClip(mercator, position, elevation, east, north, wrapAnchor);
  const mwClamped = Math.max(1e-6, mw);
  const w = 1 + (mwClamped - 1) * weight;
  const depth = globe[2] > 1 ? globe[2] : globe[2] + (mz / mwClamped - globe[2]) * weight;
  return [
    (globe[0] + (mx / mwClamped - globe[0]) * weight) * w,
    (globe[1] + (my / mwClamped - globe[1]) * weight) * w,
    depth * w,
    w,
  ];
}

export function meshPickPoint(pixel: Point, viewport: Viewport): Point {
  return [2 * pixel[0] / viewport.width - 1, 1 - 2 * pixel[1] / viewport.height];
}

/** Intersects a pixel with a triangle in homogeneous clip space, applying the same near/far clipping as the GPU. */
export function meshTriangleDepth(vertices: Float64Array, offset: number, [x, y]: Point): number {
  const aw = vertices[offset + 3];
  const bw = vertices[offset + 7];
  const cw = vertices[offset + 11];
  const ax = vertices[offset] - x * aw;
  const ay = vertices[offset + 1] - y * aw;
  const bx = vertices[offset + 4] - x * bw;
  const by = vertices[offset + 5] - y * bw;
  const cx = vertices[offset + 8] - x * cw;
  const cy = vertices[offset + 9] - y * cw;
  const a = bx * cy - by * cx;
  const b = cx * ay - cy * ax;
  const c = ax * by - ay * bx;
  if ((a < 0 || b < 0 || c < 0) && (a > 0 || b > 0 || c > 0)) return Infinity;
  const w = a * aw + b * bw + c * cw;
  if (w * (a + b + c) <= 0) return Infinity;
  const depth = (a * vertices[offset + 2] + b * vertices[offset + 6] + c * vertices[offset + 10]) / w;
  return Math.abs(depth) <= 1 ? depth : Infinity;
}
