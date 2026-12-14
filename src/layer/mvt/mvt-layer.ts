import type { RenderPass } from '@luma.gl/core';
import type { RenderViewport, Viewport } from '../../engine';
import { tableFromGeoJSON, TileSource, type DataTable, type TileLoader } from '../../source';
import { getProperties } from '../../utils';
import type { Layer, LayerContext, PickInfo, PickableLayerOptions } from '../layer';
import { LineLayer } from '../line';
import { PointLayer } from '../point';
import { PolygonLayer } from '../polygon';
import {
  ancestorTile,
  decodeMvtTile,
  resolveLayerId,
  resolvePickable,
  resolveVisible,
  tileFromId,
  tileId,
  visibleTiles,
  type AccessorValue,
  type ColorValue,
  type MvtFeatureGroups,
  type Tile,
} from '../utils';

const RETRY_DELAY_MS = 5000;

interface ChildLayer {
  layer: PointLayer | LineLayer | PolygonLayer;
  data: DataTable;
  offset: number;
  order: number;
}

export interface MvtOptions extends PickableLayerOptions {
  /** XYZ MVT PBF URL template or a loader returning PBF bytes. */
  data: string | TileLoader<ArrayBuffer | Uint8Array>;
  /** 只渲染指定 source-layer；默认渲染全部。 */
  sourceLayer?: string | string[];
  minTileZoom?: number;
  maxTileZoom?: number;
  maxCacheSize?: number;
  pointRadius?: AccessorValue<number>;
  pointFill?: AccessorValue<ColorValue>;
  lineStrokeWidth?: AccessorValue<number>;
  lineStroke?: AccessorValue<ColorValue>;
  polygonFill?: AccessorValue<ColorValue>;
}

/** MVT 矢量瓦片图层：解码后按点/线/面复用现有渲染实现。 */
export class MvtLayer implements Layer {
  readonly id: string;
  readonly visible: boolean;
  readonly pickable: boolean;
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
  private readonly tileData: MvtOptions['data'];
  private readonly sourceLayers?: string[];
  private readonly minZoom: number;
  private readonly maxZoom: number;
  private readonly options: MvtOptions;
  private readonly source: TileSource<MvtFeatureGroups>;
  private readonly retries = new Map<string, ReturnType<typeof setTimeout>>();
  private children: ChildLayer[] = [];
  private readonly tileChildren = new Map<string, ChildLayer[]>();
  private displayed: Tile[] = [];
  private readonly batchStyles: boolean;
  private context: LayerContext | null = null;
  private lastKey = '';

  constructor(options: MvtOptions) {
    this.id = resolveLayerId(options, 'mvt-layer');
    this.visible = resolveVisible(options);
    this.pickable = resolvePickable(options);
    this.onHover = options.onHover;
    this.onClick = options.onClick;
    this.tileData = options.data;
    this.sourceLayers = options.sourceLayer
      ? Array.isArray(options.sourceLayer)
        ? options.sourceLayer
        : [options.sourceLayer]
      : undefined;
    this.minZoom = options.minTileZoom ?? 0;
    this.maxZoom = options.maxTileZoom ?? 20;
    this.options = options;
    const styles = [options.pointRadius, options.pointFill, options.lineStrokeWidth, options.lineStroke, options.polygonFill];
    this.batchStyles = styles.some((style) =>
      typeof style === 'function' || (typeof style === 'object' && 'field' in style),
    );
    this.source = new TileSource({
      maxCacheSize: options.maxCacheSize ?? 64,
      cancelInvisibleRequests: true,
      load: (id, signal) => this.loadTile(id, signal),
      invalidate: () => this.context?.invalidate(),
      onError: (id, error) => this.onTileError(id, error),
    });
  }

  build(context: LayerContext): void {
    this.context = context;
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const context = this.context;
    if (!context) return;
    const vp = viewport as RenderViewport;
    const tiles = Math.max(0, vp.zoom) < this.minZoom ? [] : visibleTiles(vp, this.maxZoom);
    const requested = new Set(tiles.map(tileId));
    const displayed = this.selectTiles(tiles);
    this.source.setVisible([...requested, ...displayed.map(tileId)]);
    for (const [id, timer] of this.retries) {
      if (requested.has(id)) continue;
      clearTimeout(timer);
      this.retries.delete(id);
    }
    for (const id of requested) {
      if (!this.retries.has(id)) this.source.ensure(id);
    }
    const key = displayed.map(tileId).join('|');
    if (key !== this.lastKey) {
      this.syncChildren({ ...context, viewport }, displayed);
      this.displayed = displayed;
      this.lastKey = key;
    }
    for (const child of this.children) child.layer.draw(renderPass, viewport);
  }

  pick(pixel: [number, number], viewport: Viewport): number | null {
    for (let index = this.children.length - 1; index >= 0; index--) {
      const child = this.children[index];
      const feature = child.layer.pick(pixel, viewport);
      if (feature !== null) return child.offset + feature;
    }
    return null;
  }

  getFeatureProperties(index: number): Record<string, unknown> | null {
    for (const child of this.children) {
      if (index >= child.offset && index < child.offset + child.data.length) {
        return getProperties(child.data, index - child.offset);
      }
    }
    return null;
  }

