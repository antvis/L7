import { Matrix4 } from '@math.gl/core/matrix';
import type { CameraState, RenderViewport } from './camera';
import { globePosition, projectToPixels, unprojectFromPixels, invertProjection } from '../utils/viewport';
import type { WebMercatorViewport } from './web-mercator';

export const GLOBE_RADIUS_FACTOR = 0.45;

/** Orthographic globe viewport. The far clip plane cuts away the globe's far side. */
export class GlobeViewport implements RenderViewport {
  readonly projection = 'globe';
  readonly zoom: number;
  readonly unitsPerMeter = 1 / 6371008.8;
  readonly centerWorld: number[];
  readonly viewProjectionMatrix: Matrix4;
  readonly radius: number;
  private readonly inverse: Matrix4;
  private readonly normal: [number, number, number];
  private readonly viewRotation: Matrix4;

  constructor(
    camera: CameraState,
    readonly width: number,
    readonly height: number,
    readonly dpr = 1,
    readonly mercator?: WebMercatorViewport,
    readonly mercatorWeight = 0,
    readonly isFlying = false,
  ) {
    this.zoom = camera.zoom;
    this.radius = Math.min(width, height) * GLOBE_RADIUS_FACTOR * 2 ** camera.zoom;
    const lon = camera.longitude * Math.PI / 180;
    const lat = camera.latitude * Math.PI / 180;
    const x = Math.cos(lon);
    const y = Math.sin(lon);
    const horizontal = Math.cos(lat);
    const vertical = Math.sin(lat);
    const view = new Matrix4()
      .rotateX(-camera.pitch * Math.PI / 180)
      .rotateZ(camera.bearing * Math.PI / 180)
      .multiplyRight([
        -y, -x * vertical, x * horizontal, 0,
        x, -y * vertical, y * horizontal, 0,
        0, horizontal, vertical, 0,
        0, 0, -1, 1,
      ]);
    this.normal = [view[2], view[6], view[10]];
    view[14] = 0;
    this.viewRotation = view.clone();
    const [offsetX, offsetY] = camera.globeOffset ?? [0, 0];
    const offsetScale = dpr * (1 - mercatorWeight);
    this.viewProjectionMatrix = new Matrix4()
      .translate([2 * offsetX * offsetScale / width, -2 * offsetY * offsetScale / height, 1])
      .scale([2 * this.radius / width, 2 * this.radius / height, -1])
      .multiplyRight(view);
    this.inverse = this.viewProjectionMatrix.clone().invert();
    this.centerWorld = globePosition([camera.longitude, camera.latitude]);
  }

  /** Transforms world-unit direction vectors into view space (rotation only, for screen-space effects such as lighting). */
  worldDirectionToView(direction: readonly [number, number, number]): [number, number, number] {
    const m = this.viewRotation;
    const [x, y, z] = direction;
    return [
      m[0] * x + m[4] * y + m[8] * z,
      m[1] * x + m[5] * y + m[9] * z,
      m[2] * x + m[6] * y + m[10] * z,
    ];
  }

  get centerPixel(): [number, number] {
    return projectToPixels(this.viewProjectionMatrix, [0, 0, 0], this.width, this.height);
  }

  project(lngLat: [number, number], elevation = 0): [number, number] {
    const [x, y] = this.projectGlobe(lngLat, elevation);
    if (!this.mercator) return [x, y];
    const [mx, my] = this.mercator.project(lngLat, elevation);
    return [x + (mx - x) * this.mercatorWeight, y + (my - y) * this.mercatorWeight];
  }

  projectGlobe(lngLat: [number, number], elevation = 0): [number, number] {
    const [x, y, z] = globePosition(lngLat);
    const radius = 1 + elevation * this.unitsPerMeter;
    return projectToPixels(this.viewProjectionMatrix, [x * radius, y * radius, z * radius], this.width, this.height);
  }

  projectDepth(lngLat: [number, number], elevation = 0): number {
    const [x, y, z] = globePosition(lngLat);
    return 1 - (1 + elevation * this.unitsPerMeter) * (x * this.normal[0] + y * this.normal[1] + z * this.normal[2]);
  }

  unproject(pixel: [number, number]): [number, number] {
    const globe = this.unprojectGlobe(pixel);
    if (!this.mercator) return globe;
    const seed = this.mercatorWeight >= 0.5 || !globe.every(Number.isFinite)
      ? this.mercator.unproject(pixel) : globe;
    if (!seed.every(Number.isFinite)) return [NaN, NaN];
    const result = invertProjection(pixel, seed, (coordinates) => this.project(coordinates), this.zoom);
    return this.projectDepth(result) <= 1 ? result : [NaN, NaN];
  }

  private unprojectGlobe(pixel: [number, number]): [number, number] {
    const [x, y, z] = unprojectFromPixels(this.inverse, pixel, 1, this.width, this.height);
    const distanceSquared = 1 - (x * x + y * y + z * z);
    if (distanceSquared < -1e-12) return [NaN, NaN];
    const distance = Math.sqrt(Math.max(0, distanceSquared));
    const lon = Math.atan2(y + distance * this.normal[1], x + distance * this.normal[0]);
    const lat = Math.asin(Math.max(-1, Math.min(1, z + distance * this.normal[2])));
    return [lon * 180 / Math.PI, lat * 180 / Math.PI];
  }
}
