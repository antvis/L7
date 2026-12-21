import type { CameraState, RenderViewport } from '../engine';

/**
 * 地理坐标基准。L7 的坐标 API（相机 / project / 图层数据）始终使用当前底图的基准，
 * 用户负责按需转换数据（工具：wgs84ToGcj02 / gcj02ToWgs84）。
 */
export type Datum = 'wgs84' | 'gcj02' | 'bd09';

/**
 * 底图相机提供者协议：Overlay 模型的核心。
 * maplibre / 高德 / 天地图 / 无底图，实现此协议即可接入引擎。
 */
export interface CameraProvider {
  /** 坐标 API 使用的基准；缺省为 WGS-84（高德/腾讯为 GCJ-02，百度为 BD-09）。 */
  readonly datum?: Datum;
  getCameraState(): CameraState;
  setCameraState?(patch: Partial<CameraState>): void;
  createViewport?(width: number, height: number, dpr: number): RenderViewport;
  /** 返回可读取当前帧的底图画布，供地图导出。 */
  getCanvas?(): HTMLCanvasElement | undefined;
  onCameraChange(callback: (state: CameraState) => void): void;
  offCameraChange(callback: (state: CameraState) => void): void;
  destroy?(): void;
}
