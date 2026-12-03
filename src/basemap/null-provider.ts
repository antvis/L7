import type { CameraState } from '../engine/camera';
import type { CameraProvider } from './camera-provider';

/** 无底图相机：状态恒定（type: 'none'，引擎裸跑）。 */
export class NullCameraProvider implements CameraProvider {
  private readonly listeners = new Set<(state: CameraState) => void>();

  constructor(private readonly state: CameraState) {}

  getCameraState(): CameraState {
    return this.state;
  }

  onCameraChange(callback: (state: CameraState) => void): void {
    this.listeners.add(callback);
  }

  offCameraChange(callback: (state: CameraState) => void): void {
    this.listeners.delete(callback);
  }
}
