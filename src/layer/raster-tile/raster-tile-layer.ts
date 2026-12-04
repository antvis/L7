import { Model } from '@luma.gl/engine';
import type { Device, RenderPass } from '@luma.gl/core';
import type { Viewport, WebMercatorViewport } from '../../engine';
import type { BaseLayerOptions, Layer } from '../layer';
import {
  buildImageQuad,
  loadImage,
  OVER_BLEND,
  projectionUniforms,
  QUAD_FRAGMENT,
  resolveLayerId,
  resolveOpacity,
  resolveVisible,
} from '../utils';
import { RASTER_TILE_VERTEX } from '../utils/quad';
import { ResourceTracker } from '../utils/resource-tracker';
import { sourceTile, tileCorners, tileId, visibleTiles, type Tile } from './tile';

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
 * 每瓦片一个四角纹理 quad。瓦片就绪时置 needsRedraw 由渲染循环消费。
 */
export class RasterTileLayer implements Layer {
  readonly id: string;
  readonly visible: boolean;
  readonly pickable = false;
  needsRedraw?: boolean;
  private readonly templates: string[];
  private readonly minZoom: number;
  private readonly maxZoom: number;
  private readonly cacheSize: number;
  private readonly opacity: number;
  /** 最近使用顺序缓存：瓦片 id → 图片 */
  private readonly cache = new Map<string, HTMLImageElement>();
  private readonly inflight = new Map<string, AbortController>();
  /** 失败瓦片的下次可重试时间戳（限流源 429 退避） */
  private readonly retryAt = new Map<string, number>();
  private readonly retryTimers = new Map<string, ReturnType<typeof setTimeout>>();
  private readonly models = new Map<string, TileModel>();
  private visibleIds = new Set<string>();
  private device: Device | null = null;
  private lastKey = '';
  private destroyed = false;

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
    this.cacheSize = options.maxCacheSize ?? 128;
    this.opacity = resolveOpacity(options);
  }

  build(device: Device): void {
    this.destroyed = false;
    this.device = device;
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const device = this.device;
    if (!device) return;
    const vp = viewport as WebMercatorViewport;
    const tiles = vp.zoom < this.minZoom ? [] : visibleTiles(vp, this.maxZoom, true);
    const sources = tiles.map(sourceTile);
    this.visibleIds = new Set(sources.map(tileId));
    // 未加载瓦片异步拉取；就绪后置 needsRedraw 由渲染循环重绘
    for (const tile of sources) this.ensureTile(tile);
    // 可见集合或其加载状态变化时同步模型集
    const key = tiles
      .map((tile, index) => `${tileId(tile)}:${this.cache.has(tileId(sources[index])) ? 1 : 0}`)
      .join('|');
    if (key !== this.lastKey) {
      this.lastKey = key;
      this.syncModels(device, tiles);
    }
    for (const { model } of this.models.values()) {
      (model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms = {
        ...projectionUniforms(vp),
        u_opacity: this.opacity,
      };
      model.draw(renderPass);
    }
  }

  /** 栅格底图，无要素可拾取。 */
  pick(): number | null {
    return null;
  }

  destroy(): void {
    this.destroyed = true;
    for (const controller of this.inflight.values()) controller.abort();
    this.inflight.clear();
    for (const timer of this.retryTimers.values()) clearTimeout(timer);
    this.retryTimers.clear();
    for (const { resources } of this.models.values()) resources.destroy();
    this.models.clear();
    this.cache.clear();
    this.retryAt.clear();
    this.visibleIds.clear();
    this.lastKey = '';
    this.needsRedraw = false;
    this.device = null;
  }

  private ensureTile(tile: Tile): void {
    const id = tileId(tile);
    if (this.getCachedTile(id) || this.inflight.has(id)) return;
    // 限流退避：失败瓦片 5s 内不重试，避免每个渲染帧锤限流源
    const retryAt = this.retryAt.get(id) ?? 0;
    if (Date.now() < retryAt) return;
    const controller = new AbortController();
    this.inflight.set(id, controller);
    const url = this.templates[(tile.x + tile.y) % this.templates.length]
      .replace('{z}', String(tile.z))
      .replace('{x}', String(tile.x))
      .replace('{y}', String(tile.y));
    loadImage(url, controller.signal)
      .then((img) => {
        if (this.destroyed) return;
        this.cache.delete(id);
        this.cache.set(id, img);
        this.retryAt.delete(id);
        this.evictCache();
        this.needsRedraw = true;
      })
      .catch((error: unknown) => {
        if (this.destroyed || (error instanceof DOMException && error.name === 'AbortError')) return;
        this.retryAt.set(id, Date.now() + 5000);
        const timer = setTimeout(() => {
          this.retryTimers.delete(id);
          if (!this.destroyed) this.needsRedraw = true;
        }, 5000);
        this.retryTimers.set(id, timer);
        console.warn('[l7] 瓦片加载失败:', id, error);
      })
      .finally(() => this.inflight.delete(id));
  }

  /** 模型集与可见+已加载瓦片集对齐。 */
  private syncModels(device: Device, tiles: Tile[]): void {
    const wanted = new Set<string>();
    for (const tile of tiles) {
      const id = tileId(tile);
      const img = this.getCachedTile(tileId(sourceTile(tile)));
      if (!img) continue;
      wanted.add(id);
      if (!this.models.has(id)) {
        this.models.set(id, this.createModel(device, tile, img, id));
      }
    }
    for (const [id, entry] of this.models) {
      if (!wanted.has(id)) {
        entry.resources.destroy();
        this.models.delete(id);
      }
    }
    this.evictCache();
  }

  private createModel(device: Device, tile: Tile, img: HTMLImageElement, id: string): TileModel {
    const resources = new ResourceTracker();
    try {
      const texture = resources.add(device.createTexture({
        id: `${this.id}-texture-${id}`,
        data: img,
        width: img.width,
        height: img.height,
        sampler: { magFilter: 'linear', minFilter: 'linear' },
      }));
      const quad = buildImageQuad(tileCorners(tile.z, tile.x, tile.y));
      const model = resources.add(new Model(device, {
        id: `${this.id}-${id}`,
        vs: RASTER_TILE_VERTEX,
        fs: QUAD_FRAGMENT,
        topology: 'triangle-list',
        bufferLayout: [
          { name: 'a_pos', stepMode: 'vertex', format: 'float32x2' },
          { name: 'a_uv', stepMode: 'vertex', format: 'float32x2' },
        ],
        vertexCount: 6,
        attributes: {
          a_pos: resources.add(device.createBuffer({ data: quad.positions })),
          a_uv: resources.add(device.createBuffer({ data: quad.uvs })),
        },
        bindings: { u_texture: texture },
        parameters: OVER_BLEND,
      }));
      return { model, resources };
    } catch (error) {
      resources.destroy();
      throw error;
    }
  }

  private getCachedTile(id: string): HTMLImageElement | undefined {
    const image = this.cache.get(id);
    if (!image) return undefined;
    this.cache.delete(id);
    this.cache.set(id, image);
    return image;
  }

  private evictCache(): void {
    while (this.cache.size > this.cacheSize) {
      const oldest = [...this.cache.keys()].find((id) => !this.visibleIds.has(id));
      if (!oldest) return;
      this.cache.delete(oldest);
    }
  }
}
