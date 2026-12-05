import type { CameraState } from '../engine';
import { captureRenderFrame } from '../utils/export-image';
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
  jumpTo?(options: { center?: [number, number]; zoom?: number; bearing?: number; pitch?: number }): unknown;
  getContainer(): HTMLElement;
  getCanvas?(): HTMLCanvasElement;
  triggerRepaint?(): void;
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

  setCameraState(patch: Partial<CameraState>): void {
    if (!this.map.jumpTo) throw new Error('[l7] 当前底图不支持设置相机');
    const { longitude, latitude, zoom, bearing, pitch } = { ...this.getCameraState(), ...patch };
    this.map.jumpTo({ center: [longitude, latitude], zoom, bearing, pitch });
  }

  onCameraChange(callback: (state: CameraState) => void): void {
    this.listeners.add(callback);
  }

  offCameraChange(callback: (state: CameraState) => void): void {
    this.listeners.delete(callback);
  }

  captureBasemap(capture: (canvases: readonly HTMLCanvasElement[]) => void, signal: AbortSignal): void | Promise<void> {
    const canvas = this.map.getCanvas?.();
    if (canvas && this.map.triggerRepaint) {
      return captureRenderFrame(this.map, () => capture([canvas]), signal);
    }
    capture(canvas ? [canvas] : []);
  }

  destroy(): void {
    this.map.off('move', this.onMove);
    this.listeners.clear();
  }
}
