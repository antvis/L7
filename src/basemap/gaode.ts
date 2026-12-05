import type { CameraState } from '../engine';
import type { CameraProvider } from './camera-provider';
import {
  GaodeViewport,
  type GaodeCustomCoords,
  type GaodeLngLat,
  type GaodePixel,
} from './gaode-viewport';

/**
 * AMap 与 maplibre 的瓦片像素口径差：同尺度下 AMap zoom 比 maplibre 大 1
 * （2.x amap 适配器同款校准，ZOOM_OFFSET = 1）。
 */
const ZOOM_OFFSET = 1;

/** 外置高德 AMap.Map 实例的结构类型（旋转为 getRotation）。 */
export interface GaodeInstance {
  getCenter(): { lng: number; lat: number };
  getZoom(): number;
  getRotation(): number;
  getPitch(): number;
  setZoomAndCenter?(zoom: number, center: [number, number], immediately?: boolean): void;
  setRotation?(rotation: number, immediately?: boolean): void;
  setPitch?(pitch: number, immediately?: boolean): void;
  getContainer(): HTMLElement;
  on(event: string, listener: () => void): unknown;
  off(event: string, listener: () => void): unknown;
  customCoords?: GaodeCustomCoords;
  lngLatToContainer?(lngLat: [number, number]): GaodePixel;
  containerToLngLat?(pixel: [number, number]): GaodeLngLat;
}

/** 高德底图实例的 CameraProvider 实现。 */
export class GaodeCameraProvider implements CameraProvider {
  private readonly listeners = new Set<(state: CameraState) => void>();
  private readonly events = [
    'mapmove',
    'dragging',
    'zoomchange',
    'rotatechange',
    'pitchchange',
  ];
  private readonly onChange = (): void => {
    const state = this.getCameraState();
    for (const listener of this.listeners) listener(state);
  };

  constructor(readonly map: GaodeInstance) {
    const custom = this.map.customCoords;
    if (custom) {
      const center = this.map.getCenter();
      custom.setCenter(custom.lngLatsToCoords([[center.lng, center.lat]])[0]);
    }
    for (const event of this.events) this.map.on(event, this.onChange);
  }

  createViewport(width: number, height: number, dpr: number): GaodeViewport {
    return new GaodeViewport(this.map, this.getCameraState(), width, height, dpr);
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

  setCameraState(patch: Partial<CameraState>): void {
    const { longitude, latitude, zoom } = { ...this.getCameraState(), ...patch };
    const move = patch.longitude !== undefined || patch.latitude !== undefined || patch.zoom !== undefined;
    if ((move && !this.map.setZoomAndCenter) ||
        (patch.bearing !== undefined && !this.map.setRotation) ||
        (patch.pitch !== undefined && !this.map.setPitch)) {
      throw new Error('[l7] 当前底图不支持设置相机');
    }
    if (move) this.map.setZoomAndCenter?.(zoom + ZOOM_OFFSET, [longitude, latitude], true);
    if (patch.bearing !== undefined) this.map.setRotation?.(patch.bearing, true);
    if (patch.pitch !== undefined) this.map.setPitch?.(patch.pitch, true);
  }

  onCameraChange(callback: (state: CameraState) => void): void {
    this.listeners.add(callback);
  }

  offCameraChange(callback: (state: CameraState) => void): void {
    this.listeners.delete(callback);
  }

  captureBasemap(capture: (canvases: readonly HTMLCanvasElement[]) => void): void {
    const canvases = Array.from(this.map.getContainer().querySelectorAll<HTMLCanvasElement>(
      'canvas.amap-layer, .amap-layer canvas',
    ));
    if (!canvases.length) throw new Error('[l7] 高德底图尚未生成可导出的画布');
    for (const canvas of canvases) {
      const context = canvas.getContext('webgl2') ?? canvas.getContext('webgl');
      if (context?.getContextAttributes()?.preserveDrawingBuffer === false) {
        throw new Error('[l7] 导出高德底图需在创建 AMap.Map 时设置 WebGLParams.preserveDrawingBuffer: true');
      }
    }
    capture(canvases);
  }

  destroy(): void {
    for (const event of this.events) this.map.off(event, this.onChange);
    this.listeners.clear();
  }
}
