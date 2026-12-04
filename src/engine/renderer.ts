import { luma, type Device, type RenderPass } from '@luma.gl/core';
import { webgl2Adapter } from '@luma.gl/core/webgl';

/** 渲染器：封装 GPU 设备，打开 RenderPass 供图层绘制。 */
export interface Renderer {
  readonly device: Device;
  render(draw: (renderPass: RenderPass) => void): void;
}

/** WebGL2 渲染器（WebGPU 后端留待后续迭代）。 */
export class WebGLRenderer implements Renderer {
  readonly device: Device;

  private constructor(device: Device) {
    this.device = device;
  }

  static async create(canvas: HTMLCanvasElement): Promise<WebGLRenderer> {
    const device = await luma.createDevice({
      type: 'webgl',
      adapters: [webgl2Adapter],
      webgl: { stencil: true },
      // buffer 尺寸由调用方完全拥有（clientWidth × dpr），luma 不自动缩放
      createCanvasContext: { canvas, useDevicePixels: false, autoResize: false },
    });
    return new WebGLRenderer(device);
  }

  render(draw: (renderPass: RenderPass) => void): void {
    // 透明清屏：overlay 叠加在底图之上
    const renderPass = this.device.beginRenderPass({
      clearColor: [0, 0, 0, 0],
      clearStencil: 0,
    });
    draw(renderPass);
    renderPass.end();
  }
}
