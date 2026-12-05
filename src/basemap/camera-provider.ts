import type { CameraState, RenderViewport } from '../engine';

/**
 * 底图相机提供者协议：Overlay 模型的核心。
 * maplibre / 高德 / 天地图 / 无底图，实现此协议即可接入引擎。
 */
export interface CameraProvider {
  getCameraState(): CameraState;
  setCameraState?(patch: Partial<CameraState>): void;
  createViewport?(width: number, height: number, dpr: number): RenderViewport;
  onCameraChange(callback: (state: CameraState) => void): void;
  offCameraChange(callback: (state: CameraState) => void): void;
  /** 读取底图当前帧，传入的画布会在回调内同步合成。 */
  captureBasemap?(capture: (canvases: readonly HTMLCanvasElement[]) => void, signal: AbortSignal): void | Promise<void>;
  destroy?(): void;
}
