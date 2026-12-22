import { WebMercatorViewport, type CameraState } from '../engine';
import { assert } from '../utils/assert';
import type { CameraProvider } from './camera-provider';

/**
 * Structural type of an external maplibre instance (mapbox-gl-shaped instances also satisfy it).
 * Uses duck typing instead of the SDK's own type declarations,
 * so @antv/l7's artifacts (including d.ts) never depend on any basemap SDK, keeping the peer dependency optional.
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

/** CameraProvider implementation for maplibre-shaped basemap instances. */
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
    // Share the basemap's world boundary to avoid per-vertex wrapping stretching the short edge.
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
