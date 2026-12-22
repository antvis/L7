import { WebMercatorViewport, type CameraState } from '../engine';
import type { CameraProvider } from './camera-provider';

interface TencentLatLng {
  lng: number;
  lat: number;
}

// Tencent uses 256px tiles, while L7 uses 512px tiles.
const ZOOM_OFFSET = 1;

export interface TencentInstance {
  getContainer(): HTMLElement;
  getCenter(): TencentLatLng;
  getZoom(): number;
  getRotation(): number;
  getPitch(): number;
  projectToContainer(point: TencentLatLng): { x: number; y: number } | null;
  setCenter(center: TencentLatLng): unknown;
  setZoom(zoom: number): unknown;
  setRotation(rotation: number): unknown;
  setPitch(pitch: number): unknown;
  on(event: string, listener: () => void): unknown;
  off(event: string, listener: () => void): unknown;
}

export class TencentCameraProvider implements CameraProvider {
  /** Tencent imagery is drawn in GCJ-02; the coordinate API shares the same datum. */
  readonly datum = 'gcj02' as const;
  private readonly listeners = new Set<(state: CameraState) => void>();
  private readonly events = ['drag', 'pan', 'rotate', 'pitch', 'zoom'];
  private readonly onChange = (): void => {
    const state = this.getCameraState();
    for (const listener of this.listeners) listener(state);
  };

  constructor(readonly map: TencentInstance) {
    for (const event of this.events) map.on(event, this.onChange);
  }

  getCameraState(): CameraState {
    const { lng, lat } = this.map.getCenter();
    return {
      longitude: lng,
      latitude: lat,
      zoom: this.map.getZoom() - ZOOM_OFFSET,
      bearing: (360 - this.map.getRotation()) % 360,
      pitch: this.map.getPitch(),
    };
  }

  createViewport(width: number, height: number, dpr: number): WebMercatorViewport {
    return new WebMercatorViewport(this.getCameraState(), width, height, dpr, true, 30);
  }

  setCameraState(patch: Partial<CameraState>): void {
    if (patch.longitude !== undefined || patch.latitude !== undefined) {
      const { lng, lat } = this.map.getCenter();
      const view = this.map.getContainer().ownerDocument.defaultView as Window & typeof globalThis & {
        TMap: { LatLng: new (lat: number, lng: number) => TencentLatLng };
      };
      this.map.setCenter(new view.TMap.LatLng(patch.latitude ?? lat, patch.longitude ?? lng));
    }
    if (patch.zoom !== undefined) this.map.setZoom(patch.zoom + ZOOM_OFFSET);
    if (patch.bearing !== undefined) this.map.setRotation((360 - patch.bearing) % 360);
    if (patch.pitch !== undefined) this.map.setPitch(patch.pitch);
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
