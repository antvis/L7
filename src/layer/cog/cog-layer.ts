import { Model } from '@luma.gl/engine';
import type { Device, RenderPass } from '@luma.gl/core';
import type { Viewport, WebMercatorViewport } from '../../engine';
import type { BaseLayerOptions, Layer } from '../layer';
import {
  buildImageQuad,
  loadCogImage,
  OVER_BLEND,
  projectionUniforms,
  QUAD_FRAGMENT,
  QUAD_VERTEX,
  resolveLayerId,
  resolveOpacity,
  resolveVisible,
  type CogImageData,
} from '../utils';
import { ResourceTracker } from '../utils/resource-tracker';

export interface CogOptions extends BaseLayerOptions {
  /** WGS84 COG URL，或已解码的 RGBA 栅格。 */
  data: string | CogImageData;
  /** 长边最大解码尺寸，默认 2048。 */
  maxSize?: number;
}

/** COG 影像图层：v1 加载最合适的 overview 并按地理边界绘制。 */
export class CogLayer implements Layer {
  readonly id: string;
  readonly visible: boolean;
  readonly pickable = false;
  private readonly input: string | CogImageData;
  private readonly maxSize: number;
  private readonly opacity: number;
  private readonly resources = new ResourceTracker();
  private model: Model | null = null;

  constructor(options: CogOptions) {
    this.id = resolveLayerId(options, 'cog-layer');
    this.visible = resolveVisible(options);
    this.input = options.data;
    this.maxSize = options.maxSize ?? 2048;
    this.opacity = resolveOpacity(options);
  }

  async build(device: Device, signal?: AbortSignal): Promise<void> {
    this.resources.destroy();
    const image =
      typeof this.input === 'string'
        ? await loadCogImage(this.input, this.maxSize, signal)
        : this.input;
    const texture = this.resources.add(device.createTexture({
      id: `${this.id}-texture`,
      data: image.pixels,
      width: image.width,
      height: image.height,
      format: 'rgba8unorm',
      sampler: { magFilter: 'linear', minFilter: 'linear' },
    }));
    const quad = buildImageQuad([
      [image.bounds[0], image.bounds[3]],
      [image.bounds[2], image.bounds[3]],
      [image.bounds[2], image.bounds[1]],
      [image.bounds[0], image.bounds[1]],
    ]);
    this.model = this.resources.add(new Model(device, {
      id: this.id,
      vs: QUAD_VERTEX,
      fs: QUAD_FRAGMENT,
      topology: 'triangle-list',
      bufferLayout: [
        { name: 'a_pos', stepMode: 'vertex', format: 'float32x2' },
        { name: 'a_uv', stepMode: 'vertex', format: 'float32x2' },
      ],
      vertexCount: 6,
      attributes: {
        a_pos: this.resources.add(device.createBuffer({ data: quad.positions })),
        a_uv: this.resources.add(device.createBuffer({ data: quad.uvs })),
      },
      bindings: { u_texture: texture },
      parameters: OVER_BLEND,
    }));
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    if (!this.model) return;
    (this.model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms = {
      ...projectionUniforms(viewport as WebMercatorViewport),
      u_opacity: this.opacity,
    };
    this.model.draw(renderPass);
  }

  pick(): number | null {
    return null;
  }

  destroy(): void {
    this.resources.destroy();
    this.model = null;
  }
}
