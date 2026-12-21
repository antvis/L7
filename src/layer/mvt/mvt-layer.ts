import type { RenderPass } from '@luma.gl/core';
import type { RenderViewport, Viewport } from '../../engine';
import { tableFromGeoJSON, type DataTable, type FeatureId } from '../../source';
import { getProperties } from '../../utils';
import type { FeatureHighlight, FeatureState, Layer, LayerContext, PickInfo, PickableLayerOptions } from '../layer';
import { LineLayer, type LineOptions } from '../line';
import { PointLayer, type PointOptions } from '../point';
import { PolygonLayer, type PolygonOptions } from '../polygon';
import { resolveMvtSource, type MvtSourceOptions } from './mvt-source';
import {
  ancestorTile,
  resolveLayerId,
  resolvePickable,
  resolveVisible,
  selectMvtFeatures,
  tileId,
  visibleTiles,
  type DecodedMvtTile,
  type MvtFeatureGroups,
  type MvtFilter,
  type Tile,
} from '../utils';

interface ChildLayer {
  layer: PointLayer | LineLayer | PolygonLayer;
  data: DataTable;
  offset: number;
  order: number;
}

type MvtSource = ReturnType<typeof resolveMvtSource>;

export interface MvtOptions extends PickableLayerOptions {
  /** Pass the same options object to multiple layers to share loaded tiles. */
  data: MvtSourceOptions;
  /** Renders only the given source-layer; renders all by default. */
  sourceLayer?: string | string[];
  /** Select features by their original source properties for this drawing layer. */
  filter?: MvtFilter;
  /** Point feature styling, same semantics as PointLayer; defaults to radius 3 and fill #1890ff. */
  point?: Pick<PointOptions, 'radius' | 'fill' | 'stroke' | 'strokeWidth'>;
  /** Line feature styling, same semantics as LineLayer; defaults to strokeWidth 1 and stroke #1890ff. */
  line?: Pick<LineOptions, 'stroke' | 'strokeWidth'>;
  /** Polygon feature styling, same semantics as PolygonLayer; defaults to fill #1890ff. */
  polygon?: Pick<PolygonOptions, 'fill' | 'stroke' | 'strokeWidth'>;
}

/** MVT vector tile layer: decodes tiles and reuses the existing point/line/polygon renderers. */
export class MvtLayer implements Layer {
  readonly id: string;
  readonly visible: boolean;
  readonly pickable: boolean;
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
  private readonly sourceLayers?: string[];
  private readonly options: MvtOptions;
  private readonly source: MvtSource;
  private subscription?: ReturnType<MvtSource['subscribe']>;
  private readonly selections = new WeakMap<DecodedMvtTile, MvtFeatureGroups>();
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
    this.sourceLayers = options.sourceLayer
      ? Array.isArray(options.sourceLayer)
        ? options.sourceLayer
        : [options.sourceLayer]
      : undefined;
    this.options = options;
    const { point, line, polygon } = options;
    const styles = [
      point?.radius, point?.fill, point?.stroke, point?.strokeWidth,
      line?.stroke, line?.strokeWidth, polygon?.fill, polygon?.stroke, polygon?.strokeWidth,
    ];
    this.batchStyles = styles.some((style) =>
      typeof style === 'function' || (typeof style === 'object' && 'field' in style),
    );
    this.source = resolveMvtSource(options.data);
  }

  build(context: LayerContext): void {
    this.context = context;
    this.subscription ??= this.source.subscribe(() => this.context?.invalidate());
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const context = this.context;
    if (!context) return;
    const vp = viewport as RenderViewport;
    const { minTileZoom, maxTileZoom } = this.source;
    const tiles = Math.max(0, vp.zoom) < minTileZoom ? [] : visibleTiles(vp, maxTileZoom);
    const displayed = this.selectTiles(tiles);
    this.subscription?.request(tiles.map(tileId), displayed.map(tileId));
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
    // Tile feature IDs carry a source-layer prefix; numeric row indexes stay internal to the sublayer.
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
    this.subscription?.release();
    this.subscription = undefined;
    this.featureStates.clear();
    this.featureHighlights.clear();
    this.clearChildren();
    this.context = null;
  }

  /** @internal Keep pending requests alive until the replacement layer's first draw. */
  inheritVisibleTiles(previous: MvtLayer): void {
    if (this.source !== previous.source || !this.visible) return;
    const visible = previous.subscription?.visible;
    if (visible?.length) this.subscription?.request([], visible);
  }

  /** @internal Hidden layers must not keep shared tiles pinned. */
  releaseVisibleTiles(): void {
    this.subscription?.request([], []);
    this.clearChildren();
  }

  private clearChildren(): void {
    for (const child of this.children) child.layer.destroy();
    this.children = [];
    this.tileChildren.clear();
    this.displayed = [];
    this.lastKey = '';
  }

  private selectTiles(tiles: Tile[]): Tile[] {
    const selected = new Map<string, Tile>();
    const minZoom = Math.max(0, Math.floor(this.source.minTileZoom));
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
        const value = this.featuresForTile(tileId(tile));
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
          children = this.buildChildren(context, this.featuresForTile(id), `${this.id}-${id}`);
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

  private featuresForTile(id: string): MvtFeatureGroups {
    const tile = this.source.get(id)!;
    let groups = this.selections.get(tile);
    if (!groups) {
      try {
        groups = selectMvtFeatures(tile, this.sourceLayers, this.options.filter);
      } catch (error) {
        console.warn('[l7] MVT tile feature selection failed:', this.id, id, error);
        groups = { points: [], lines: [], polygons: [] };
      }
      this.selections.set(tile, groups);
    }
    return groups;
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
