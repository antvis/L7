import { lngLatToWorld, MAX_LATITUDE } from '@math.gl/geospatial/web-mercator';
import type { RenderViewport } from '../../engine';
import { globePosition } from '../../utils/viewport';

export function pointCloudMatrix(
  [longitude, latitude, altitude]: [number, number, number],
  viewport: RenderViewport,
): number[] {
  const units = viewport.unitsPerMeter;
  const projection = viewport.viewProjectionMatrix;
  let origin: number[];
  let east: number[];
  let north: number[];
  let up: number[];
  if (viewport.projection === 'globe') {
    up = globePosition([longitude, latitude]);
    const angle = longitude * Math.PI / 180;
    east = [-Math.sin(angle), Math.cos(angle), 0];
    north = [-up[2] * east[1], up[2] * east[0], up[0] * east[1] - up[1] * east[0]];
    origin = up.map((value) => value * (1 + altitude * units));
  } else {
    east = [1, 0, 0];
    north = [0, 1, 0];
    up = [0, 0, 1];
    if (viewport.projection === 'cartesian') {
      origin = [longitude, latitude, altitude * units];
    } else {
      const [x, y] = lngLatToWorld([longitude, Math.max(-MAX_LATITUDE, Math.min(MAX_LATITUDE, latitude))]);
      const wrap = viewport.wrapLongitude === false ? 0 : Math.round((x - viewport.centerWorld[0]) / 512) * 512;
      origin = [x - wrap, y, altitude * units];
    }
  }
  const result: number[] = [];
  for (const axis of [east, north, up]) {
    for (let row = 0; row < 4; row++) {
      result.push(units * (projection[row] * axis[0] + projection[row + 4] * axis[1] + projection[row + 8] * axis[2]));
    }
  }
  for (let row = 0; row < 4; row++) {
    result.push(projection[row] * origin[0] + projection[row + 4] * origin[1] + projection[row + 8] * origin[2] + projection[row + 12]);
  }
  return result;
}
