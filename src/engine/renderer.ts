import type { Device } from '@luma.gl/core';
import type { Viewport } from './camera';

/** 渲染器：封装 luma.gl 设备，驱动渲染循环。 */
export interface Renderer {
  readonly device: Device;
  readonly viewport: Viewport;
  render(): void;
}
