import type { CameraState, RenderViewport } from '../engine';

/**
 * Geographic datum. L7's coordinate API (camera / project / layer data) always uses the current basemap's datum;
 * users are responsible for converting data as needed (helpers: wgs84ToGcj02 / gcj02ToWgs84).
 */
export type Datum = 'wgs84' | 'gcj02' | 'bd09';

/**
 * Basemap camera provider protocol: the core of the overlay model.
 * maplibre / AMap / Tianditu / no-basemap: implement this protocol to plug into the engine.
 */
export interface CameraProvider {
  /** Datum used by the coordinate API; defaults to WGS-84 (AMap/Tencent use GCJ-02, Baidu uses BD-09). */
  readonly datum?: Datum;
  getCameraState(): CameraState;
  setCameraState?(patch: Partial<CameraState>): void;
  createViewport?(width: number, height: number, dpr: number): RenderViewport;
  /** Returns the basemap canvas readable for the current frame, used for map export. */
  getCanvas?(): HTMLCanvasElement | undefined;
  onCameraChange(callback: (state: CameraState) => void): void;
  offCameraChange(callback: (state: CameraState) => void): void;
  destroy?(): void;
}
