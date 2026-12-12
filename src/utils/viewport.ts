import type { Matrix4 } from '@math.gl/core/matrix';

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

/** Invert the mixed screen projection using the nearest endpoint as a seed. */
export function invertProjection(
  [x, y]: [number, number],
  seed: [number, number],
  project: (coordinates: [number, number]) => [number, number],
  zoom: number,
): [number, number] {
  let [lon, lat] = seed;
  const step = Math.max(1e-8, 0.01 / 2 ** zoom);
  for (let iteration = 0; iteration < 8; iteration++) {
    const [px, py] = project([lon, lat]);
    const dx = x - px;
    const dy = y - py;
    if (Math.hypot(dx, dy) < 0.01) return [lon, lat];
    const [ex, ey] = project([lon + step, lat]);
    const [nx, ny] = project([lon, lat + step]);
    const determinant = (ex - px) * (ny - py) - (nx - px) * (ey - py);
    if (!Number.isFinite(determinant) || Math.abs(determinant) < 1e-12) break;
    lon += step * ((ny - py) * dx - (nx - px) * dy) / determinant;
    lat += step * ((ex - px) * dy - (ey - py) * dx) / determinant;
  }
  return [NaN, NaN];
}
