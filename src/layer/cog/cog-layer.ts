import type { Model } from '@luma.gl/engine';
import type { Device, RenderPass } from '@luma.gl/core';
import type { Viewport } from '../../engine';
import type { BaseLayerOptions, Layer } from '../layer';
import {
  boundsToCoordinates,
  buildImageQuad,
  createImageQuadModel,
  drawImageQuad,
  loadCogImage,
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

  async build(device: Device, signal?: AbortSignal, viewport?: Viewport): Promise<void> {
    this.resources.destroy();
    const image =
      typeof this.input === 'string'
        ? await loadCogImage(this.input, this.maxSize, signal)
        : this.input;
    const quad = buildImageQuad(boundsToCoordinates(image.bounds), viewport?.projection === 'globe' ? 64 : 1);
    this.model = createImageQuadModel(device, this.resources, this.id, quad, image);
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    if (this.model) drawImageQuad(this.model, renderPass, viewport, this.opacity);
  }

  pick(): number | null {
    return null;
  }

  destroy(): void {
    this.resources.destroy();
    this.model = null;
  }
}
