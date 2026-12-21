import type { RenderPass } from '@luma.gl/core';
import type { RenderViewport, Viewport } from '../../engine';
import { tableFromGeoJSON, TileSource, type DataTable, type FeatureId, type TileLoader } from '../../source';
import { assert, getProperties } from '../../utils';
import type { FeatureHighlight, FeatureState, Layer, LayerContext, PickInfo, PickableLayerOptions } from '../layer';
import { LineLayer, type LineOptions } from '../line';
import { PointLayer, type PointOptions } from '../point';
import { PolygonLayer, type PolygonOptions } from '../polygon';
import {
  ancestorTile,
  decodeMvtTile,
  resolveLayerId,
  resolvePickable,
  resolveVisible,
  tileFromId,
  tileId,
  visibleTiles,
  type MvtFeatureGroups,
  type Tile,
} from '../utils';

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
  /** Select features by their source properties before decoding geometry. */
  filter?: (properties: Readonly<Record<string, unknown>>, sourceLayer: string) => boolean;
  /** 用属性字段作为稳定 ID，或按 source-layer 指定字段。默认使用瓦片要素 ID。 */
  promoteId?: string | Record<string, string>;
  minTileZoom?: number;
  maxTileZoom?: number;
  maxCacheSize?: number;
  /** 点要素样式，语义同 PointLayer；默认 radius 3、fill #1890ff。 */
  point?: Pick<PointOptions, 'radius' | 'fill' | 'stroke' | 'strokeWidth'>;
  /** 线要素样式，语义同 LineLayer；默认 strokeWidth 1、stroke #1890ff。 */
  line?: Pick<LineOptions, 'stroke' | 'strokeWidth'>;
  /** 面要素样式，语义同 PolygonLayer；默认 fill #1890ff。 */
  polygon?: Pick<PolygonOptions, 'fill' | 'stroke' | 'strokeWidth'>;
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
  private children: ChildLayer[] = [];
  private readonly tileChildren = new Map<string, ChildLayer[]>();
  private displayed: Tile[] = [];
  private readonly batchStyles: boolean;
  private readonly featureStates = new Map<FeatureId, FeatureState>();
  private readonly featureHighlights = new Map<FeatureId, FeatureHighlight>();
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
    const { point, line, polygon } = options;
    const styles = [
      point?.radius, point?.fill, point?.stroke, point?.strokeWidth,
      line?.stroke, line?.strokeWidth, polygon?.fill, polygon?.stroke, polygon?.strokeWidth,
    ];
    this.batchStyles = styles.some((style) =>
      typeof style === 'function' || (typeof style === 'object' && 'field' in style),
    );
    this.source = new TileSource({
      maxCacheSize: options.maxCacheSize ?? 64,
      cancelInvisibleRequests: true,
      load: (id, signal) => this.loadTile(id, signal),
      invalidate: () => this.context?.invalidate(),
      onError: (id, error) => console.warn('[l7] MVT tile load failed:', id, error),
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
    const requested = tiles.map(tileId);
    const displayed = this.selectTiles(tiles);
    this.source.setVisible([...requested, ...displayed.map(tileId)]);
    for (const id of requested) this.source.ensure(id);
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

  getFeatureId(index: number): FeatureId | undefined {
    const child = this.children.find(({ offset, data }) => index >= offset && index < offset + data.length);
    return child?.data.featureIds?.[index - child.offset];
  }

  setFeatureStates(updates: ReadonlyMap<FeatureId, FeatureState | null>): void {
    this.setStates(updates, false);
  }

  setFeatureHighlights(updates: ReadonlyMap<FeatureId, FeatureHighlight | null>): void {
    this.setStates(updates, true);
  }

  private setStates(updates: ReadonlyMap<FeatureId, FeatureState | null>, highlight: boolean): void {
    // 瓦片要素 ID 带 source-layer 前缀，数字行号只在子图层内部使用。
    const states = highlight ? this.featureHighlights : this.featureStates;
    const changed = new Map<FeatureId, FeatureState | null>();
    for (const [id, state] of updates) {
      if (typeof id !== 'string') continue;
      const copy = state && {
        ...state,
        fill: Array.isArray(state.fill) ? [...state.fill] as typeof state.fill : state.fill,
        stroke: Array.isArray(state.stroke) ? [...state.stroke] as typeof state.stroke : state.stroke,
      };
      if (copy) states.set(id, copy);
      else states.delete(id);
      changed.set(id, copy);
    }
    for (const { layer } of this.children) {
      if (highlight) layer.setFeatureHighlights(changed);
      else layer.setFeatureStates(changed);
    }
  }

  destroy(): void {
    this.source.clear();
    this.featureStates.clear();
    this.featureHighlights.clear();
    for (const child of this.children) child.layer.destroy();
    this.children = [];
    this.tileChildren.clear();
    this.displayed = [];
    this.lastKey = '';
    this.context = null;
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
      assert(response.ok, `HTTP ${response.status} ${response.statusText}`);
      bytes = await response.arrayBuffer();
    }
    signal.throwIfAborted();
    if (bytes === null) return { points: [], lines: [], polygons: [] };
    return decodeMvtTile(
      bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes),
      tile,
      this.sourceLayers,
      this.options.promoteId,
      this.options.filter,
    );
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
    const { opacity, point, line, polygon } = this.options;
    const options = { opacity, pickable: this.pickable };
    const { polygons, lines, points } = groups;
    if (polygons.length) {
      const data = tableFromGeoJSON({ type: 'FeatureCollection', features: polygons });
      const layer = new PolygonLayer(data, {
        ...options, id: `${id}-polygons`, fill: polygon?.fill ?? '#1890ff',
        stroke: polygon?.stroke, strokeWidth: polygon?.strokeWidth,
      });
      children.push({ layer, data, offset: 0, order: 0 });
    }
    if (lines.length) {
      const data = tableFromGeoJSON({ type: 'FeatureCollection', features: lines });
      const layer = new LineLayer(data, {
        ...options, id: `${id}-lines`, strokeWidth: line?.strokeWidth ?? 1,
        stroke: line?.stroke ?? '#1890ff',
      });
      children.push({ layer, data, offset: 0, order: 1 });
    }
    if (points.length) {
      const data = tableFromGeoJSON({ type: 'FeatureCollection', features: points });
      const layer = new PointLayer(data, {
        ...options, id: `${id}-points`, radius: point?.radius ?? 3,
        fill: point?.fill ?? '#1890ff', stroke: point?.stroke, strokeWidth: point?.strokeWidth,
      });
      children.push({ layer, data, offset: 0, order: 2 });
    }
    try {
      for (const { layer } of children) {
        layer.setFeatureStates(this.featureStates);
        layer.setFeatureHighlights(this.featureHighlights);
        layer.build(context);
      }
    } catch (error) {
      for (const child of children) child.layer.destroy();
      throw error;
    }
    return children;
  }
}