  destroy(): void {
    this.source.clear();
    for (const timer of this.retries.values()) clearTimeout(timer);
    this.retries.clear();
    for (const child of this.children) child.layer.destroy();
    this.children = [];
    this.tileChildren.clear();
    this.displayed = [];
    this.lastKey = '';
    this.context = null;
  }

  private onTileError(id: string, error: unknown): void {
    clearTimeout(this.retries.get(id));
    this.retries.set(id, setTimeout(() => {
      this.retries.delete(id);
      this.context?.invalidate();
    }, RETRY_DELAY_MS));
    console.warn('[l7] MVT 瓦片加载失败:', id, error);
  }

  private async loadTile(id: string, signal: AbortSignal): Promise<MvtFeatureGroups> {
    const tile = tileFromId(id);
    const data = this.tileData;
    let bytes: ArrayBuffer | Uint8Array | null;
    if (typeof data === 'function') {
      bytes = await data(tile, signal);
    } else {
      const url = data.replace('{z}', String(tile.z)).replace('{x}', String(tile.x)).replace('{y}', String(tile.y));
      const response = await fetch(url, { signal });
      if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
      bytes = await response.arrayBuffer();
    }
    signal.throwIfAborted();
    if (bytes === null) return { points: [], lines: [], polygons: [] };
    return decodeMvtTile(bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes), tile, this.sourceLayers);
  }

  private selectTiles(tiles: Tile[]): Tile[] {
    const selected = new Map<string, Tile>();
    const minZoom = Math.max(0, Math.floor(this.minZoom));
    for (const target of tiles) {
      let tile = target;
      while (tile.z > minZoom && !this.source.has(tileId(tile))) {
        tile = ancestorTile(tile, tile.z - 1);
      }
      const id = tileId(tile);
      if (this.source.has(id)) {
        selected.set(id, tile);
      } else {
        // During zoom-out, retain the previously drawn children until their parent loads.
        for (const previous of this.displayed) {
          if (previous.z > target.z && tileId(ancestorTile(previous, target.z)) === tileId(target)) {
            selected.set(tileId(previous), previous);
          }
        }
      }
    }
    return [...selected.values()].filter((tile) => {
      while (tile.z > minZoom) {
        tile = ancestorTile(tile, tile.z - 1);
        if (selected.has(tileId(tile))) return false;
      }
      return true;
    });
  }

  private syncChildren(context: LayerContext, tiles: Tile[]): void {
    if (this.batchStyles) {
      // Keep one dataset for feature indexes and automatic scale domains.
      const groups: MvtFeatureGroups = { points: [], lines: [], polygons: [] };
      for (const tile of tiles) {
        const value = this.source.get(tileId(tile))!;
        groups.points.push(...value.points);
        groups.lines.push(...value.lines);
        groups.polygons.push(...value.polygons);
      }
      for (const child of this.children) child.layer.destroy();
      this.children = this.buildChildren(context, groups, this.id);
    } else {
      const ids = new Set(tiles.map(tileId));
      for (const [id, children] of this.tileChildren) {
        if (ids.has(id)) continue;
        for (const child of children) child.layer.destroy();
        this.tileChildren.delete(id);
      }
      this.children = tiles.flatMap((tile) => {
        const id = tileId(tile);
        let children = this.tileChildren.get(id);
        if (!children) {
          children = this.buildChildren(context, this.source.get(id)!, `${this.id}-${id}`);
          this.tileChildren.set(id, children);
        }
        return children;
      }).sort((a, b) => a.order - b.order);
    }
    let offset = 0;
    for (const child of this.children) {
      child.offset = offset;
      offset += child.data.length;
    }
  }

  private buildChildren(context: LayerContext, groups: MvtFeatureGroups, id: string): ChildLayer[] {
    const children: ChildLayer[] = [];
    const { opacity } = this.options;
    const options = { opacity, pickable: this.pickable };
    const { polygons, lines, points } = groups;
    if (polygons.length) {
      const data = tableFromGeoJSON({ type: 'FeatureCollection', features: polygons });
      const layer = new PolygonLayer(data, {
        ...options, id: `${id}-polygons`, fill: this.options.polygonFill ?? '#6f8faf',
      });
      children.push({ layer, data, offset: 0, order: 0 });
    }
    if (lines.length) {
      const data = tableFromGeoJSON({ type: 'FeatureCollection', features: lines });
      const layer = new LineLayer(data, {
        ...options, id: `${id}-lines`, strokeWidth: this.options.lineStrokeWidth ?? 1,
        stroke: this.options.lineStroke ?? '#667788',
      });
      children.push({ layer, data, offset: 0, order: 1 });
    }
    if (points.length) {
      const data = tableFromGeoJSON({ type: 'FeatureCollection', features: points });
      const layer = new PointLayer(data, {
        ...options, id: `${id}-points`, radius: this.options.pointRadius ?? 3,
        fill: this.options.pointFill ?? '#3873d9',
      });
      children.push({ layer, data, offset: 0, order: 2 });
    }
    try {
      for (const child of children) child.layer.build(context);
    } catch (error) {
      for (const child of children) child.layer.destroy();
      throw error;
    }
    return children;
  }
}
