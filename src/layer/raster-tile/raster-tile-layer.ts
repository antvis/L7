import type { Model } from '@luma.gl/engine';
import type { Device, RenderPass, Texture } from '@luma.gl/core';
import { GlobeViewport, type RenderViewport, type Viewport } from '../../engine';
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
  tileCenter,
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

type RasterTileImage = HTMLImageElement | ImageBitmap | { width: number; height: number; pixels: Uint8Array };

export interface RasterTileOptions extends BaseLayerOptions {
  /** XYZ tile URL template, an array of templates, or a custom image loader. */
  data: string | string[] | TileLoader<RasterTileImage>;
  /** Minimum zoom of the tile source, defaults to 0 */
  minTileZoom?: number;
  /** Maximum zoom of the tile source, defaults to 20 */
  maxTileZoom?: number;
  /** Tile cache limit (number of tiles), defaults to 128 */
  maxCacheSize?: number;
  /** Source tile matrix: 'mercator' (default) or 'geodetic' (2x1 root grid, north-origin linear latitude, globe and Cartesian). */
  tileScheme?: 'mercator' | 'geodetic';
}

/**
 * Raster tile layer: computes visible XYZ tiles from the viewport, loads them async on demand (LRU cache),
 * and draws one textured quad per tile.
 */
export class RasterTileLayer implements Layer {
  readonly id: string;
  readonly visible: boolean;
  readonly pickable = false;
  private readonly tileData: RasterTileOptions['data'];
  private readonly minZoom: number;
  private readonly maxZoom: number;
  private readonly opacity: number;
  private readonly cacheSize: number;
  private readonly geodetic: boolean;
  private readonly source: TileSource<RasterTileImage | null>;
  private preloadIds: string[] = [];
  private preparedFlight?: 'waiting' | 'playing';
  /** Next retry timestamp for failed tiles (backoff for rate-limited sources returning 429) */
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
    this.cacheSize = options.maxCacheSize ?? 128;
    this.geodetic = options.tileScheme === 'geodetic';
    this.source = new TileSource({
      maxCacheSize: this.cacheSize,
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

  /** Warm destination tiles at full resolution and the flight corridor one level lower. */
  preload(viewports: readonly RenderViewport[]): void {
    this.preparedFlight = viewports.some((view) => view instanceof GlobeViewport && view.isFlying) ? 'waiting' : undefined;
    const destination = new Set<string>();
    const corridor = new Map<number, Set<string>>();
    viewports.forEach((view, index) => {
      if (Math.max(0, view.zoom) < this.minZoom) return;
      const isDestination = index === viewports.length - 1;
      const tiles = visibleRasterTiles(view, this.maxZoom, this.geodetic).map((tile) => {
        const [x, y] = view.project(tileCenter(tile, this.geodetic));
        const distance = (x - view.width / 2) ** 2 + (y - view.height / 2) ** 2;
        return { tile, distance };
      }).sort((a, b) => a.distance - b.distance);
      for (const { tile } of tiles) {
        if (isDestination) {
          destination.add(tileId(sourceTile(tile, this.geodetic)));
        } else {
          const z = Math.max(Math.min(Math.floor(this.minZoom), tile.z), tile.z - 1);
          const ids = corridor.get(z) ?? new Set<string>();
          ids.add(tileId(sourceTile(ancestorTile(tile, z), this.geodetic)));
          corridor.set(z, ids);
        }
      }
    });
    // Spread the first requests across the corridor and the landing view.
    const route = [...corridor.values()].map((ids) => [...ids]);
    const landing = [...destination];
    const ids = new Set<string>();
    const groups = [landing, ...route];
    const limit = Math.max(...groups.map((group) => group.length));
    for (let index = 0; index < limit; index++) {
      for (const group of groups) {
        if (group[index]) ids.add(group[index]);
      }
    }
    this.preloadIds = [...ids].filter((id) => !this.source.has(id)).slice(0, Math.floor(this.cacheSize / 2));
    this.invalidate();
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const device = this.device;
    if (!device) return;
    const vp = viewport as RenderViewport;
    const globe = vp.projection === 'globe';
    const tiles = Math.max(0, vp.zoom) < this.minZoom ? [] : visibleRasterTiles(vp, this.maxZoom, this.geodetic);
    const sources = tiles.map((tile) => sourceTile(tile, this.geodetic));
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
    this.preloadIds = this.preloadIds.filter((id) => !this.source.has(id));
    this.source.setVisible(new Set([...visible, ...this.preloadIds]));
    // During a prepared globe flight the corridor tiles cover transient views. Loading every
    // visible tile at full resolution would compete with the prepared route on each frame.
    if (this.preparedFlight && vp instanceof GlobeViewport && vp.isFlying) {
      this.preparedFlight = 'playing';
    } else {
      if (this.preparedFlight === 'playing') this.preparedFlight = undefined;
      for (const tile of sources) requested.add(tileId(tile));
    }
    const now = Date.now();
    for (const id of requested) {
      if (now >= (this.retryAt.get(id) ?? 0)) this.source.ensure(id);
    }
    for (const id of this.preloadIds) {
      if (now >= (this.retryAt.get(id) ?? 0)) this.source.ensure(id, 8);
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

  /** Raster basemap; no features to pick. */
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
    this.preloadIds = [];
    this.preparedFlight = undefined;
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

  /** Draws only one texture per location; missing tiles fall back to the corresponding region of a loaded ancestor tile. */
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
      const quad = buildTileQuad(tile, globe, sourceZoom, this.geodetic);
      const model = createTexturedQuadModel(device, resources, `${this.id}-${id}`, quad, texture, RASTER_TILE_VERTEX);
      return { model, resources };
    } catch (error) {
      resources.destroy();
      throw error;
    }
  }

}
