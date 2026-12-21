import type { Device, RenderPass } from '@luma.gl/core';
import type { Model } from '@luma.gl/engine';
import { lngLatToWorld, MAX_LATITUDE } from '@math.gl/geospatial/web-mercator';
import { GlobeViewport, WebMercatorViewport, type Viewport } from '../../engine';
import { FrameScheduler } from '../../runtime/frame-scheduler';
import { TileSource } from '../../source';
import { parseColor } from '../../utils/color';
import type { BaseLayerOptions, Layer, LayerContext } from '../layer';
import { loadImage, resolveLayerId, resolveOpacity, resolveVisible, type ColorValue } from '../utils';
import { ResourceTracker } from '../utils/resource-tracker';
import { createTerrainModel, drawTerrainModel } from '../utils/terrain-model';
import { buildTerrainTileMesh, sampleTerrarium, selectTerrainTiles, terrainHeight, terrainTileMatrix, terrainTileOrigin } from '../utils/terrain-tile';
import { ancestorTile, sourceTile, tileFromId, tileId, visibleRasterTiles, visibleTiles, type Tile } from '../utils/tile';

const MAX_MODELS = 128;
const UPLOADS_PER_FRAME = 3;
const OVERVIEW_ZOOM_OFFSET = 6;

export interface TerrainTileOptions extends BaseLayerOptions {
  /** Terrarium PNG XYZ URL template. */
  data: string;
  /** Optional imagery XYZ URL template, using the same tile coordinates as the DEM. */
  image?: string;
  /** Highest available level shared by both sources. Defaults to 15. */
  maxTileZoom?: number;
  elevationScale?: number;
  /** Use the terrain under the camera center as this layer's vertical reference. */
  centerOnTerrain?: boolean;
  /** Disable depth writes when this terrain should sit beneath map overlays. Defaults to true. */
  depthWrite?: boolean;
  fill?: ColorValue;
}

interface TerrainTileData {
  elevations: Float32Array;
  image?: HTMLImageElement;
}

export class TerrainTileLayer implements Layer {
  readonly id: string;
  readonly visible: boolean;
  readonly pickable = false;
  private readonly color: [number, number, number, number];
  private readonly source: TileSource<TerrainTileData>;
  private readonly models = new Map<string, { model: Model; resources: ResourceTracker; elevations: Float32Array }>();
  private readonly retries = new Map<string, ReturnType<typeof setTimeout>>();
  private readonly requests = new Set<string>();
  private tileKey = '';
  private displayed: Tile[] = [];
  private underlays = new Set<string>();
  private elevationScale: number;
  private viewport: WebMercatorViewport | null = null;
  private referenceElevation = 0;
  private renderedScale = 0;
  private selectionDirty = true;
  private context: LayerContext | null = null;
  private demContext: CanvasRenderingContext2D | null = null;
  private uploadFrame: FrameScheduler | null = null;

  constructor(private readonly options: TerrainTileOptions) {
    this.id = resolveLayerId(options, 'terrain-tile-layer');
    this.visible = resolveVisible(options);
    this.elevationScale = options.elevationScale ?? 1;
    const [r, g, b, a] = parseColor(options.fill ?? '#6c9f5d');
    this.color = [r, g, b, a * resolveOpacity(options)];
    this.source = new TileSource({
      maxCacheSize: 128,
      maxConcurrentRequests: 8,
      cancelInvisibleRequests: true,
      load: (id, signal) => this.loadTile(tileFromId(id), signal),
      invalidate: () => this.context?.invalidate(),
      onError: (id) => {
        this.retries.set(id, setTimeout(() => {
          this.retries.delete(id);
          this.context?.invalidate();
        }, 5000));
      },
    });
  }

  build(context: LayerContext): void {
    this.context = context;
    this.uploadFrame = new FrameScheduler(() => {
      this.prepareModels(context.device);
      context.invalidate();
    });
  }

