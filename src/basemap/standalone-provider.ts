import { GlobeViewport, CartesianViewport, WebMercatorViewport, type CameraFlightOptions, type CameraState, type CartesianDepthBounds, type GeographicProjection, type RenderViewport } from '../engine';
import { flightCamera } from '../utils/camera';
import { assert } from '../utils/assert';
import type { CameraProvider } from './camera-provider';
import type { CartesianBasemap, StandaloneBasemap } from './factory';

export interface CameraLimits {
  minZoom?: number;
  maxZoom?: number;
  maxBounds?: CartesianBasemap['maxBounds'];
}

export class StandaloneCameraProvider implements CameraProvider {
  private readonly listeners = new Set<(state: CameraState) => void>();

  private depthBounds?: CartesianDepthBounds;
  private flightFrame = 0;
  private finishFlight?: (completed: boolean) => void;
  private morph?: { mercatorZoom: number; mercatorWeight: number };

  constructor(
    private state: CameraState,
    private mode: StandaloneBasemap['type'],
    private readonly wrapLongitude = true,
    private readonly cartesian?: Pick<CartesianBasemap, 'metersPerUnit' | 'maxBounds'>,
    private readonly limits: CameraLimits = {},
  ) {
    const metersPerUnit = cartesian?.metersPerUnit;
    assert((limits.minZoom ?? -Infinity) <= (limits.maxZoom ?? Infinity), 'minZoom must not exceed maxZoom');
    assert(
      metersPerUnit === undefined || (metersPerUnit > 0 && Number.isFinite(metersPerUnit) && Number.isFinite(1 / metersPerUnit)),
      'metersPerUnit and its reciprocal must be positive and finite',
    );
    this.setCameraState(state);
  }

  setDepthBounds([min, max]: CartesianDepthBounds): void {
    assert(
      min?.length === 3 && max?.length === 3
        && [0, 1, 2].every((axis) => Number.isFinite(min[axis]) && Number.isFinite(max[axis]) && min[axis] <= max[axis]),
      'Clipping bounds must contain ordered, finite XYZ coordinates',
    );
    this.depthBounds = [[...min], [...max]];
  }

  getCameraState(): CameraState {
    const { globeOffset } = this.state;
    return { ...this.state, ...(globeOffset && { globeOffset: [...globeOffset] as const }) };
  }

  setProjection(projection: GeographicProjection): void {
    assert(this.mode !== 'cartesian', 'Cartesian views cannot switch to a geographic projection');
    const mode = projection === 'globe' ? 'globe' : 'none';
    if (mode === this.mode && !this.finishFlight) return;
    this.stopFlight();
    this.mode = mode;
    this.updateCamera({});
  }

  setCameraState(patch: Partial<CameraState>): void {
    this.stopFlight();
    this.updateCamera(patch);
  }

  constrainGestureZoom(zoom: number): number {
    const { minZoom, maxZoom } = this.limits;
    const gestureZoom = Math.max(minZoom ?? -10, Math.min(maxZoom ?? 24, zoom));
    return Math.min(maxZoom ?? Infinity, gestureZoom);
  }

