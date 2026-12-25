import { lngLatToWorld } from '@math.gl/geospatial/web-mercator';
import type { CameraState } from '../engine';
import { assert } from '../utils/assert';
import type { CameraProvider } from './camera-provider';

interface TiandituLngLat {
  lng: number;
  lat: number;
}

interface TiandituZoomEvent {
  center: TiandituLngLat;
  zoom: number;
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
  addEventListener(event: 'Ge', listener: (event: TiandituZoomEvent) => void): void;
  addEventListener(event: string, listener: () => void): void;
  removeEventListener(event: 'Ge', listener: (event: TiandituZoomEvent) => void): void;
  removeEventListener(event: string, listener: () => void): void;
}

export class TiandituCameraProvider implements CameraProvider {
  private readonly listeners = new Set<(state: CameraState) => void>();
  private readonly events = ['move', 'moveend', 'zoomend', 'resize'];
  private readonly resizeObserver: ResizeObserver;
  private canvas?: HTMLCanvasElement;
  private zoomFrom?: CameraState;
  private readonly onZoom = ({ center, zoom }: TiandituZoomEvent): void => {
    const canvas = this.canvas;
    if (!canvas || zoom === this.map.getZoom()) return;

    const from = this.zoomFrom ??= this.getCameraState();
    const [currentX, currentY] = lngLatToWorld([from.longitude, from.latitude]);
    const [targetX, targetY] = lngLatToWorld([center.lng, center.lat]);
    const scale = 2 ** (zoom - ZOOM_OFFSET - from.zoom);
    const targetWorldScale = 2 ** (zoom - ZOOM_OFFSET);
    const x = canvas.clientWidth / 2 * (1 - scale) - (targetX - currentX) * targetWorldScale;
    const y = canvas.clientHeight / 2 * (1 - scale) + (targetY - currentY) * targetWorldScale;

    canvas.style.transformOrigin = '0 0';
    canvas.style.transition = 'transform 250ms cubic-bezier(0, 0, 0.25, 1)';
    canvas.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
  };
  private readonly onChange = (): void => {
    const from = this.zoomFrom;
    const canvas = this.canvas;
    if (canvas && from) {
      if (this.map.getZoom() - ZOOM_OFFSET === from.zoom) {
        // Panning inertia can continue during zoom. Follow that translation
        // separately so it does not restart the CSS scale transition.
        const { lng, lat } = this.map.getCenter();
        const [x, y] = lngLatToWorld([lng, lat]);
        const [fromX, fromY] = lngLatToWorld([from.longitude, from.latitude]);
        const worldScale = 2 ** from.zoom;
        canvas.style.translate = `${(fromX - x) * worldScale}px ${(y - fromY) * worldScale}px`;
        return;
      }
      this.zoomFrom = undefined;
      canvas.style.transition = '';
      canvas.style.transform = '';
      canvas.style.translate = '';
    }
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

  mountOverlay(canvas: HTMLCanvasElement): void {
    this.canvas = canvas;
    // As in L7 v2, Ge supplies the target camera before the SDK commits it on move.
    this.map.addEventListener('Ge', this.onZoom);
  }

  getCameraState(): CameraState {
    if (this.zoomFrom) return this.zoomFrom;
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
    if (this.canvas) this.map.removeEventListener('Ge', this.onZoom);
    this.canvas = undefined;
    this.zoomFrom = undefined;
    for (const event of this.events) this.map.removeEventListener(event, this.onChange);
    this.listeners.clear();
  }
}
