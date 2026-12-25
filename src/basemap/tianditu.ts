import type { CameraState } from '../engine';
import { assert } from '../utils/assert';
import type { CameraProvider } from './camera-provider';

interface TiandituLngLat {
  lng: number;
  lat: number;
}

// Tianditu's Mercator map uses a 256px world at zoom zero. L7 uses 512px.
const ZOOM_OFFSET = 1;

export interface TiandituInstance {
  getContainer(): HTMLElement;
  getCode(): string;
  getCenter(): TiandituLngLat;
  getZoom(): number;
  centerAndZoom(center: TiandituLngLat, zoom: number): void;
  checkResize(): void;
  addEventListener(event: string, listener: () => void): void;
  removeEventListener(event: string, listener: () => void): void;
}

export class TiandituCameraProvider implements CameraProvider {
  private readonly listeners = new Set<(state: CameraState) => void>();
  private readonly events = ['move', 'moveend', 'zoomend', 'resize'];
  private readonly resizeObserver: ResizeObserver;
  private readonly onChange = (): void => {
    const state = this.getCameraState();
    for (const listener of this.listeners) listener(state);
  };

  constructor(readonly map: TiandituInstance) {
    assert(map.getCode() === 'EPSG:900913', 'Tianditu Maps requires its default Mercator projection (EPSG:900913)');
    // The SDK tracks window resizes but needs an explicit check for container-only changes.
    this.resizeObserver = new ResizeObserver(() => map.checkResize());
    this.resizeObserver.observe(map.getContainer());
    for (const event of this.events) map.addEventListener(event, this.onChange);
  }

  getCameraState(): CameraState {
    const { lng, lat } = this.map.getCenter();
    return {
      longitude: lng,
      latitude: lat,
      zoom: this.map.getZoom() - ZOOM_OFFSET,
      bearing: 0,
      pitch: 0,
    };
  }

  setCameraState({ longitude, latitude, zoom }: Partial<CameraState>): void {
    if (longitude === undefined && latitude === undefined && zoom === undefined) return;
    const { lng, lat } = this.map.getCenter();
    this.map.centerAndZoom(
      { lng: longitude ?? lng, lat: latitude ?? lat },
      zoom === undefined ? this.map.getZoom() : zoom + ZOOM_OFFSET,
    );
  }

  onCameraChange(callback: (state: CameraState) => void): void {
    this.listeners.add(callback);
  }

  offCameraChange(callback: (state: CameraState) => void): void {
    this.listeners.delete(callback);
  }

  destroy(): void {
    this.resizeObserver.disconnect();
    for (const event of this.events) this.map.removeEventListener(event, this.onChange);
    this.listeners.clear();
  }
}
