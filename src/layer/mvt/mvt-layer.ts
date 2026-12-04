import type { Device, RenderPass } from '@luma.gl/core';
import type { Viewport, WebMercatorViewport } from '../../engine';
import { tableFromGeoJSON, type DataTable, type Feature } from '../../source';
import { getProperties } from '../../utils';
import type { Layer, PickInfo, PickableLayerOptions } from '../layer';
import { LineLayer } from '../line';
import { PointLayer } from '../point';
import { PolygonLayer } from '../polygon';
import { tileId, visibleTiles, type Tile } from '../raster-tile/tile';
import {
  decodeMvtTile,
  resolveLayerId,
  resolvePickable,
  resolveVisible,
  type AccessorValue,
  type ColorValue,
  type MvtFeatureGroups,
} from '../utils';

interface ChildLayer {
  layer: PointLayer | LineLayer | PolygonLayer;
  data: DataTable;
  offset: number;
}

export interface MvtOptions extends PickableLayerOptions {
  /** XYZ MVT PBF URL 模板。 */
  data: string;
  /** 只渲染指定 source-layer；默认渲染全部。 */
  sourceLayer?: string | string[];
  minZoom?: number;
  maxZoom?: number;
  maxCacheSize?: number;
  getPointRadius?: AccessorValue<number>;
  getPointColor?: AccessorValue<ColorValue>;
  getLineWidth?: AccessorValue<number>;
  getLineColor?: AccessorValue<ColorValue>;
  getFillColor?: AccessorValue<ColorValue>;
}

/** MVT 矢量瓦片图层：解码后按点/线/面复用现有渲染实现。 */
export class MvtLayer implements Layer {
  readonly id: string;
  readonly visible: boolean;
  readonly pickable: boolean;
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
  needsRedraw?: boolean;
  private readonly template: string;
  private readonly sourceLayers?: string[];
  private readonly minZoom: number;
  private readonly maxZoom: number;
  private readonly maxCacheSize: number;
  private readonly options: MvtOptions;
  private readonly cache = new Map<string, MvtFeatureGroups>();
  private readonly inflight = new Map<string, AbortController>();
  private readonly children: ChildLayer[] = [];
  private visibleIds = new Set<string>();
  private device: Device | null = null;
  private lastKey = '';
  private destroyed = false;

  constructor(options: MvtOptions) {
    this.id = resolveLayerId(options, 'mvt-layer');
    this.visible = resolveVisible(options);
    this.pickable = resolvePickable(options);
    this.onHover = options.onHover;
    this.onClick = options.onClick;
    this.template = options.data;
    this.sourceLayers = options.sourceLayer
      ? Array.isArray(options.sourceLayer)
        ? options.sourceLayer
        : [options.sourceLayer]
      : undefined;
    this.minZoom = options.minZoom ?? 0;
    this.maxZoom = options.maxZoom ?? 20;
    this.maxCacheSize = options.maxCacheSize ?? 64;
    this.options = options;
  }

  build(device: Device): void {
    this.device = device;
    this.destroyed = false;
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const device = this.device;
    if (!device) return;
    const vp = viewport as WebMercatorViewport;
    const tiles = vp.zoom < this.minZoom ? [] : visibleTiles(vp, this.maxZoom);
    this.visibleIds = new Set(tiles.map(tileId));
    for (const [id, controller] of this.inflight) {
      if (!this.visibleIds.has(id)) {
        controller.abort();
        this.inflight.delete(id);
      }
    }
    for (const tile of tiles) this.ensureTile(tile);
    const key = tiles.map((tile) => `${tileId(tile)}:${this.cache.has(tileId(tile)) ? 1 : 0}`).join('|');
    if (key !== this.lastKey) {
      this.lastKey = key;
      this.syncChildren(device, tiles);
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
    this.destroyed = true;
    for (const controller of this.inflight.values()) controller.abort();
    this.inflight.clear();
    this.destroyChildren();
    this.cache.clear();
    this.visibleIds.clear();
    this.device = null;
    this.needsRedraw = false;
  }

  private ensureTile(tile: Tile): void {
    const id = tileId(tile);
    if (this.cache.has(id) || this.inflight.has(id)) return;
    const controller = new AbortController();
    this.inflight.set(id, controller);
    const url = this.template
      .replace('{z}', String(tile.z))
      .replace('{x}', String(tile.x))
      .replace('{y}', String(tile.y));
    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
        return response.arrayBuffer();
      })
      .then((buffer) => {
        if (this.destroyed) return;
        this.cache.delete(id);
        this.cache.set(id, decodeMvtTile(new Uint8Array(buffer), tile, this.sourceLayers));
        this.evictCache();
        this.needsRedraw = true;
      })
      .catch((error: unknown) => {
        if (this.destroyed || (error instanceof DOMException && error.name === 'AbortError')) return;
        console.warn('[l7] MVT 瓦片加载失败:', id, error);
      })
      .finally(() => this.inflight.delete(id));
  }

  private syncChildren(device: Device, tiles: Tile[]): void {
    const groups: MvtFeatureGroups = { points: [], lines: [], polygons: [] };
    for (const tile of tiles) {
      const value = this.getCachedTile(tileId(tile));
      if (!value) continue;
      groups.points.push(...value.points);
      groups.lines.push(...value.lines);
      groups.polygons.push(...value.polygons);
    }
    this.destroyChildren();
    let offset = 0;
    offset = this.addPolygonChild(device, groups.polygons, offset);
    offset = this.addLineChild(device, groups.lines, offset);
    this.addPointChild(device, groups.points, offset);
    this.evictCache();
  }

  private addPolygonChild(device: Device, features: Feature[], offset: number): number {
    if (features.length === 0) return offset;
    const data = tableFromGeoJSON({ type: 'FeatureCollection', features });
    const layer = new PolygonLayer(data, {
      id: `${this.id}-polygons`,
      pickable: this.pickable,
      getFillColor: this.options.getFillColor ?? '#6f8faf',
    });
    layer.build(device);
    this.children.push({ layer, data, offset });
    return offset + data.length;
  }

  private addLineChild(device: Device, features: Feature[], offset: number): number {
    if (features.length === 0) return offset;
    const data = tableFromGeoJSON({ type: 'FeatureCollection', features });
    const layer = new LineLayer(data, {
      id: `${this.id}-lines`,
      pickable: this.pickable,
      getWidth: this.options.getLineWidth ?? 1,
      getColor: this.options.getLineColor ?? '#667788',
    });
    layer.build(device);
    this.children.push({ layer, data, offset });
    return offset + data.length;
  }

  private addPointChild(device: Device, features: Feature[], offset: number): void {
    if (features.length === 0) return;
    const data = tableFromGeoJSON({ type: 'FeatureCollection', features });
    const layer = new PointLayer(data, {
      id: `${this.id}-points`,
      pickable: this.pickable,
      getRadius: this.options.getPointRadius ?? 3,
      getFillColor: this.options.getPointColor ?? '#3873d9',
    });
    layer.build(device);
    this.children.push({ layer, data, offset });
  }

  private destroyChildren(): void {
    for (const child of this.children) child.layer.destroy();
    this.children.length = 0;
  }

  private getCachedTile(id: string): MvtFeatureGroups | undefined {
    const value = this.cache.get(id);
    if (!value) return undefined;
    this.cache.delete(id);
    this.cache.set(id, value);
    return value;
  }

  private evictCache(): void {
    while (this.cache.size > this.maxCacheSize) {
      const oldest = [...this.cache.keys()].find((id) => !this.visibleIds.has(id));
      if (!oldest) return;
      this.cache.delete(oldest);
    }
  }
}
