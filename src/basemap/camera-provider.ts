import type { CameraState, RenderViewport } from '../engine';

/**
 * 底图相机提供者协议：Overlay 模型的核心。
 * maplibre / 高德 / 天地图 / 无底图，实现此协议即可接入引擎。
 */
export interface CameraProvider {
  getCameraState(): CameraState;
  setCameraState?(patch: Partial<CameraState>): void;
  createViewport?(width: number, height: number, dpr: number): RenderViewport;
  /** 返回可读取当前帧的底图画布，供地图导出。 */
  getCanvas?(): HTMLCanvasElement | undefined;
  onCameraChange(callback: (state: CameraState) => void): void;
  offCameraChange(callback: (state: CameraState) => void): void;
  destroy?(): void;
}
