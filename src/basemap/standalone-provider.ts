import { GlobeViewport, CartesianViewport, WebMercatorViewport, type CameraState, type GeographicProjection } from '../engine';
import type { CameraProvider } from './camera-provider';
import type { CartesianBasemap, StandaloneBasemap } from './factory';

export class StandaloneCameraProvider implements CameraProvider {
  private readonly listeners = new Set<(state: CameraState) => void>();

  constructor(
    private state: CameraState,
    private mode: StandaloneBasemap['type'],
    private readonly wrapLongitude = true,
    private readonly cartesian?: Pick<CartesianBasemap, 'metersPerUnit' | 'maxBounds'>,
  ) {
    const metersPerUnit = cartesian?.metersPerUnit;
    if (metersPerUnit !== undefined
        && (!(metersPerUnit > 0) || !Number.isFinite(metersPerUnit) || !Number.isFinite(1 / metersPerUnit))) {
      throw new Error('[l7] metersPerUnit 必须是正有限数');
    }
    this.setCameraState(state);
  }

  getCameraState(): CameraState {
    return { ...this.state };
  }

  get isLegacySimple(): boolean {
    return this.mode === 'simple';
  }

  setProjection(projection: GeographicProjection): void {
    if (this.mode === 'cartesian' || this.mode === 'simple') throw new Error('[l7] cartesian 视图使用平面 XY 坐标，无法切换地理投影');
    const mode = projection === 'globe' ? 'globe' : 'none';
    if (mode === this.mode) return;
    this.mode = mode;
    this.setCameraState({});
  }

  setCameraState(patch: Partial<CameraState>): void {
    const camera = { ...this.state, ...patch };
    if (this.mode === 'cartesian' || this.mode === 'simple') {
      const bounds = this.cartesian?.maxBounds;
      if (bounds) {
        const [[minX, minY], [maxX, maxY]] = bounds;
        camera.longitude = Math.max(minX, Math.min(maxX, camera.longitude));
        camera.latitude = Math.max(minY, Math.min(maxY, camera.latitude));
      }
    } else {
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
      case 'cartesian':
        return new CartesianViewport(camera, width, height, dpr, this.isLegacySimple ? 1 : this.cartesian?.metersPerUnit);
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
