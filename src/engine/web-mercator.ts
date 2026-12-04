import type { CameraState } from './camera';

const TILE_SIZE = 512;
const TWO_PI = Math.PI * 2;
const MAX_LATITUDE = 85.05112878;

/**
 * Web Mercator 视口：CameraState + 视口尺寸 → 经纬度/像素互转。
 * v0 不支持 pitch（bearing 支持，与 shader 端公式保持一致）。
 */
export class WebMercatorViewport {
  readonly width: number;
  readonly height: number;
  readonly dpr: number;
  private readonly camera: CameraState;

  constructor(camera: CameraState, width: number, height: number, dpr = 1) {
    this.camera = camera;
    this.width = width;
    this.height = height;
    this.dpr = dpr;
  }

  /** 世界像素宽度（物理像素）：512 * 2^zoom × dpr，与物理画布对齐 */
  get worldSize(): number {
    return TILE_SIZE * 2 ** this.camera.zoom * this.dpr;
  }

  /** 相机中心的世界像素坐标 */
  get centerPixels(): [number, number] {
    return this.worldProject(this.camera.longitude, this.camera.latitude);
  }

  get bearing(): number {
    return this.camera.bearing;
  }

  get zoom(): number {
    return this.camera.zoom;
  }

  project(lngLat: [number, number]): [number, number] {
    const [x, y] = this.worldProject(lngLat[0], lngLat[1]);
    const [cx, cy] = this.centerPixels;
    const b = (this.camera.bearing * Math.PI) / 180;
    const c = Math.cos(b);
    const s = Math.sin(b);
    const dx = x - cx;
    const dy = y - cy;
    const wrappedDx = dx - Math.round(dx / this.worldSize) * this.worldSize;
    return [
      this.width / 2 + wrappedDx * c + dy * s,
      this.height / 2 - wrappedDx * s + dy * c,
    ];
  }

  unproject(pixel: [number, number]): [number, number] {
    const b = (this.camera.bearing * Math.PI) / 180;
    const c = Math.cos(b);
    const s = Math.sin(b);
    const sx = pixel[0] - this.width / 2;
    const sy = pixel[1] - this.height / 2;
    const [cx, cy] = this.centerPixels;
    const x = cx + sx * c - sy * s;
    const y = cy + sx * s + sy * c;
    const size = this.worldSize;
    return [
      (x / size) * 360 - 180,
      (Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / size))) * 180) / Math.PI,
    ];
  }

  private worldProject(lng: number, lat: number): [number, number] {
    const size = this.worldSize;
    const latitude = Math.max(-MAX_LATITUDE, Math.min(MAX_LATITUDE, lat));
    const x = (lng / 360 + 0.5) * size;
    const y =
      (0.5 - Math.asinh(Math.tan((latitude * Math.PI) / 180)) / TWO_PI) * size;
    return [x, y];
  }
}
