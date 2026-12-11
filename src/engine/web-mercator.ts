import type { CameraState } from './camera';
import { WebMercatorViewport as MathViewport } from '@math.gl/geospatial/web-mercator';

const TILE_SIZE = 512;
const MAX_LATITUDE = 85.05112878;

/**
 * Web Mercator 视口：CameraState + 视口尺寸 → 经纬度/像素互转。
 * 内部复用 math.gl 与 mapbox 兼容的投影矩阵，统一 CPU / GPU 的 pitch 语义。
 */
export class WebMercatorViewport {
  readonly width: number;
  readonly height: number;
  readonly dpr: number;
  private readonly camera: CameraState;
  private readonly viewport: MathViewport;

  constructor(
    camera: CameraState,
    width: number,
    height: number,
    dpr = 1,
    readonly wrapLongitude = true,
    fovy?: number,
  ) {
    this.camera = camera;
    this.width = width;
    this.height = height;
    this.dpr = dpr;
    this.viewport = new MathViewport({
      width,
      height,
      longitude: camera.longitude,
      latitude: Math.max(-MAX_LATITUDE, Math.min(MAX_LATITUDE, camera.latitude)),
      zoom: camera.zoom + Math.log2(dpr),
      bearing: camera.bearing,
      pitch: camera.pitch,
      fovy,
    });
  }

  /** 世界像素宽度（物理像素）：512 * 2^zoom × dpr，与物理画布对齐 */
  get worldSize(): number {
    return TILE_SIZE * 2 ** this.camera.zoom * this.dpr;
  }

  /** 相机中心的世界像素坐标 */
  get centerPixels(): [number, number] {
    const [x, y] = this.viewport.center;
    return [x * 2 ** this.camera.zoom * this.dpr, (TILE_SIZE - y) * 2 ** this.camera.zoom * this.dpr];
  }

  get bearing(): number {
    return this.camera.bearing;
  }

  get zoom(): number {
    return this.camera.zoom;
  }

  get pitch(): number {
    return this.camera.pitch;
  }

  get viewProjectionMatrix(): number[] {
    return this.viewport.viewProjectionMatrix;
  }

  /** Keep slopes below the camera's target elevation inside the far plane. */
  terrainViewProjectionMatrix(): number[] {
    const { longitude, latitude, zoom, bearing, pitch, fovy } = this.viewport;
    return new MathViewport({
      width: this.width, height: this.height, longitude, latitude, zoom, bearing, pitch, fovy,
      farZMultiplier: 10,
    }).viewProjectionMatrix;
  }

  get centerWorld(): number[] {
    return this.viewport.center;
  }

  get unitsPerMeter(): number {
    return this.viewport.distanceScales.unitsPerMeter[2];
  }

  project(lngLat: [number, number], elevation = 0): [number, number] {
    const longitude = this.wrapLongitude
      ? lngLat[0] - Math.round((lngLat[0] - this.camera.longitude) / 360) * 360
      : lngLat[0];
    const [x, y] = this.viewport.project([
      longitude,
      Math.max(-MAX_LATITUDE, Math.min(MAX_LATITUDE, lngLat[1])),
      elevation,
    ]);
    return [x, y];
  }

  unproject(pixel: [number, number]): [number, number] {
    const [longitude, latitude] = this.viewport.unproject(pixel, { targetZ: 0 });
    return [longitude, latitude];
  }
}
