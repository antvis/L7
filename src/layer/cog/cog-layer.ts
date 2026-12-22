import type { Model } from '@luma.gl/engine';
import type { Device, RenderPass } from '@luma.gl/core';
import { WebMercatorViewport, type Viewport } from '../../engine';
import { assert } from '../../utils/assert';
import type { BaseLayerOptions, Layer, LayerContext } from '../layer';
import {
  boundsToCoordinates,
  buildImageQuad,
  createImageQuadModel,
  drawImageQuad,
  GEOGRAPHIC_IMAGE_FRAGMENT,
  GEOGRAPHIC_IMAGE_VERTEX,
  loadCogImage,
  loadCogRaster,
  rasterValue,
  renderRaster,
  resolveLayerId,
  resolveOpacity,
  resolveVisible,
  type CogImageData,
  type CogRasterData,
  type RasterAnalysis,
  type RGBA,
} from '../utils';
import { ResourceTracker } from '../utils/resource-tracker';

export interface CogOptions extends BaseLayerOptions {
  /** COG URL in the current map coordinate system, or a decoded RGBA image / multi-band raster. */
  data: string | CogImageData | CogRasterData;
  /** Maximum decode size of the long edge, defaults to 2048. */
  maxSize?: number;
  /** Chunk size for ranged URL reads in bytes, defaults to 64 KiB. */
  blockSize?: number;
  /** Image bounds as [west, south, east, north] in the current map coordinate system. */
  bounds?: CogImageData['bounds'];
  /** Band indices used by the analysis, starting from 0. */
  analysis?: RasterAnalysis;
}

export interface CogPixel {
  column: number;
  row: number;
  rgba: RGBA;
  /** Raw band values selected by the analysis, ordered like analysis.bands. */
  bands?: number[];
  /** Band arithmetic result. Invalid pixels are null. */
  value?: number | null;
}

/** COG image layer: loads the overview and draws it by geographic bounds. */
export class CogLayer implements Layer {
  readonly id: string;
  readonly visible: boolean;
  readonly pickable = false;
  private readonly input: CogOptions['data'];
  private readonly maxSize: number;
  private readonly blockSize?: number;
  private readonly bounds?: CogImageData['bounds'];
  private readonly opacity: number;
  private readonly analysis?: RasterAnalysis;
  private readonly resources = new ResourceTracker();
  private device: Device | null = null;
  private globe = false;
  private model: Model | null = null;
  private image: CogImageData | null = null;
  private raster: CogRasterData | null = null;

  constructor(options: CogOptions) {
    this.id = resolveLayerId(options, 'cog-layer');
    this.visible = resolveVisible(options);
    this.input = options.data;
    this.maxSize = options.maxSize ?? 2048;
    this.blockSize = options.blockSize;
    this.bounds = options.bounds;
    this.opacity = resolveOpacity(options);
    this.analysis = options.analysis ?? (typeof this.input !== 'string' && 'bands' in this.input
      ? { operation: 'band', bands: [0] }
      : undefined);
  }

  async build({ device, viewport }: LayerContext, signal?: AbortSignal): Promise<void> {
    this.destroy();
    const { analysis, input } = this;
    let raster: CogRasterData | null = null;
    let image: CogImageData;
    if (analysis) {
      if (typeof input === 'string') {
        raster = await loadCogRaster(input, this.maxSize, analysis.bands, signal, this.blockSize);
      } else if ('bands' in input) {
        const bands = analysis.bands.map((index) => input.bands[index]);
        assert(bands.every(Boolean), 'Raster analysis band index is out of range');
        raster = { ...input, bands };
      } else {
        assert(false, 'Raster analysis requires a COG URL or raw band data');
      }
      image = renderRaster(raster, analysis);
    } else {
      image = typeof input === 'string'
        ? await loadCogImage(input, this.maxSize, signal, this.blockSize)
        : input as CogImageData;
    }
    signal?.throwIfAborted();
    if (this.bounds) image = { ...image, bounds: this.bounds };
    this.device = device;
    this.image = image;
    this.raster = raster;
    this.buildModel(device, image, viewport);
  }

  private buildModel(device: Device, image: CogImageData, viewport: Viewport): void {
    this.resources.destroy();
    this.globe = viewport.projection === 'globe';
    const mercator = viewport instanceof WebMercatorViewport;
    const quad = buildImageQuad(boundsToCoordinates(image.bounds), this.globe ? 64 : 1);
    this.model = mercator
      ? createImageQuadModel(device, this.resources, this.id, quad, image, GEOGRAPHIC_IMAGE_VERTEX, GEOGRAPHIC_IMAGE_FRAGMENT)
      : createImageQuadModel(device, this.resources, this.id, quad, image);
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const globe = viewport.projection === 'globe';
    if (this.device && this.image && globe !== this.globe) this.buildModel(this.device, this.image, viewport);
    if (!this.model || !this.image) return;
    if (viewport instanceof WebMercatorViewport) {
      const bounds = this.image.bounds;
      const center = (viewport.centerWorld[0] / 512 - 0.5) * 360;
      const offset = Math.round((center - (bounds[0] + bounds[2]) / 2) / 360) * 360;
      // Shift the whole image so its two edges stay in different world copies.
      for (const longitude of viewport.wrapLongitude ? [offset - 360, offset, offset + 360] : [0]) {
        drawImageQuad(this.model, renderPass, viewport, this.opacity, {
          u_image_bounds: bounds, u_longitude_offset: longitude,
        });
      }
      return;
    }
    drawImageQuad(this.model, renderPass, viewport, this.opacity);
  }

  pick(): number | null {
    return null;
  }

  /** Reads the nearest pixel of the decoded grid by longitude/latitude. */
  queryPixel([longitude, latitude]: [number, number]): CogPixel | null {
    if (!this.image) return null;
    const { bounds: [west, south, east, north], width, height, pixels } = this.image;
    const x = longitude >= west && longitude <= east
      ? longitude
      : longitude - 360 * Math.round((longitude - (west + east) / 2) / 360);
    if (!(x >= west && x <= east && latitude >= south && latitude <= north)) return null;
    const column = Math.min(width - 1, Math.floor(width * (x - west) / (east - west)));
    const row = Math.min(height - 1, Math.floor(height * (north - latitude) / (north - south)));
    const index = row * width + column;
    const offset = index * 4;
    const rgba: RGBA = [pixels[offset], pixels[offset + 1], pixels[offset + 2], pixels[offset + 3]];
    if (!this.raster || !this.analysis) return { column, row, rgba };
    const bands = this.raster.bands.map((band) => band[index]);
    const value = rasterValue(this.analysis.operation, bands[0], bands[1], this.raster.noData);
    return { column, row, rgba, bands, value };
  }

  destroy(): void {
    this.resources.destroy();
    this.device = null;
    this.model = null;
    this.image = null;
    this.raster = null;
  }
}