  setElevationScale(scale: number): void {
    if (scale === this.elevationScale) return;
    this.elevationScale = scale;
    this.context?.invalidate();
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    if (!this.context) return;
    const globe = viewport instanceof GlobeViewport ? viewport : undefined;
    this.viewport = viewport instanceof WebMercatorViewport ? viewport : null;
    const mercator = this.viewport ?? globe?.mercator;
    // The imagery has 256 px per tile, while the camera zoom uses a 512 px world.
    const maxZoom = this.options.maxTileZoom ?? 15;
    const tiles = globe ? visibleRasterTiles(globe, maxZoom)
      : mercator ? visibleTiles(mercator, maxZoom, true, 96, 1) : [];
    const isFlying = globe?.isFlying ?? false;
    const key = `${isFlying}:${tiles.map(tileId).join('|')}`;
    if (key !== this.tileKey) {
      const centerWorld = mercator?.centerWorld ?? (globe && lngLatToWorld(globe.unproject(globe.centerPixel)));
      this.updateRequests(tiles, key, centerWorld, isFlying);
    }
    if (!globe && !mercator) return;
    for (const id of this.requests) {
      if (!this.models.has(id) && !this.retries.has(id)) this.source.ensure(id);
    }
    for (const id of this.requests) {
      if (this.models.has(id) || !this.source.has(id)) continue;
      this.uploadFrame?.invalidate();
      break;
    }
    if (this.selectionDirty) {
      const selection = selectTerrainTiles(tiles, (id) => this.models.has(tileId(sourceTile(tileFromId(id)))));
      this.displayed = selection.tiles;
      this.underlays = selection.underlays;
      this.selectionDirty = false;
      for (const tile of this.displayed) {
        const id = tileId(sourceTile(tile));
        const entry = this.models.get(id)!;
        this.models.delete(id);
        this.models.set(id, entry);
      }
    }
    const referenceElevation = mercator && this.options.centerOnTerrain && this.elevationScale !== 0
      ? this.elevationAtWorld(mercator.centerWorld[0], mercator.centerWorld[1]) ?? 0 : 0;
    this.referenceElevation = referenceElevation;
    this.renderedScale = this.elevationScale;
    const lighting = Math.min(1, Math.abs(this.elevationScale));
    const projection = mercator && this.options.centerOnTerrain && lighting > 0
      ? mercator.terrainViewProjectionMatrix() : mercator?.viewProjectionMatrix;
    for (const tile of this.displayed) {
      const { model } = this.models.get(tileId(sourceTile(tile)))!;
      drawTerrainModel(model, renderPass, viewport, this.elevationScale, this.color, Boolean(this.options.image),
        referenceElevation, lighting, {
          origin: terrainTileOrigin(tile),
          matrix: projection && terrainTileMatrix(projection, tile),
        }, this.underlays.has(tileId(tile)) ? false : undefined);
    }
    if (this.models.size > MAX_MODELS) {
      const drawn = new Set(this.displayed.map((tile) => tileId(sourceTile(tile))));
      for (const [id, entry] of this.models) {
        if (this.models.size <= MAX_MODELS) break;
        if (this.requests.has(id) || drawn.has(id)) continue;
        entry.resources.destroy();
        this.models.delete(id);
      }
    }
  }

  /** Sample unscaled DEM meters from the currently rendered terrain, if available. */
  queryElevation([longitude, latitude]: [number, number]): number | null {
    const [x, y] = lngLatToWorld([longitude, Math.max(-MAX_LATITUDE, Math.min(MAX_LATITUDE, latitude))]);
    return this.elevationAtWorld(x, y, true);
  }

  /** CSS pixel coordinates of an anchor above the currently drawn terrain. */
  projectOnTerrain(coordinates: [number, number], offset = 0): [number, number] | null {
    if (!this.viewport) return null;
    const height = this.queryElevation(coordinates);
    if (height === null) return null;
    const elevation = (height - this.referenceElevation) * this.renderedScale + offset;
    const [x, y] = this.viewport.project(coordinates, elevation);
    return [x / this.viewport.dpr, y / this.viewport.dpr];
  }

  private elevationAtWorld(x: number, y: number, wrap = false): number | null {
    for (let index = this.displayed.length - 1; index >= 0; index--) {
      const tile = this.displayed[index];
      const n = 2 ** tile.z;
      const column = x * n / 512;
      const u = column - tile.x + (wrap ? Math.round((tile.x + 0.5 - column) / n) * n : 0);
      const v = (1 - y / 512) * n - tile.y;
      if (u < 0 || u > 1 || v < 0 || v > 1) continue;
      return terrainHeight(this.models.get(tileId(sourceTile(tile)))!.elevations, u, v);
    }
    return null;
  }

