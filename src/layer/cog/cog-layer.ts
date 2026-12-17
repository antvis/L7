import type { Model } from '@luma.gl/engine';
import type { Device, RenderPass } from '@luma.gl/core';
import type { Viewport } from '../../engine';
import { assert } from '../../utils/assert';
import type { BaseLayerOptions, Layer, LayerContext } from '../layer';
import {
  boundsToCoordinates,
  buildImageQuad,
  createImageQuadModel,
  drawImageQuad,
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
  /** WGS84 COG URL，或已解码的 RGBA 影像或多波段栅格。 */
  data: string | CogImageData | CogRasterData;
  /** 长边最大解码尺寸，默认 2048。 */
  maxSize?: number;
  /** 影像在当前地图坐标系中的 [西, 南, 东, 北] 范围。 */
  bounds?: CogImageData['bounds'];
  /** 使用从 0 开始的波段索引进行运算。 */
  analysis?: RasterAnalysis;
}

export interface CogPixel {
  column: number;
  row: number;
  rgba: RGBA;
  /** 分析所选的原始波段值，顺序与 analysis.bands 一致。 */
  bands?: number[];
  /** 波段运算结果。无效像元为 null。 */
  value?: number | null;
}

/** COG 影像图层：加载 overview 并按地理边界绘制。 */
export class CogLayer implements Layer {
  readonly id: string;
  readonly visible: boolean;
  readonly pickable = false;
  private readonly input: CogOptions['data'];
  private readonly maxSize: number;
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
        raster = await loadCogRaster(input, this.maxSize, analysis.bands, signal);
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
        ? await loadCogImage(input, this.maxSize, signal)
        : input as CogImageData;
    }
    signal?.throwIfAborted();
    if (this.bounds) image = { ...image, bounds: this.bounds };
    this.device = device;
    this.image = image;
    this.raster = raster;
    this.buildModel(device, image, viewport.projection === 'globe');
  }

  private buildModel(device: Device, image: CogImageData, globe: boolean): void {
    this.resources.destroy();
    this.globe = globe;
    const quad = buildImageQuad(boundsToCoordinates(image.bounds), globe ? 64 : 1);
    this.model = createImageQuadModel(device, this.resources, this.id, quad, image);
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const globe = viewport.projection === 'globe';
    if (this.device && this.image && globe !== this.globe) this.buildModel(this.device, this.image, globe);
    if (this.model) drawImageQuad(this.model, renderPass, viewport, this.opacity);
  }

  pick(): number | null {
    return null;
  }

  /** 按经纬度读取当前解码网格的最近像元。 */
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
