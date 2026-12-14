import { GlobeViewport, SimpleViewport, WebMercatorViewport, type CameraState, type GeographicProjection } from '../engine';
import type { CameraProvider } from './camera-provider';

export class StandaloneCameraProvider implements CameraProvider {
  private readonly listeners = new Set<(state: CameraState) => void>();

  constructor(
    private state: CameraState,
    private mode: 'none' | 'simple' | 'globe',
    private readonly wrapLongitude = true,
  ) {
    this.setCameraState(state);
  }

  getCameraState(): CameraState {
    return { ...this.state };
  }

  setProjection(projection: GeographicProjection): void {
    if (this.mode === 'simple') throw new Error('[l7] simple 视图使用平面 XY 坐标，无法切换地理投影');
    const mode = projection === 'globe' ? 'globe' : 'none';
    if (mode === this.mode) return;
    this.mode = mode;
    this.setCameraState({});
  }

  setCameraState(patch: Partial<CameraState>): void {
    const camera = { ...this.state, ...patch };
    if (this.mode !== 'simple') {
      const limit = this.mode === 'globe' ? 90 : 85.05112878;
      camera.latitude = Math.max(-limit, Math.min(limit, camera.latitude));
    }
    if (this.mode === 'none' && !this.wrapLongitude) {
      camera.longitude = Math.max(-180, Math.min(180, camera.longitude));
    }
    camera.pitch = Math.max(0, Math.min(85, camera.pitch));
    this.state = camera;
    for (const listener of this.listeners) listener(this.getCameraState());
  }

  createViewport(width: number, height: number, dpr: number, camera = this.state) {
    switch (this.mode) {
      case 'simple':
        return new SimpleViewport(camera, width, height, dpr);
      case 'globe':
        return new GlobeViewport(camera, width, height, dpr);
      case 'none':
        return new WebMercatorViewport(camera, width, height, dpr, this.wrapLongitude);
    }
  }

  onCameraChange(callback: (state: CameraState) => void): void {
    this.listeners.add(callback);
  }

  offCameraChange(callback: (state: CameraState) => void): void {
    this.listeners.delete(callback);
  }
}
