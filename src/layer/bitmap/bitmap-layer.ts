import type { Model } from '@luma.gl/engine';
import type { Device, RenderPass } from '@luma.gl/core';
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
  /** Image URL (data: URLs supported) */
  image: string;
  /** [minX, minY, maxX, maxY] or named corners; coordinates are interpreted by the current view. */
  bounds: BitmapBounds;
}

/** Image overlay layer: a single image pinned between corner coordinates (same as deck.gl BitmapLayer). */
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
  private device: Device | null = null;
  private image: HTMLImageElement | null = null;
  private globe = false;
  private model: Model | null = null;

  constructor(options: BitmapOptions) {
    this.id = resolveLayerId(options, 'bitmap-layer');
    this.visible = resolveVisible(options);
    this.url = options.image;
    this.opacity = resolveOpacity(options);
    this.coordinates = boundsToCoordinates(options.bounds);
  }

  /** The image texture loads asynchronously, so build is async (Map awaits it). */
  async build({ device, viewport }: LayerContext, signal?: AbortSignal): Promise<void> {
    this.destroy();
    const image = await loadImage(this.url, signal);
    this.device = device;
    this.image = image;
    this.buildModel(device, image, viewport.projection === 'globe');
  }

  private buildModel(device: Device, image: HTMLImageElement, globe: boolean): void {
    this.resources.destroy();
    this.globe = globe;
    const quad = buildImageQuad(this.coordinates, globe ? 64 : 1);
    this.model = createImageQuadModel(device, this.resources, this.id, quad, image);
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const globe = viewport.projection === 'globe';
    if (this.device && this.image && globe !== this.globe) this.buildModel(this.device, this.image, globe);
    if (this.model) drawImageQuad(this.model, renderPass, viewport, this.opacity);
  }

  /** Static overlay image; no features to pick. */
  pick(): number | null {
    return null;
  }

  destroy(): void {
    this.resources.destroy();
    this.device = null;
    this.image = null;
    this.model = null;
  }
}
