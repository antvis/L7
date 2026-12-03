import type { CameraProvider } from '../basemap/camera-provider';
import type { Layer } from '../layer/layer';
import { WebGLRenderer } from './renderer';
import { WebMercatorViewport } from './web-mercator';

export interface SceneOptions {
  canvas: HTMLCanvasElement;
  /** 底图相机提供者：maplibre / 高德 / 无底图皆可 */
  basemap: CameraProvider;
}

/** 场景：组装 Renderer + CameraProvider + Layers，overlay 渲染的编排核心。 */
export class Scene {
  private readonly canvas: HTMLCanvasElement;
  private readonly renderer: WebGLRenderer;
  private readonly basemap: CameraProvider;
  private readonly layers: Layer[] = [];
  private viewport: WebMercatorViewport;
  private readonly onCameraChange = () => this.render();

  private constructor(
    options: SceneOptions,
    renderer: WebGLRenderer,
    viewport: WebMercatorViewport,
  ) {
    this.canvas = options.canvas;
    this.basemap = options.basemap;
    this.renderer = renderer;
    this.viewport = viewport;
  }

  static async create(options: SceneOptions): Promise<Scene> {
    // overlay 画布与 CSS 尺寸对齐（v0 不处理 resize / dpr）
    options.canvas.width = options.canvas.clientWidth;
    options.canvas.height = options.canvas.clientHeight;

    const renderer = await WebGLRenderer.create(options.canvas);
    const scene = new Scene(
      options,
      renderer,
      new WebMercatorViewport(
        options.basemap.getCameraState(),
        options.canvas.width,
        options.canvas.height,
      ),
    );
    options.basemap.onCameraChange(scene.onCameraChange);
    return scene;
  }

  addLayer(layer: Layer): void {
    layer.build(this.renderer.device);
    this.layers.push(layer);
    this.render();
  }

  render(): void {
    this.viewport = new WebMercatorViewport(
      this.basemap.getCameraState(),
      this.canvas.width,
      this.canvas.height,
    );
    this.renderer.render((renderPass) => {
      for (const layer of this.layers) layer.draw(renderPass, this.viewport);
    });
  }

  /** 命中检测：自顶层向下，返回首个命中图层的要素索引。 */
  pick(pixel: [number, number]): { layer: Layer; featureIndex: number } | null {
    for (let i = this.layers.length - 1; i >= 0; i--) {
      const featureIndex = this.layers[i].pick(pixel, this.viewport);
      if (featureIndex !== null) return { layer: this.layers[i], featureIndex };
    }
    return null;
  }

  destroy(): void {
    this.basemap.offCameraChange(this.onCameraChange);
    for (const layer of this.layers) layer.destroy();
    this.renderer.device.destroy();
  }
}
