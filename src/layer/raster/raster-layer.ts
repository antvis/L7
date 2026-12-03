import { Model } from '@luma.gl/engine';
import type { Device, RenderPass } from '@luma.gl/core';
import type { Viewport, WebMercatorViewport } from '../../engine';
import type { BaseLayerOptions, Layer } from '../layer';
import {
  buildImageQuad,
  integerOption,
  loadImage,
  OVER_BLEND,
  projectionUniforms,
  QUAD_FRAGMENT,
  QUAD_VERTEX,
  resolveLayerId,
  resolveOpacity,
  resolveVisible,
} from '../utils';
import { tileCorners, visibleTiles, type Tile } from './tile';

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

/** @deprecated 使用 RasterTileOptions。 */
export type RasterOptions = RasterTileOptions;

/**
 * 栅格瓦片图层：按视口计算可见 XYZ 瓦片、按需异步加载（插入序 LRU 缓存）、
 * 每瓦片一个四角纹理 quad。瓦片就绪时置 needsRedraw 由渲染循环消费。
 */
export class RasterLayer implements Layer {
  readonly id: string;
  readonly visible: boolean;
  readonly pickable = false;
  needsRedraw?: boolean;
  private readonly templates: string[];
  private readonly minZoom: number;
  private readonly maxZoom: number;
  private readonly cacheSize: number;
  private readonly opacity: number;
  /** 插入序缓存：瓦片 id → 图片 */
  private readonly cache = new Map<string, HTMLImageElement>();
  private readonly inflight = new Set<string>();
  /** 失败瓦片的下次可重试时间戳（限流源 429 退避） */
  private readonly retryAt = new Map<string, number>();
  private readonly models = new Map<string, Model>();
  private device: Device | null = null;
  private lastKey = '';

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
    this.minZoom = integerOption('minZoom', options.minZoom ?? 0);
    this.maxZoom = integerOption('maxZoom', options.maxZoom ?? 20);
    if (this.maxZoom < this.minZoom) throw new Error('[l7] maxZoom 不能小于 minZoom');
    this.cacheSize = integerOption('maxCacheSize', options.maxCacheSize ?? 128, 1);
    this.opacity = resolveOpacity(options);
  }

  build(device: Device): void {
    this.device = device;
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const device = this.device;
    if (!device) return;
    const vp = viewport as WebMercatorViewport;
    const tiles = vp.zoom < this.minZoom ? [] : visibleTiles(vp, this.maxZoom);
    // 未加载瓦片异步拉取；就绪后置 needsRedraw 由渲染循环重绘
    for (const tile of tiles) this.ensureTile(tile);
    // 可见集合或其加载状态变化时同步模型集
    const key = tiles
      .map((t) => `${t.z}/${t.x}/${t.y}:${this.cache.has(tileId(t)) ? 1 : 0}`)
      .join('|');
    if (key !== this.lastKey) {
      this.lastKey = key;
      this.syncModels(device, tiles);
    }
    for (const model of this.models.values()) {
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
    for (const model of this.models.values()) model.destroy();
    this.models.clear();
    this.device = null;
  }

  private ensureTile(tile: Tile): void {
    const id = tileId(tile);
    if (this.cache.has(id) || this.inflight.has(id)) return;
    // 限流退避：失败瓦片 5s 内不重试，避免每个渲染帧锤限流源
    const retryAt = this.retryAt.get(id) ?? 0;
    if (Date.now() < retryAt) return;
    this.inflight.add(id);
    const url = this.templates[(tile.x + tile.y) % this.templates.length]
      .replace('{z}', String(tile.z))
      .replace('{x}', String(tile.x))
      .replace('{y}', String(tile.y));
    loadImage(url)
      .then((img) => {
        this.cache.set(id, img);
        this.retryAt.delete(id);
        // 插入序 LRU：超限淘汰最旧
        while (this.cache.size > this.cacheSize) {
          this.cache.delete(this.cache.keys().next().value as string);
        }
        this.needsRedraw = true;
      })
      .catch((e) => {
        this.retryAt.set(id, Date.now() + 5000);
        console.warn('[l7] 瓦片加载失败:', id, e);
      })
      .finally(() => this.inflight.delete(id));
  }

  /** 模型集与可见+已加载瓦片集对齐。 */
  private syncModels(device: Device, tiles: Tile[]): void {
    const wanted = new Set<string>();
    for (const tile of tiles) {
      const id = tileId(tile);
      const img = this.cache.get(id);
      if (!img) continue;
      wanted.add(id);
      if (!this.models.has(id)) {
        this.models.set(id, this.createModel(device, tile, img, id));
      }
    }
    for (const [id, model] of this.models) {
      if (!wanted.has(id)) {
        model.destroy();
        this.models.delete(id);
      }
    }
  }

  private createModel(device: Device, tile: Tile, img: HTMLImageElement, id: string): Model {
    const texture = device.createTexture({
      id: `${this.id}-texture-${id}`,
      data: img,
      width: img.width,
      height: img.height,
      sampler: { magFilter: 'linear', minFilter: 'linear' },
    });
    const quad = buildImageQuad(tileCorners(tile.z, tile.x, tile.y));
    return new Model(device, {
      id: `${this.id}-${id}`,
      vs: QUAD_VERTEX,
      fs: QUAD_FRAGMENT,
      topology: 'triangle-list',
      bufferLayout: [
        { name: 'a_pos', stepMode: 'vertex', format: 'float32x2' },
        { name: 'a_uv', stepMode: 'vertex', format: 'float32x2' },
      ],
      vertexCount: 6,
      attributes: {
        a_pos: device.createBuffer({ data: quad.positions }),
        a_uv: device.createBuffer({ data: quad.uvs }),
      },
      bindings: { u_texture: texture },
      parameters: OVER_BLEND,
    });
  }
}

function tileId(tile: Tile): string {
  return `${tile.z}/${tile.x}/${tile.y}`;
}
