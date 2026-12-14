import type { RenderPass } from '@luma.gl/core';
import type { RenderViewport, Viewport } from '../../engine';
import { tableFromGeoJSON, TileSource, type DataTable, type Feature, type TileLoader } from '../../source';
import { getProperties } from '../../utils';
import type { Layer, LayerContext, PickInfo, PickableLayerOptions } from '../layer';
import { LineLayer } from '../line';
import { PointLayer } from '../point';
import { PolygonLayer } from '../polygon';
import {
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

interface ChildLayer {
  layer: PointLayer | LineLayer | PolygonLayer;
  data: DataTable;
  offset: number;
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
  private readonly source: TileSource<MvtFeatureGroups | null>;
  private readonly children: ChildLayer[] = [];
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
    this.source = new TileSource({
      maxCacheSize: options.maxCacheSize ?? 64,
      cancelInvisibleRequests: true,
      load: (id, signal) => this.loadTile(id, signal),
      invalidate: () => this.context?.invalidate(),
      onError: (id, error) => console.warn('[l7] MVT 瓦片加载失败:', id, error),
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
    this.source.setVisible(tiles.map(tileId));
    for (const tile of tiles) this.source.ensure(tileId(tile));
    const key = tiles.map((tile) => `${tileId(tile)}:${this.source.has(tileId(tile)) ? 1 : 0}`).join('|');
    if (key !== this.lastKey) {
      this.lastKey = key;
      this.syncChildren({ ...context, viewport }, tiles);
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
    this.destroyChildren();
    this.lastKey = '';
    this.context = null;
  }

  private async loadTile(id: string, signal: AbortSignal): Promise<MvtFeatureGroups | null> {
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
    if (bytes === null) return null;
    return decodeMvtTile(bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes), tile, this.sourceLayers);
  }

  private syncChildren(context: LayerContext, tiles: Tile[]): void {
    const groups: MvtFeatureGroups = { points: [], lines: [], polygons: [] };
    for (const tile of tiles) {
      const value = this.source.get(tileId(tile));
      if (!value) continue;
      groups.points.push(...value.points);
      groups.lines.push(...value.lines);
      groups.polygons.push(...value.polygons);
    }
    this.destroyChildren();
    let offset = 0;
    offset = this.addPolygonChild(context, groups.polygons, offset);
    offset = this.addLineChild(context, groups.lines, offset);
    this.addPointChild(context, groups.points, offset);
  }

  private addPolygonChild(context: LayerContext, features: Feature[], offset: number): number {
    if (features.length === 0) return offset;
    const data = tableFromGeoJSON({ type: 'FeatureCollection', features });
    const layer = new PolygonLayer(data, {
      id: `${this.id}-polygons`,
      pickable: this.pickable,
      fill: this.options.polygonFill ?? '#6f8faf',
    });
    layer.build(context);
    this.children.push({ layer, data, offset });
    return offset + data.length;
  }

  private addLineChild(context: LayerContext, features: Feature[], offset: number): number {
    if (features.length === 0) return offset;
    const data = tableFromGeoJSON({ type: 'FeatureCollection', features });
    const layer = new LineLayer(data, {
      id: `${this.id}-lines`,
      pickable: this.pickable,
      strokeWidth: this.options.lineStrokeWidth ?? 1,
      stroke: this.options.lineStroke ?? '#667788',
    });
    layer.build(context);
    this.children.push({ layer, data, offset });
    return offset + data.length;
  }

  private addPointChild(context: LayerContext, features: Feature[], offset: number): void {
    if (features.length === 0) return;
    const data = tableFromGeoJSON({ type: 'FeatureCollection', features });
    const layer = new PointLayer(data, {
      id: `${this.id}-points`,
      pickable: this.pickable,
      radius: this.options.pointRadius ?? 3,
      fill: this.options.pointFill ?? '#3873d9',
    });
    layer.build(context);
    this.children.push({ layer, data, offset });
  }

  private destroyChildren(): void {
    for (const child of this.children) child.layer.destroy();
    this.children.length = 0;
  }

}
