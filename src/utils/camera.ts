import { WebMercatorViewport as MathViewport } from '@math.gl/geospatial/web-mercator';
import { GlobeViewport } from '../engine/globe-viewport';
import type { CameraState, Viewport } from '../engine/camera';

export function cameraForBounds(
  [[west, south], [east, north]]: [[number, number], [number, number]],
  viewport: Viewport,
  padding: number,
): CameraState {
  const width = viewport.width / viewport.dpr;
  const height = viewport.height / viewport.dpr;
  if (viewport.projection !== 'simple' && east < west) east += 360;

  if (!viewport.projection) {
    const result = new MathViewport({ width, height })
      .fitBounds([[west, south], [east, north]], { padding });
    return { longitude: result.longitude, latitude: result.latitude, zoom: result.zoom, bearing: 0, pitch: 0 };
  }

  const camera = { longitude: (west + east) / 2, latitude: (south + north) / 2, zoom: 0, bearing: 0, pitch: 0 };
  let spanX = east - west;
  let spanY = north - south;
  if (viewport.projection === 'globe') {
    const globe = new GlobeViewport(camera, width, height, 1);
    if (east - west > 180 || north - south >= 180) {
      spanX = spanY = 2 * globe.radius;
    } else {
      spanX = spanY = 0;
      for (const lng of [west, camera.longitude, east]) {
        for (const lat of [south, camera.latitude, north]) {
          const [x, y] = globe.project([lng, lat]);
          spanX = Math.max(spanX, 2 * Math.abs(x - width / 2));
          spanY = Math.max(spanY, 2 * Math.abs(y - height / 2));
        }
      }
    }
  }
  camera.zoom = Math.min(24, Math.log2(Math.min(
    Math.max(1, width - padding * 2) / spanX,
    Math.max(1, height - padding * 2) / spanY,
  )));
  return camera;
}
