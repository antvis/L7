import { luma, type Device, type RenderPass } from '@luma.gl/core';
import { webgl2Adapter } from '@luma.gl/core/webgl';
import type { ColorValue, RGBA } from '../layer/utils/attributes';
import { parseColor } from '../utils/color';

/** Renderer: wraps the GPU device and opens a RenderPass for layer drawing. */
export interface Renderer {
  readonly device: Device;
  render(draw: (renderPass: RenderPass) => void): void;
}

/** WebGL2 renderer (WebGPU backend is left for a later iteration). */
export class WebGLRenderer implements Renderer {
  readonly device: Device;

  private constructor(device: Device, private readonly clearColor: RGBA) {
    this.device = device;
  }

  static async create(
    canvas: HTMLCanvasElement,
    backgroundColor: ColorValue = '#00000000',
  ): Promise<WebGLRenderer> {
    const [r, g, b, a] = parseColor(backgroundColor);
    const device = await luma.createDevice({
      type: 'webgl',
      adapters: [webgl2Adapter],
      webgl: { stencil: true, premultipliedAlpha: true },
      // The buffer size is fully owned by the caller (clientWidth × dpr); luma does not resize it automatically
      createCanvasContext: { canvas, useDevicePixels: false, autoResize: false },
    });
    return new WebGLRenderer(device, [r * a, g * a, b * a, a]);
  }

  render(draw: (renderPass: RenderPass) => void): void {
    const renderPass = this.device.beginRenderPass({
      clearColor: this.clearColor,
      clearStencil: 0,
    });
    draw(renderPass);
    renderPass.end();
  }
}
