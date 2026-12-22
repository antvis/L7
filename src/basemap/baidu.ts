import { WebMercatorViewport, type CameraState } from '../engine';
import type { CameraProvider } from './camera-provider';

interface BaiduPoint {
  lng: number;
  lat: number;
}

// Baidu uses its own Mercator scale. Keep the zoom calibration from L7 2.x.
const ZOOM_OFFSET = 1.75;

export interface BaiduInstance {
  getContainer(): HTMLElement;
  getCenter(): BaiduPoint;
  getZoom(): number;
  getHeading(): number;
  getTilt(): number;
  setCenter(center: BaiduPoint, options?: { noAnimation: boolean }): void;
  setZoom(zoom: number, options?: { noAnimation: boolean }): void;
  setHeading(heading: number, options?: { noAnimation: boolean }): void;
  setTilt(tilt: number, options?: { noAnimation: boolean }): void;
  addEventListener(event: string, listener: () => void): void;
  removeEventListener(event: string, listener: () => void): void;
}

export class BaiduCameraProvider implements CameraProvider {
  /** Baidu imagery is drawn in BD-09; the coordinate API shares the same datum. */
  readonly datum = 'bd09' as const;
  private readonly listeners = new Set<(state: CameraState) => void>();
  private readonly events = ['update', 'moveend', 'zoomend'];
  private readonly onChange = (): void => {
    const state = this.getCameraState();
    for (const listener of this.listeners) listener(state);
  };

  constructor(readonly map: BaiduInstance) {
    for (const event of this.events) map.addEventListener(event, this.onChange);
  }

  getCameraState(): CameraState {
    const { lng, lat } = this.map.getCenter();
    return {
      longitude: lng,
      latitude: lat,
      zoom: this.map.getZoom() - ZOOM_OFFSET,
      bearing: (360 - this.map.getHeading()) % 360,
      pitch: this.map.getTilt(),
    };
  }

  createViewport(width: number, height: number, dpr: number): WebMercatorViewport {
    return new WebMercatorViewport(this.getCameraState(), width, height, dpr, true, 35);
  }

  setCameraState(patch: Partial<CameraState>): void {
    const options = { noAnimation: true };
    if (patch.longitude !== undefined || patch.latitude !== undefined) {
      const { lng, lat } = this.map.getCenter();
      const view = this.map.getContainer().ownerDocument.defaultView as Window & typeof globalThis & {
        BMapGL: { Point: new (lng: number, lat: number) => BaiduPoint };
      };
      this.map.setCenter(new view.BMapGL.Point(patch.longitude ?? lng, patch.latitude ?? lat), options);
    }
    if (patch.zoom !== undefined) this.map.setZoom(patch.zoom + ZOOM_OFFSET, options);
    if (patch.bearing !== undefined) this.map.setHeading((360 - patch.bearing) % 360, options);
    if (patch.pitch !== undefined) this.map.setTilt(patch.pitch, options);
  }

  onCameraChange(callback: (state: CameraState) => void): void {
    this.listeners.add(callback);
  }

  offCameraChange(callback: (state: CameraState) => void): void {
    this.listeners.delete(callback);
  }

  destroy(): void {
    for (const event of this.events) this.map.removeEventListener(event, this.onChange);
    this.listeners.clear();
  }
}
