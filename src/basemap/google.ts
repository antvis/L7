import { WebMercatorViewport, type CameraState } from '../engine';
import { assert } from '../utils/assert';
import type { CameraProvider } from './camera-provider';

interface GoogleCameraOptions {
  center?: { lng: number; lat: number };
  zoom?: number;
  heading?: number;
  tilt?: number;
}

// Google Maps uses 256px tiles, while L7 uses 512px tiles.
const ZOOM_OFFSET = 1;

interface GoogleLatLng {
  lng(): number;
  lat(): number;
}

interface GooglePixel {
  x: number;
  y: number;
}

interface GoogleOverlay {
  onAdd(): void;
  onRemove(): void;
  draw(): void;
  setMap(map: GoogleInstance | null): void;
  getProjection(): {
    fromContainerPixelToLatLng(point: GooglePixel, noClampNoWrap?: boolean): GoogleLatLng | null;
  } | undefined;
}

export interface GoogleInstance {
  getDiv(): HTMLElement;
  getCenter(): GoogleLatLng | undefined;
  getZoom(): number | undefined;
  getHeading(): number | undefined;
  getTilt(): number | undefined;
  moveCamera(options: GoogleCameraOptions): void;
  addListener(event: string, listener: () => void): { remove(): void };
}

export class GoogleCameraProvider implements CameraProvider {
  private readonly listeners = new Set<(state: CameraState) => void>();
  private readonly subscriptions: { remove(): void }[];
  private readonly overlay: GoogleOverlay;
  private readonly Point: new (x: number, y: number) => GooglePixel;
  private readonly onChange = (): void => {
    const state = this.getCameraState();
    for (const listener of this.listeners) listener(state);
  };

  constructor(readonly map: GoogleInstance) {
    this.getCameraState();
    const view = map.getDiv().ownerDocument.defaultView as Window & typeof globalThis & {
      google: { maps: { OverlayView: new () => GoogleOverlay; Point: GoogleCameraProvider['Point'] } };
    };
    const { OverlayView, Point } = view.google.maps;
    this.Point = Point;
    this.overlay = new OverlayView();
    this.overlay.onAdd = () => {};
    this.overlay.onRemove = () => {};
    this.overlay.draw = this.onChange;
    this.overlay.setMap(map);
    this.subscriptions = ['idle', 'heading_changed', 'tilt_changed']
      .map((event) => map.addListener(event, this.onChange));
  }

  getCameraState(): CameraState {
    const center = this.map.getCenter();
    const zoom = this.map.getZoom();
    assert(center && zoom !== undefined, 'Google Maps requires center and zoom');
    return {
      longitude: center.lng(),
      latitude: center.lat(),
      zoom: zoom - ZOOM_OFFSET,
      bearing: this.map.getHeading() ?? 0,
      pitch: this.map.getTilt() ?? 0,
    };
  }

  createViewport(width: number, height: number, dpr: number): WebMercatorViewport {
    const camera = this.getCameraState();
    const projection = this.overlay.getProjection();
    // The SDK's zoom property jumps to the target before the raster tiles finish animating.
    if (projection && camera.bearing === 0 && camera.pitch === 0) {
      const x = width / dpr / 2;
      const y = height / dpr / 2;
      const sampleWidth = 64;
      const center = projection.fromContainerPixelToLatLng(new this.Point(x, y), true);
      const east = projection.fromContainerPixelToLatLng(new this.Point(x + sampleWidth, y), true);
      if (center && east) {
        const span = east.lng() - center.lng();
        if (span > 0) {
          camera.longitude = center.lng();
          camera.latitude = center.lat();
          camera.zoom = Math.log2(sampleWidth * 360 / (512 * span));
        }
      }
    }
    return new WebMercatorViewport(camera, width, height, dpr);
  }

  setCameraState(patch: Partial<CameraState>): void {
    const { longitude, latitude, zoom, bearing, pitch } = patch;
    const camera: GoogleCameraOptions = {};
    if (longitude !== undefined || latitude !== undefined) {
      const center = this.getCameraState();
      camera.center = { lng: longitude ?? center.longitude, lat: latitude ?? center.latitude };
    }
    if (zoom !== undefined) camera.zoom = zoom + ZOOM_OFFSET;
    if (bearing !== undefined) camera.heading = bearing;
    if (pitch !== undefined) camera.tilt = pitch;
    this.map.moveCamera(camera);
  }

  onCameraChange(callback: (state: CameraState) => void): void {
    this.listeners.add(callback);
  }

  offCameraChange(callback: (state: CameraState) => void): void {
    this.listeners.delete(callback);
  }

  destroy(): void {
    this.overlay.setMap(null);
    for (const subscription of this.subscriptions) subscription.remove();
    this.listeners.clear();
  }
}
