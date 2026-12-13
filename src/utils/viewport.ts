import type { Matrix4 } from '@math.gl/core/matrix';
import type { Viewport } from '../engine/camera';

export function isCartesianProjection(projection: Viewport['projection']): boolean {
  return projection === 'cartesian' || projection === 'simple';
}

export function globePosition([longitude, latitude]: [number, number]): [number, number, number] {
  const lon = longitude * Math.PI / 180;
  const lat = latitude * Math.PI / 180;
  return [Math.cos(lat) * Math.cos(lon), Math.cos(lat) * Math.sin(lon), Math.sin(lat)];
}

export function projectToPixels(
  matrix: Matrix4,
  position: [number, number, number],
  width: number,
  height: number,
): [number, number] {
  const [x, y] = matrix.transformAsPoint(position);
  return [(x + 1) * width / 2, (1 - y) * height / 2];
}

export function unprojectFromPixels(
  inverse: Matrix4,
  [x, y]: [number, number],
  depth: number,
  width: number,
  height: number,
): number[] {
  return Array.from(inverse.transformAsPoint([2 * x / width - 1, 1 - 2 * y / height, depth]));
}
