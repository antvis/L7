import type { Model } from '@luma.gl/engine';
import type { RenderPass } from '@luma.gl/core';
import type { Viewport } from '../../engine';
import type { BaseLayerOptions, Layer, LayerContext } from '../layer';
import {
  boundsToCoordinates,
  loadImage,
  buildImageQuad,
  createImageQuadModel,
  drawImageQuad,
  resolveLayerId,
  resolveOpacity,
  resolveVisible,
  type BitmapBounds,
} from '../utils';
import { ResourceTracker } from '../utils/resource-tracker';

export interface BitmapOptions extends BaseLayerOptions {
  /** 图片 URL（支持 data: URL） */
  image: string;
  /** [west, south, east, north] 或具名四角。 */
  bounds: BitmapBounds;
}

/** 图片叠加图层：单张图片钉在四角经纬度之间（deck.gl BitmapLayer 同款）。 */
export class BitmapLayer implements Layer {
  readonly id: string;
  readonly visible: boolean;
  readonly pickable = false;
  onHover?: never;
  onClick?: never;
  private readonly url: string;
  private readonly opacity: number;
  private readonly coordinates: ReturnType<typeof boundsToCoordinates>;
  private readonly resources = new ResourceTracker();
  private model: Model | null = null;

  constructor(options: BitmapOptions) {
    this.id = resolveLayerId(options, 'bitmap-layer');
    this.visible = resolveVisible(options);
    this.url = options.image;
    this.opacity = resolveOpacity(options);
    this.coordinates = boundsToCoordinates(options.bounds);
  }

  /** 图片纹理异步加载，故 build 为异步（Map 会 await）。 */
  async build({ device, viewport }: LayerContext, signal?: AbortSignal): Promise<void> {
    this.resources.destroy();
    const quad = buildImageQuad(this.coordinates, viewport.projection === 'globe' ? 64 : 1);
    const image = await loadImage(this.url, signal);
    this.model = createImageQuadModel(device, this.resources, this.id, quad, image);
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    if (this.model) drawImageQuad(this.model, renderPass, viewport, this.opacity);
  }

  /** 静态叠加图，无要素可拾取。 */
  pick(): number | null {
    return null;
  }

  destroy(): void {
    this.resources.destroy();
    this.model = null;
  }
}
