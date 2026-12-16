import { WebMercatorViewport, type CameraState } from '../engine';
import { assert } from '../utils/assert';
import type { CameraProvider } from './camera-provider';

/**
 * 外置 maplibre 实例的结构类型（mapbox-gl 同族形状同样满足）。
 * 用鸭子类型而非 SDK 自己的类型声明，
 * 使 @antv/l7 的产物（含 d.ts）完全不依赖任何底图 SDK，保住 optional peer。
 */
export interface MapLibreInstance {
  getCenter(): { lng: number; lat: number };
  getZoom(): number;
  getBearing(): number;
  getPitch(): number;
  getRenderWorldCopies?(): boolean;
  jumpTo?(options: { center?: [number, number]; zoom?: number; bearing?: number; pitch?: number }): unknown;
  getContainer(): HTMLElement;
  getCanvas?(): HTMLCanvasElement;
  redraw?(): unknown;
  on(event: string, listener: () => void): unknown;
  off(event: string, listener: () => void): unknown;
}

/** maplibre 形状底图实例的 CameraProvider 实现。 */
export class MapLibreCameraProvider implements CameraProvider {
  private readonly listeners = new Set<(state: CameraState) => void>();
  private readonly onMove = (): void => {
    const state = this.getCameraState();
    for (const listener of this.listeners) listener(state);
  };

  constructor(readonly map: MapLibreInstance) {
    this.map.on('move', this.onMove);
  }

  getCameraState(): CameraState {
    const center = this.map.getCenter();
    return {
      longitude: center.lng,
      latitude: center.lat,
      zoom: this.map.getZoom(),
      bearing: this.map.getBearing(),
      pitch: this.map.getPitch(),
    };
  }

  getCanvas(): HTMLCanvasElement | undefined {
    this.map.redraw?.();
    return this.map.getCanvas?.();
  }

  createViewport(width: number, height: number, dpr: number): WebMercatorViewport {
    // 与底图使用同一世界边界，避免逐顶点环绕把短边拉长。
    return new WebMercatorViewport(
      this.getCameraState(),
      width,
      height,
      dpr,
      this.map.getRenderWorldCopies?.() ?? true,
    );
  }

  setCameraState(patch: Partial<CameraState>): void {
    assert(this.map.jumpTo, 'Basemap does not support camera updates');
    const { longitude, latitude, zoom, bearing, pitch } = { ...this.getCameraState(), ...patch };
    this.map.jumpTo({ center: [longitude, latitude], zoom, bearing, pitch });
  }

  onCameraChange(callback: (state: CameraState) => void): void {
    this.listeners.add(callback);
  }

  offCameraChange(callback: (state: CameraState) => void): void {
    this.listeners.delete(callback);
  }

  destroy(): void {
    this.map.off('move', this.onMove);
    this.listeners.clear();
  }
}
