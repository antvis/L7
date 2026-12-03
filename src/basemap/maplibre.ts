import type { Map as MapLibreMap } from 'maplibre-gl';
import type { CameraState } from '../engine/camera';
import type { CameraProvider } from './camera-provider';

/** maplibre-gl 底图的 CameraProvider 实现。 */
export class MapLibreCameraProvider implements CameraProvider {
  private readonly listeners = new Set<(state: CameraState) => void>();
  private readonly onMove = (): void => {
    const state = this.getCameraState();
    for (const listener of this.listeners) listener(state);
  };

  constructor(private readonly map: MapLibreMap) {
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
