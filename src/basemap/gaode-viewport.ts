import { Matrix4 } from '@math.gl/core/matrix';
import type { CameraState } from '../engine';
import { WebMercatorViewport } from '../engine';

const TILE_SIZE = 512;
const TWO_PI = Math.PI * 2;

export interface GaodePixel {
  x?: number;
  y?: number;
  getX?(): number;
  getY?(): number;
}

export interface GaodeLngLat {
  lng?: number;
  lat?: number;
  getLng?(): number;
  getLat?(): number;
}

export interface GaodeCameraParams {
  near: number;
  far: number;
  fov: number;
  position: [number, number, number];
  lookAt: [number, number, number];
  up: [number, number, number];
}

export interface GaodeCustomCoords {
  lngLatsToCoords(values: Array<[number, number] | [number, number, number]>): number[][];
  setCenter(center: number[]): void;
  getCameraParams(): GaodeCameraParams;
}

export interface GaodeProjectionInstance {
  customCoords?: GaodeCustomCoords;
  lngLatToContainer?(lngLat: [number, number]): GaodePixel;
  containerToLngLat?(pixel: [number, number]): GaodeLngLat;
}

/** Viewport using AMap customCoords camera parameters, avoiding drift from reusing MapLibre matrices under pitch. */
export class GaodeViewport extends WebMercatorViewport {
  private readonly map: GaodeProjectionInstance;
  private readonly customViewProjection: number[] | null;

  constructor(
    map: GaodeProjectionInstance,
    camera: CameraState,
    width: number,
    height: number,
    dpr: number,
  ) {
    super(camera, width, height, dpr);
    this.map = map;
    this.customViewProjection = camera.pitch > 0 ? this.buildViewProjection(camera) : null;
  }

  override get viewProjectionMatrix(): number[] {
    return this.customViewProjection ?? super.viewProjectionMatrix;
  }

  override project(lngLat: [number, number]): [number, number] {
    const pixel = this.map.lngLatToContainer?.(lngLat);
    if (!pixel) return super.project(lngLat);
    const x = pixel.getX?.() ?? pixel.x;
    const y = pixel.getY?.() ?? pixel.y;
    return typeof x === 'number' && typeof y === 'number'
      ? [x * this.dpr, y * this.dpr]
      : super.project(lngLat);
  }

  override groundCorners(): number[][] {
    return [
      this.unproject([0, 0]),
      this.unproject([this.width, 0]),
      this.unproject([0, this.height]),
      this.unproject([this.width, this.height]),
    ];
  }

  override unproject(pixel: [number, number]): [number, number] {
    const mercator = super.unproject(pixel);
    const lngLat = this.map.containerToLngLat?.([pixel[0] / this.dpr, pixel[1] / this.dpr]);
    if (!lngLat) return mercator;
    const longitude = lngLat.getLng?.() ?? lngLat.lng;
    const latitude = lngLat.getLat?.() ?? lngLat.lat;
    if (typeof longitude !== 'number' || typeof latitude !== 'number') return mercator;
    // AMap returns normalized longitudes; recover the world copy from the continuous Mercator longitude.
    const world = Math.round((mercator[0] - longitude) / 360);
    return [longitude + world * 360, latitude];
  }

  private buildViewProjection(camera: CameraState): number[] | null {
    const custom = this.map.customCoords;
    if (!custom) return null;
    try {
      const delta = 0.01;
      const originLngLat: [number, number, number] = [camera.longitude, camera.latitude, 0];
      const eastLngLat: [number, number, number] = [
        camera.longitude + delta,
        camera.latitude,
        0,
      ];
      const northLngLat: [number, number, number] = [
        camera.longitude,
        camera.latitude + delta,
        0,
      ];
      const [origin, east, north] = custom.lngLatsToCoords([
        originLngLat,
        eastLngLat,
        northLngLat,
      ]);
      const [mx, my] = this.mercatorWorld(camera.longitude, camera.latitude);
      const [eastX] = this.mercatorWorld(camera.longitude + delta, camera.latitude);
      const [, northY] = this.mercatorWorld(camera.longitude, camera.latitude + delta);
      const axisX = [
        (east[0] - origin[0]) / (eastX - mx),
        (east[1] - origin[1]) / (eastX - mx),
        0,
      ];
      const axisY = [
        (north[0] - origin[0]) / (northY - my),
        (north[1] - origin[1]) / (northY - my),
        0,
      ];
      const axisZ = [0, 0, 1 / this.unitsPerMeter];
      const translation = [
        origin[0] - axisX[0] * mx - axisY[0] * my,
        origin[1] - axisX[1] * mx - axisY[1] * my,
        0,
      ];
      const mercatorToCustom = new Matrix4([
        axisX[0], axisX[1], axisX[2], 0,
        axisY[0], axisY[1], axisY[2], 0,
        axisZ[0], axisZ[1], axisZ[2], 0,
        translation[0], translation[1], translation[2], 1,
      ]);
      const params = custom.getCameraParams();
      return Array.from(new Matrix4()
        .perspective({
          fovy: (params.fov * Math.PI) / 180,
          aspect: this.width / this.height,
          near: params.near,
          far: params.far,
        })
        .multiplyRight(new Matrix4().lookAt({
          eye: params.position,
          center: params.lookAt,
          up: params.up,
        }))
        .multiplyRight(mercatorToCustom)
        .toArray());
    } catch {
      return null;
    }
  }

  private mercatorWorld(longitude: number, latitude: number): [number, number] {
    const clamped = Math.max(-85.05112878, Math.min(85.05112878, latitude));
    return [
      (longitude / 360 + 0.5) * TILE_SIZE,
      (0.5 + Math.asinh(Math.tan((clamped * Math.PI) / 180)) / TWO_PI) * TILE_SIZE,
    ];
  }
}