  pick(): null {
    return null;
  }

  destroy(): void {
    this.viewport = null;
    this.context = null;
    this.demContext = null;
    this.uploadFrame?.destroy();
    this.uploadFrame = null;
    this.requests.clear();
    this.tileKey = '';
    this.displayed = [];
    this.underlays.clear();
    this.selectionDirty = true;
    this.source.clear();
    for (const timer of this.retries.values()) clearTimeout(timer);
    this.retries.clear();
    for (const { resources } of this.models.values()) resources.destroy();
    this.models.clear();
  }

  private updateRequests(tiles: Tile[], key: string, centerWorld: number[] | undefined, isFlying: boolean): void {
    this.tileKey = key;
    this.selectionDirty = true;
    this.requests.clear();
    // Load global coverage first, then progressively finer tiles for this view.
    const zoom = tiles[0]?.z ?? 0;
    if (centerWorld) {
      const centerX = centerWorld[0] * 2 ** zoom / 512;
      const centerY = (1 - centerWorld[1] / 512) * 2 ** zoom;
      const distance = ({ x, y }: Tile): number => (x + 0.5 - centerX) ** 2 + (y + 0.5 - centerY) ** 2;
      tiles.sort((a, b) => distance(a) - distance(b));
    }
    // Prefetch a coarse overview so zooming out can keep terrain on screen while
    // the new detail level loads. During a flight, retain loaded detail and only
    // request coarser tiles along the route.
    const levels = isFlying
      ? [0, Math.max(0, zoom - OVERVIEW_ZOOM_OFFSET), Math.max(0, zoom - 3)]
      : [0, Math.max(0, zoom - OVERVIEW_ZOOM_OFFSET), Math.max(0, zoom - 3), Math.max(0, zoom - 1), zoom];
    for (const level of new Set(levels)) {
      for (const tile of tiles) {
        const candidate = ancestorTile(tile, level);
        this.requests.add(tileId(sourceTile(candidate)));
      }
    }
    this.source.setVisible(this.requests);
    for (const [id, timer] of this.retries) {
      if (this.requests.has(id)) continue;
      clearTimeout(timer);
      this.retries.delete(id);
    }
  }

  private async loadTile(tile: Tile, signal: AbortSignal): Promise<TerrainTileData> {
    const url = (template: string): string => template.replace('{z}', String(tile.z))
      .replace('{x}', String(tile.x)).replace('{y}', String(tile.y));
    const controller = new AbortController();
    const abort = () => controller.abort();
    signal.addEventListener('abort', abort, { once: true });
    try {
      const [dem, image] = await Promise.all([
        loadImage(url(this.options.data), controller.signal),
        this.options.image ? loadImage(url(this.options.image), controller.signal) : undefined,
      ]);
      signal.throwIfAborted();
      const context = this.demContext ??= document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
      const { naturalWidth: width, naturalHeight: height } = dem;
      if (context.canvas.width !== width) context.canvas.width = width;
      if (context.canvas.height !== height) context.canvas.height = height;
      context.clearRect(0, 0, width, height);
      context.drawImage(dem, 0, 0);
      return { elevations: sampleTerrarium(context.getImageData(0, 0, width, height)), image };
    } finally {
      signal.removeEventListener('abort', abort);
      controller.abort();
    }
  }

  private prepareModels(device: Device): void {
    let uploads = 0;
    for (const id of this.requests) {
      if (this.models.has(id) || !this.source.has(id)) continue;
      if (uploads === UPLOADS_PER_FRAME) break;
      const data = this.source.get(id)!;
      const resources = new ResourceTracker();
      try {
        const mesh = buildTerrainTileMesh(tileFromId(id), data.elevations);
        const model = createTerrainModel(device, resources, `${this.id}-${id}`, mesh, data.image, this.options.depthWrite);
        this.models.set(id, { model, resources, elevations: data.elevations });
        this.selectionDirty = true;
        uploads++;
      } catch (error) {
        resources.destroy();
        throw error;
      }
    }
  }
}
