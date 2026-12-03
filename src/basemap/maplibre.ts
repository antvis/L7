import type { CameraState } from '../engine/camera';
import type { CameraProvider } from './camera-provider';

/**
 * 外置 maplibre 实例的结构类型。
 * 用鸭子类型而非 `import type { Map } from 'maplibre-gl'`，
 * 使 @antv/l7 的产物（含 d.ts）完全不依赖 maplibre-gl，保住 optional peer。
 */
export interface MapLibreInstance {
  getCenter(): { lng: number; lat: number };
  getZoom(): number;
  getBearing(): number;
  getPitch(): number;
  getContainer(): HTMLElement;
  on(event: string, listener: () => void): unknown;
  off(event: string, listener: () => void): unknown;
}

/** maplibre-gl 底图实例的 CameraProvider 实现。 */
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
