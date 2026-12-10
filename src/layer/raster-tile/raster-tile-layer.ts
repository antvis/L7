import type { Model } from '@luma.gl/engine';
import type { Device, RenderPass } from '@luma.gl/core';
import type { RenderViewport, Viewport } from '../../engine';
import { TileSource } from '../../source';
import type { BaseLayerOptions, Layer, LayerContext } from '../layer';
import {
  buildTileQuad,
  createImageQuadModel,
  drawImageQuad,
  loadImage,
  RASTER_TILE_VERTEX,
  resolveLayerId,
  resolveOpacity,
  resolveVisible,
  sourceTile,
  tileFromId,
  tileId,
  visibleTiles,
  type Tile,
} from '../utils';
import { ResourceTracker } from '../utils/resource-tracker';

interface TileModel {
  model: Model;
  resources: ResourceTracker;
}

export interface RasterTileOptions extends BaseLayerOptions {
  /** XYZ 瓦片 URL 模板（支持 {z}/{x}/{y} 占位），多模板轮询实现子域负载均衡 */
  data: string | string[];
  /** 瓦片源最小层级，默认 0 */
  minZoom?: number;
  /** 瓦片源最大层级，默认 20 */
  maxZoom?: number;
  /** 瓦片缓存上限（张），默认 128 */
  maxCacheSize?: number;
}

/**
 * 栅格瓦片图层：按视口计算可见 XYZ 瓦片、按需异步加载（LRU 缓存）、
 * 每瓦片一个四角纹理 quad。
 */
export class RasterTileLayer implements Layer {
  readonly id: string;
  readonly visible: boolean;
  readonly pickable = false;
  private readonly templates: string[];
  private readonly minZoom: number;
  private readonly maxZoom: number;
  private readonly opacity: number;
  private readonly source: TileSource<HTMLImageElement>;
  /** 失败瓦片的下次可重试时间戳（限流源 429 退避） */
  private readonly retryAt = new Map<string, number>();
  private readonly retryTimers = new Map<string, ReturnType<typeof setTimeout>>();
  private readonly models = new Map<string, TileModel>();
  private device: Device | null = null;
  private lastKey = '';
  private invalidate: () => void = () => {};

  constructor(options: RasterTileOptions) {
    this.id = resolveLayerId(options, 'raster-tile-layer');
    this.visible = resolveVisible(options);
    this.templates = Array.isArray(options.data) ? options.data : [options.data];
    if (
      this.templates.length === 0 ||
      this.templates.some(
        (template) =>
          typeof template !== 'string' ||
          template.trim().length === 0 ||
          !['{z}', '{x}', '{y}'].every((token) => template.includes(token)),
      )
    ) {
      throw new Error('[l7] raster-tile.data 需要非空 XYZ URL 模板');
    }
    this.minZoom = options.minZoom ?? 0;
    this.maxZoom = options.maxZoom ?? 20;
    if (this.maxZoom < this.minZoom) throw new Error('[l7] maxZoom 不能小于 minZoom');
    this.opacity = resolveOpacity(options);
    this.source = new TileSource({
      maxCacheSize: options.maxCacheSize ?? 128,
      load: (id, signal) => this.loadTile(id, signal),
      invalidate: () => this.invalidate(),
      onError: (id, error) => this.onTileError(id, error),
    });
  }

  build({ device, invalidate }: LayerContext): void {
    this.device = device;
    this.invalidate = invalidate;
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const device = this.device;
    if (!device) return;
    const vp = viewport as RenderViewport;
    const globe = vp.projection === 'globe';
    const tiles = Math.max(0, vp.zoom) < this.minZoom ? [] : visibleTiles(vp, this.maxZoom, true);
    const sources = tiles.map(sourceTile);
    this.source.setVisible(sources.map(tileId));
    for (const tile of sources) {
      const id = tileId(tile);
      if (Date.now() >= (this.retryAt.get(id) ?? 0)) this.source.ensure(id);
    }
    // 可见集合或其加载状态变化时同步模型集
    const key = `${globe}:` + tiles
      .map((tile, index) => `${tileId(tile)}:${this.source.has(tileId(sources[index])) ? 1 : 0}`)
      .join('|');
    if (key !== this.lastKey) {
      this.lastKey = key;
      this.syncModels(device, tiles, globe);
    }
    for (const { model } of this.models.values()) {
      drawImageQuad(model, renderPass, viewport, this.opacity);
    }
  }

  /** 栅格底图，无要素可拾取。 */
  pick(): number | null {
    return null;
  }

  destroy(): void {
    this.source.clear();
    for (const timer of this.retryTimers.values()) clearTimeout(timer);
    this.retryTimers.clear();
    for (const { resources } of this.models.values()) resources.destroy();
    this.models.clear();
    this.retryAt.clear();
    this.lastKey = '';
    this.device = null;
    this.invalidate = () => {};
  }

  private async loadTile(id: string, signal: AbortSignal): Promise<HTMLImageElement> {
    const tile = tileFromId(id);
    const url = this.templates[(tile.x + tile.y) % this.templates.length]
      .replace('{z}', String(tile.z))
      .replace('{x}', String(tile.x))
      .replace('{y}', String(tile.y));
    const image = await loadImage(url, signal);
    this.retryAt.delete(id);
    return image;
  }

  private onTileError(id: string, error: unknown): void {
    this.retryAt.set(id, Date.now() + 5000);
    const timer = setTimeout(() => {
      this.retryTimers.delete(id);
      this.invalidate();
    }, 5000);
    this.retryTimers.set(id, timer);
    console.warn('[l7] 瓦片加载失败:', id, error);
  }

  /** 模型集与可见+已加载瓦片集对齐。 */
  private syncModels(device: Device, tiles: Tile[], globe: boolean): void {
    const wanted = new Set<string>();
    for (const tile of tiles) {
      const id = `${globe}:${tileId(tile)}`;
      const img = this.source.get(tileId(sourceTile(tile)));
      if (!img) continue;
      wanted.add(id);
      if (!this.models.has(id)) {
        this.models.set(id, this.createModel(device, tile, img, id, globe));
      }
    }
    for (const [id, entry] of this.models) {
      if (!wanted.has(id)) {
        entry.resources.destroy();
        this.models.delete(id);
      }
    }
  }

  private createModel(device: Device, tile: Tile, img: HTMLImageElement, id: string, globe: boolean): TileModel {
    const resources = new ResourceTracker();
    try {
      const quad = buildTileQuad(tile, globe);
      const model = createImageQuadModel(device, resources, `${this.id}-${id}`, quad, img, RASTER_TILE_VERTEX);
      return { model, resources };
    } catch (error) {
      resources.destroy();
      throw error;
    }
  }

}
