import type { CameraState } from '../engine/camera';

/**
 * 底图相机提供者协议：Overlay 模型的核心。
 * maplibre / 高德 / 天地图 / 无底图，实现此协议即可接入引擎。
 */
export interface CameraProvider {
  getCameraState(): CameraState;
  onCameraChange(callback: (state: CameraState) => void): void;
  offCameraChange(callback: (state: CameraState) => void): void;
}