  flyTo(
    { projection, duration = 1800, preloadOnly = false, ...patch }: CameraFlightOptions,
    getSize: () => readonly [number, number, number],
    prepare?: (viewports: readonly RenderViewport[]) => void,
  ): Promise<boolean> {
    assert(this.mode !== 'cartesian', 'flyTo requires a built-in geographic view');
    if (!preloadOnly) this.stopFlight();
    const from = this.mode === 'globe' ? 'globe' : 'mercator';
    const to = projection ?? from;
    const start = this.state;
    const target = this.constrainCamera({ ...start, ...patch }, to === 'globe' ? 'globe' : 'none');
    const planar = from === 'mercator' && to === 'mercator';
    const sample = (progress: number, size: ReturnType<typeof getSize>) =>
      flightCamera(start, target, from, to, progress, ...size, !this.limits.maxBounds);
    if (prepare && (duration > 0 || preloadOnly)) {
      const size = getSize();
      const steps = duration > 0 ? Math.min(32, Math.max(12, Math.ceil(Math.abs(target.zoom - start.zoom) * 2))) : 0;
      const views = Array.from({ length: steps }, (_, index) => {
        const { camera, mercatorZoom, mercatorWeight } = sample(index / steps, size);
        if (planar) return new WebMercatorViewport(camera, ...size, this.wrapLongitude);
        const mercator = mercatorWeight > 0
          ? new WebMercatorViewport({ ...camera, zoom: mercatorZoom }, ...size, this.wrapLongitude)
          : undefined;
        return new GlobeViewport(camera, ...size, mercator, mercatorWeight, true);
      });
      views.push(to === 'globe'
        ? new GlobeViewport(target, ...size)
        : new WebMercatorViewport(target, ...size, this.wrapLongitude));
      prepare(views);
    }
    if (preloadOnly) return Promise.resolve(true);
    const startTime = performance.now();
    return new Promise((resolve) => {
      this.finishFlight = resolve;
      const frame = (now: number): void => {
        const progress = duration > 0 ? Math.min(1, (now - startTime) / duration) : 1;
        if (progress === 1) {
          this.stopFlight(true);
          this.mode = to === 'globe' ? 'globe' : 'none';
          this.updateCamera(target);
          return;
        }
        const { camera, mercatorZoom, mercatorWeight } = sample(progress, getSize());
        this.mode = planar ? 'none' : 'globe';
        this.morph = mercatorWeight > 0 && this.mode === 'globe' ? { mercatorZoom, mercatorWeight } : undefined;
        this.flightFrame = requestAnimationFrame(frame);
        this.updateCamera(camera);
      };
      if (duration > 0) this.flightFrame = requestAnimationFrame(frame);
      else frame(startTime);
    });
  }

  destroy(): void {
    this.stopFlight();
    this.listeners.clear();
  }

  private stopFlight(completed = false): void {
    if (this.flightFrame) cancelAnimationFrame(this.flightFrame);
    this.flightFrame = 0;
    this.morph = undefined;
    const finish = this.finishFlight;
    this.finishFlight = undefined;
    finish?.(completed);
  }

  private constrainCamera(camera: CameraState, mode: StandaloneBasemap['type']): CameraState {
    const { minZoom = -Infinity, maxZoom = Infinity, maxBounds = this.cartesian?.maxBounds } = this.limits;
    camera.zoom = Math.max(minZoom, Math.min(maxZoom, camera.zoom));
    if (maxBounds) {
      const [[minX, minY], [maxX, maxY]] = maxBounds;
      camera.longitude = Math.max(minX, Math.min(maxX, camera.longitude));
      camera.latitude = Math.max(minY, Math.min(maxY, camera.latitude));
    }
    if (mode !== 'cartesian') {
      const limit = mode === 'globe' ? 90 : 85.05112878;
      camera.latitude = Math.max(-limit, Math.min(limit, camera.latitude));
    }
    if (mode === 'none' && !this.wrapLongitude) {
      camera.longitude = Math.max(-180, Math.min(180, camera.longitude));
    }
    camera.pitch = Math.max(0, Math.min(85, camera.pitch));
    if (camera.globeOffset) camera.globeOffset = [...camera.globeOffset];
    return camera;
  }

  private updateCamera(patch: Partial<CameraState>): void {
    this.state = this.constrainCamera({ ...this.state, ...patch }, this.mode);
    for (const listener of this.listeners) listener(this.getCameraState());
  }

  createViewport(width: number, height: number, dpr: number, camera = this.state) {
    switch (this.mode) {
      case 'cartesian':
        return new CartesianViewport(camera, width, height, dpr, this.cartesian?.metersPerUnit, this.depthBounds);
      case 'globe': {
        const morph = this.morph;
        const mercator = morph && new WebMercatorViewport(
          { ...camera, zoom: morph.mercatorZoom }, width, height, dpr, this.wrapLongitude,
        );
        return new GlobeViewport(camera, width, height, dpr, mercator, morph?.mercatorWeight, Boolean(this.finishFlight));
      }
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
