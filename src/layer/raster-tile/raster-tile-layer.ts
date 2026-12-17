import type { Model } from '@luma.gl/engine';
import type { Device, RenderPass, Texture } from '@luma.gl/core';
import type { RenderViewport, Viewport } from '../../engine';
import { TileSource, type TileLoader } from '../../source';
import { assert } from '../../utils/assert';
import type { BaseLayerOptions, Layer, LayerContext } from '../layer';
import {
  ancestorTile,
  buildTileQuad,
  createQuadTexture,
  createTexturedQuadModel,
  drawImageQuad,
  loadImage,
  RASTER_TILE_VERTEX,
  resolveLayerId,
  resolveOpacity,
  resolveVisible,
  sourceTile,
  tileFromId,
  tileId,
  visibleRasterTiles,
  type Tile,
} from '../utils';
import { ResourceTracker } from '../utils/resource-tracker';

interface TileModel {
  model: Model;
  resources: ResourceTracker;
}

interface TilePlacement {
  tile: Tile;
  source: Tile;
}

type RasterTileImage = HTMLImageElement | ImageBitmap;

export interface RasterTileOptions extends BaseLayerOptions {
  /** XYZ 瓦片 URL 模板、模板数组或自定义图像加载函数。 */
  data: string | string[] | TileLoader<RasterTileImage>;
  /** 瓦片源最小层级，默认 0 */
  minTileZoom?: number;
  /** 瓦片源最大层级，默认 20 */
  maxTileZoom?: number;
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
  private readonly tileData: RasterTileOptions['data'];
  private readonly minZoom: number;
  private readonly maxZoom: number;
  private readonly opacity: number;
  private readonly source: TileSource<RasterTileImage | null>;
  /** 失败瓦片的下次可重试时间戳（限流源 429 退避） */
  private readonly retryAt = new Map<string, number>();
  private readonly retryTimers = new Map<string, ReturnType<typeof setTimeout>>();
  private readonly models = new Map<string, TileModel>();
  private readonly textures = new Map<string, Texture>();
  private device: Device | null = null;
  private lastKey = '';
  private invalidate: () => void = () => {};

  constructor(options: RasterTileOptions) {
    this.id = resolveLayerId(options, 'raster-tile-layer');
    this.visible = resolveVisible(options);
    this.tileData = Array.isArray(options.data) ? [...options.data] : options.data;
    if (typeof this.tileData !== 'function') {
      const templates = Array.isArray(this.tileData) ? this.tileData : [this.tileData];
      assert(
        templates.length > 0 && templates.every((template) =>
          typeof template === 'string' && ['{z}', '{x}', '{y}'].every((token) => template.includes(token)),
        ),
        'raster-tile.data requires XYZ URL templates or a loader function',
      );
    }
    this.minZoom = options.minTileZoom ?? 0;
    this.maxZoom = options.maxTileZoom ?? 20;
    assert(!(this.maxZoom < this.minZoom), 'maxTileZoom must not be less than minTileZoom');
    this.opacity = resolveOpacity(options);
    this.source = new TileSource({
      maxCacheSize: options.maxCacheSize ?? 128,
      cancelInvisibleRequests: typeof this.tileData === 'function',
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
    const tiles = Math.max(0, vp.zoom) < this.minZoom ? [] : visibleRasterTiles(vp, this.maxZoom);
    const sources = tiles.map(sourceTile);
    const requested = new Set<string>();
    const visible = new Set(sources.map(tileId));
    const placements: TilePlacement[] = [];
    const minLevel = Math.max(0, Math.floor(this.minZoom));
    for (let index = 0; index < tiles.length; index++) {
      const target = sources[index];
      const fallback = this.loadedAncestor(target, minLevel);
      if (fallback) {
        visible.add(tileId(fallback));
        placements.push({ tile: tiles[index], source: fallback });
      } else if (target.z > minLevel) {
        const preview = tileId(ancestorTile(target, minLevel));
        requested.add(preview);
        visible.add(preview);
      }
    }
    this.source.setVisible(visible);
    for (const tile of sources) requested.add(tileId(tile));
    const now = Date.now();
    for (const id of requested) {
      if (now >= (this.retryAt.get(id) ?? 0)) this.source.ensure(id);
    }
    const key = `${globe}:` + placements.map(({ tile, source }) => `${tileId(tile)}:${tileId(source)}`).join('|');
    if (key !== this.lastKey) {
      this.syncModels(device, placements, globe);
      this.lastKey = key;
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
    for (const texture of this.textures.values()) texture.destroy();
    this.textures.clear();
    this.retryAt.clear();
    this.lastKey = '';
    this.device = null;
    this.invalidate = () => {};
  }

  private async loadTile(id: string, signal: AbortSignal): Promise<RasterTileImage | null> {
    const tile = tileFromId(id);
    const data = this.tileData;
    const template = Array.isArray(data) ? data[(tile.x + tile.y) % data.length] : data;
    if (typeof template === 'function') {
      const image = await template(tile, signal);
      signal.throwIfAborted();
      this.retryAt.delete(id);
      return image;
    }
    const url = template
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
    console.warn('[l7] Raster tile load failed:', id, error);
  }

  private loadedAncestor(tile: Tile, minLevel: number): Tile | undefined {
    for (let z = tile.z; z >= Math.min(minLevel, tile.z); z--) {
      const ancestor = ancestorTile(tile, z);
      if (this.source.get(tileId(ancestor))) return ancestor;
    }
  }

  /** 每个位置只绘制一个纹理，缺失瓦片使用已加载祖先瓦片的对应区域。 */
  private syncModels(device: Device, placements: TilePlacement[], globe: boolean): void {
    const wanted = new Set<string>();
    const usedTextures = new Set<string>();
    for (const { tile, source } of placements) {
      const sourceId = tileId(source);
      const id = `${globe}:${tileId(tile)}:${sourceId}`;
      wanted.add(id);
      usedTextures.add(sourceId);
      if (!this.models.has(id)) {
        let texture = this.textures.get(sourceId);
        if (!texture) {
          texture = createQuadTexture(device, `${this.id}-${sourceId}-texture`, this.source.get(sourceId)!)
            .transferOwnershipTo(null);
          this.textures.set(sourceId, texture);
        }
        this.models.set(id, this.createModel(device, tile, texture, source.z, id, globe));
      }
    }
    for (const [id, entry] of this.models) {
      if (!wanted.has(id)) {
        entry.resources.destroy();
        this.models.delete(id);
      }
    }
    for (const [id, texture] of this.textures) {
      if (!usedTextures.has(id)) {
        texture.destroy();
        this.textures.delete(id);
      }
    }
  }

  private createModel(device: Device, tile: Tile, texture: Texture, sourceZoom: number, id: string, globe: boolean): TileModel {
    const resources = new ResourceTracker();
    try {
      const quad = buildTileQuad(tile, globe, sourceZoom);
      const model = createTexturedQuadModel(device, resources, `${this.id}-${id}`, quad, texture, RASTER_TILE_VERTEX);
      return { model, resources };
    } catch (error) {
      resources.destroy();
      throw error;
    }
  }

}
