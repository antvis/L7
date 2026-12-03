import type { CameraState } from '../engine';
import type { CameraProvider } from './camera-provider';

/**
 * AMap 与 maplibre 的瓦片像素口径差：同尺度下 AMap zoom 比 maplibre 大 1
 * （2.x amap 适配器同款校准，ZOOM_OFFSET = 1）。
 */
const ZOOM_OFFSET = 1;

/** 外置高德 AMap.Map 实例的结构类型（事件 mapmove/zoomchange/rotatechange；旋转为 getRotation）。 */
export interface GaodeInstance {
  getCenter(): { lng: number; lat: number };
  getZoom(): number;
  getRotation(): number;
  getPitch(): number;
  getContainer(): HTMLElement;
  on(event: string, listener: () => void): unknown;
  off(event: string, listener: () => void): unknown;
}

/** 高德底图实例的 CameraProvider 实现。 */
export class GaodeCameraProvider implements CameraProvider {
  private readonly listeners = new Set<(state: CameraState) => void>();
  private readonly events = ['mapmove', 'zoomchange', 'rotatechange'];
  private readonly onChange = (): void => {
    const state = this.getCameraState();
    for (const listener of this.listeners) listener(state);
  };

  constructor(readonly map: GaodeInstance) {
    for (const event of this.events) this.map.on(event, this.onChange);
  }

  getCameraState(): CameraState {
    const center = this.map.getCenter();
    return {
      longitude: center.lng,
      latitude: center.lat,
      zoom: this.map.getZoom() - ZOOM_OFFSET,
      bearing: this.map.getRotation(),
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
    for (const event of this.events) this.map.off(event, this.onChange);
    this.listeners.clear();
  }
}
