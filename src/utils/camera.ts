import { WebMercatorViewport as MathViewport, lngLatToWorld, worldToLngLat } from '@math.gl/geospatial/web-mercator';
import { GLOBE_RADIUS_FACTOR, GlobeViewport } from '../engine/globe-viewport';
import type { CameraState, GeographicProjection, RenderViewport, Viewport } from '../engine/camera';

/** Correct camera center so the coordinate at `from` moves to `to`. */
export function centerForAnchor(
  current: RenderViewport,
  next: RenderViewport,
  from: [number, number],
  to: [number, number],
  { longitude, latitude }: CameraState,
): Partial<CameraState> {
  const anchor = current.unproject(from);
  const destination = next.unproject(to);
  if (![...anchor, ...destination].every(Number.isFinite)) return {};
  if (!current.projection) {
    const [x, y] = lngLatToWorld(anchor);
    const [nextX, nextY] = lngLatToWorld(destination);
    // Above the horizon, unproject intersects the ground behind the camera.
    if (!isGroundAnchor(current, x, y) || !isGroundAnchor(next, nextX, nextY)) return {};
    const [centerX, centerY] = lngLatToWorld([longitude, latitude]);
    [longitude, latitude] = worldToLngLat([centerX + x - nextX, centerY + y - nextY]);
    return { longitude, latitude };
  }
  let dx = anchor[0] - destination[0];
  if (current.projection === 'globe') dx -= 360 * Math.round(dx / 360);
  return { longitude: longitude + dx, latitude: latitude + anchor[1] - destination[1] };
}

function isGroundAnchor(viewport: RenderViewport, x: number, y: number): boolean {
  const matrix = viewport.viewProjectionMatrix;
  return y >= 0 && y <= 512 && matrix[3] * x + matrix[7] * y + matrix[15] > 0;
}

export function cameraForBounds(
  [[west, south], [east, north]]: [[number, number], [number, number]],
  viewport: Viewport,
  [top, right, bottom, left]: [number, number, number, number],
): CameraState {
  const width = viewport.width / viewport.dpr;
  const height = viewport.height / viewport.dpr;
  if (viewport.projection !== 'cartesian' && east < west) east += 360;

  if (!viewport.projection) {
    const result = new MathViewport({ width, height })
      .fitBounds([[west, south], [east, north]], { padding: { top, right, bottom, left } });
    return { longitude: result.longitude, latitude: result.latitude, zoom: result.zoom, bearing: 0, pitch: 0 };
  }

  const camera = { longitude: (west + east) / 2, latitude: (south + north) / 2, zoom: 0, bearing: 0, pitch: 0 };
  let availableWidth = width - left - right;
  let availableHeight = height - top - bottom;
  let spanX = east - west;
  let spanY = north - south;
  if (viewport.projection === 'globe') {
    const [x, y] = viewport instanceof GlobeViewport
      ? viewport.centerPixel.map((pixel) => pixel / viewport.dpr)
      : [width / 2, height / 2];
    availableWidth = 2 * Math.min(x - left, width - right - x);
    availableHeight = 2 * Math.min(y - top, height - bottom - y);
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
    Math.max(1, availableWidth) / spanX,
    Math.max(1, availableHeight) / spanY,
  )));
  if (viewport.projection === 'cartesian') {
    const scale = 2 ** camera.zoom;
    camera.longitude -= (left - right) / (2 * scale);
    camera.latitude += (top - bottom) / (2 * scale);
  }
  return camera;
}

function shortestAngle(from: number, to: number): number {
  const delta = to - from;
  return delta - 360 * Math.round(delta / 360);
}

export function flightCamera(
  start: CameraState,
  target: CameraState,
  from: GeographicProjection,
  to: GeographicProjection,
  progress: number,
  width: number,
  height: number,
  dpr: number,
  wrapLongitude = true,
): { camera: CameraState; mercatorZoom: number; mercatorWeight: number } {
  const ease = (t: number) => t * t * (3 - 2 * t);
  const time = ease(progress);
  const mix = (a: number, b: number) => a + (b - a) * time;
  // Match local screen scale along the center latitude, where the projections meet.
  const scale = (latitude: number) => Math.log2(2 * Math.PI * Math.min(width, height) * GLOBE_RADIUS_FACTOR
    * Math.max(0.087, Math.cos(latitude * Math.PI / 180)) / (512 * dpr));
  const latitude = mix(start.latitude, target.latitude);
  const [startX, startY] = start.globeOffset ?? [0, 0];
  const [targetX, targetY] = target.globeOffset ?? [0, 0];
  const mercatorZoom = mix(
    start.zoom + (from === 'globe' ? scale(start.latitude) : 0),
    target.zoom + (to === 'globe' ? scale(target.latitude) : 0),
  );
  const phase = to === 'mercator' ? (progress - 0.5) * 2 : (0.5 - progress) * 2;
  const mercatorWeight = from === to ? Number(to === 'mercator') : ease(Math.max(0, Math.min(1, phase)));
  return {
    camera: {
      longitude: wrapLongitude
        ? start.longitude + shortestAngle(start.longitude, target.longitude) * time
        : mix(start.longitude, target.longitude),
      latitude,
      zoom: from === to ? mix(start.zoom, target.zoom) : mercatorZoom - scale(latitude),
      bearing: start.bearing + shortestAngle(start.bearing, target.bearing) * time,
      pitch: mix(start.pitch, target.pitch),
      ...((start.globeOffset || target.globeOffset) && {
        globeOffset: [mix(startX, targetX), mix(startY, targetY)],
      }),
    },
    mercatorZoom,
    mercatorWeight,
  };
}
