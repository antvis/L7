import type { ColorValue, LayerConfig } from '../../layer';
import type { Map } from '../../map';
import type { Feature, FeatureCollection, FeatureId, Position } from '../../source';
import type { DrawConfig, DrawDraft, DrawMode } from './types';
import {
  collection,
  createCircle,
  createFeature,
  featureAnchor,
  formatArea,
  formatDistance,
  geometryPaths,
  getDraftCoordinates,
  getHandles,
  lineDistance,
  midpoint,
  polygonArea,
  sameCollection,
} from './utils';

export interface DrawRenderState {
  readonly features: readonly Feature[];
  readonly selected: ReadonlySet<FeatureId>;
  readonly primary?: Feature;
  readonly mode: DrawMode;
  readonly draft?: DrawDraft;
  readonly circleSteps?: number;
  readonly hoveredId?: FeatureId;
  readonly snapGuide?: Position;
  readonly box?: { readonly startPixel: Position; readonly currentPixel: Position };
}

type DrawLayerHost = Pick<Map, 'addLayer' | 'getLayer' | 'updateLayer' | 'removeLayer' | 'unproject'>;

export class DrawRenderer {
  private destroyed = false;
  private layersReady = false;
  private renderDirty = false;
  private renderPromise?: Promise<void>;
  private readonly layerIds = new Set<string>();
  private readonly renderedData = new globalThis.Map<string, FeatureCollection>();
  private readonly featureRenderCache = new WeakMap<Feature, {
    active: boolean;
    hovered: boolean;
    rendered: Feature;
  }>();

  constructor(
    private readonly map: DrawLayerHost,
    private readonly readConfig: () => DrawConfig,
    private readonly readState: () => DrawRenderState,
    private readonly onError: (error: Error) => void,
  ) {}

  private get config(): DrawConfig {
    return this.readConfig();
  }

  async initialize(): Promise<void> {
    const model = this.renderModel();
    await this.addLayer({
      id: this.layerId('polygon'), type: 'polygon', data: model.polygons,
      fill: ({ properties }) => this.featureFill(properties),
      stroke: ({ properties }) => this.featureColor(properties),
      strokeWidth: () => this.config.styles?.lineWidth ?? 2,
      pickable: false, visible: this.config.visible ?? true, zIndex: 10_000,
    });
    await this.addLayer({
      id: this.layerId('line'), type: 'line', data: model.lines,
      stroke: ({ properties }) => this.featureColor(properties),
      strokeWidth: () => this.config.styles?.lineWidth ?? 2,
      strokeDasharray: ({ properties }) => properties._drawDraft ? [5, 4] : null,
      strokeLinecap: 'round', pickable: false, visible: this.config.visible ?? true, zIndex: 10_001,
    });
    await this.addLayer({
      id: this.layerId('point'), type: 'point', data: model.points,
      radius: () => this.config.styles?.pointRadius ?? 5,
      fill: ({ properties }) => this.featureColor(properties),
      stroke: '#ffffff', strokeWidth: 2, pickable: false, visible: this.config.visible ?? true, zIndex: 10_002,
    });
    await this.addLayer({
      id: this.layerId('handles'), type: 'point', data: model.handles,
      radius: ({ properties }) => properties._drawHandle === 'midpoint'
        ? (this.config.styles?.midpointRadius ?? 4)
        : (this.config.styles?.handleRadius ?? 5),
      fill: ({ properties }) => properties._drawHandle === 'snap'
        ? (this.config.styles?.snapColor ?? '#06b6d4')
        : properties._drawHandle === 'midpoint'
          ? (this.config.styles?.midpointColor ?? '#ffffff')
          : (this.config.styles?.vertexColor ?? '#f59e0b'),
      stroke: () => this.config.styles?.handleStrokeColor ?? '#d97706',
      strokeWidth: 1.5, pickable: false, visible: this.config.visible ?? true, zIndex: 10_003,
    });
    await this.addLayer({
      id: this.layerId('measurements'), type: 'text', data: model.measurements,
      text: ({ properties }) => String(properties.text ?? ''),
      fontSize: () => this.config.styles?.measurementFontSize ?? 12,
      fill: () => this.config.styles?.measurementColor ?? '#1f2937',
      haloColor: this.config.styles?.measurementHaloColor ?? '#ffffff', offset: [0, -10],
      collision: false, pickable: false, visible: this.config.visible ?? true, zIndex: 10_004,
    });
    this.renderedData.set('polygon', model.polygons);
    this.renderedData.set('line', model.lines);
    this.renderedData.set('point', model.points);
    this.renderedData.set('handles', model.handles);
    this.renderedData.set('measurements', model.measurements);
    this.layersReady = true;
  }

  invalidateConfig(): void {
    this.renderedData.clear();
  }

  destroy(): void {
    this.destroyed = true;
    for (const id of this.layerIds) this.map.removeLayer(id);
    this.layerIds.clear();
  }

  private layerId(suffix: string): string {
    return `${this.config.id}-${suffix}`;
  }

  private async addLayer(config: LayerConfig): Promise<void> {
    await this.map.addLayer(config);
    this.layerIds.add(config.id);
  }

  private featureColor(properties: Record<string, unknown>): ColorValue {
    const styles = this.config.styles;
    if (properties._drawGuide) return styles?.snapColor ?? '#06b6d4';
    if (properties._drawDraft) return styles?.draftColor ?? styles?.activeColor ?? '#d97706';
    if (properties._drawActive) return styles?.activeColor ?? '#d97706';
    if (properties._drawHovered) return styles?.hoverColor ?? styles?.normalColor ?? '#1677ff';
    return styles?.normalColor ?? '#1677ff';
  }

  private featureFill(properties: Record<string, unknown>): ColorValue {
    const styles = this.config.styles;
    if (properties._drawDraft) return styles?.draftFill ?? styles?.activeFill ?? '#f59e0b55';
    if (properties._drawActive) return styles?.activeFill ?? '#f59e0b55';
    if (properties._drawHovered) return styles?.hoverFill ?? styles?.normalFill ?? '#1677ff44';
    return styles?.normalFill ?? '#1677ff44';
  }

  scheduleRender(): void {
    if (this.destroyed) return;
    if (!this.layersReady) {
      this.renderDirty = true;
      return;
    }
    if (!this.map.getLayer(this.layerId('polygon'))) return;
    this.renderDirty = true;
    if (this.renderPromise) return;
    this.renderPromise = this.flushRender()
      .catch((error: unknown) => {
        if (!this.destroyed) this.onError(error instanceof Error ? error : new Error(String(error)));
      })
      .finally(() => {
        this.renderPromise = undefined;
        if (this.renderDirty && !this.destroyed) this.scheduleRender();
      });
  }

  private async flushRender(): Promise<void> {
    while (this.renderDirty && !this.destroyed) {
      this.renderDirty = false;
      const model = this.renderModel();
      const entries = [
        ['polygon', model.polygons],
        ['line', model.lines],
        ['point', model.points],
        ['handles', model.handles],
        ['measurements', model.measurements],
      ] as const;
      for (const [suffix, data] of entries) {
        if (this.destroyed) return;
        const previous = this.renderedData.get(suffix);
        if (previous && this.map.getLayer(this.layerId(suffix)) && sameCollection(previous, data)) continue;
        if (suffix === 'measurements') {
          await this.map.updateLayer(this.layerId(suffix), {
            data,
            visible: this.config.visible ?? true,
            haloColor: this.config.styles?.measurementHaloColor ?? '#ffffff',
          });
        } else await this.map.updateLayer(this.layerId(suffix), { data, visible: this.config.visible ?? true });
        this.renderedData.set(suffix, data);
      }
    }
  }

  private renderModel(): {
    polygons: FeatureCollection;
    lines: FeatureCollection;
    points: FeatureCollection;
    handles: FeatureCollection;
    measurements: FeatureCollection;
  } {
    const state = this.readState();
    const polygons: Feature[] = [];
    const lines: Feature[] = [];
    const points: Feature[] = [];
    for (const feature of state.features) {
      const active = feature.id !== undefined && state.selected.has(feature.id);
      const hovered = feature.id === state.hoveredId;
      let cached = this.featureRenderCache.get(feature);
      if (!cached || cached.active !== active || cached.hovered !== hovered) {
        const properties: Record<string, unknown> = {
          ...feature.properties,
          _drawActive: active,
          _drawHovered: hovered,
        };
        delete properties.center;
        delete properties.radius;
        cached = { active, hovered, rendered: { ...feature, properties } };
        this.featureRenderCache.set(feature, cached);
      }
      const rendered = cached.rendered;
      if (feature.geometry.type === 'Polygon' || feature.geometry.type === 'MultiPolygon') polygons.push(rendered);
      else if (feature.geometry.type === 'LineString' || feature.geometry.type === 'MultiLineString') lines.push(rendered);
      else points.push(rendered);
    }
    const draft = this.draftFeature(state.draft, state.circleSteps);
    if (draft) {
      if (draft.geometry.type === 'Polygon') polygons.push(draft);
      else if (draft.geometry.type === 'LineString') lines.push(draft);
      else points.push(draft);
    }
    if (state.box) {
      const start = this.map.unproject(state.box.startPixel);
      const end = this.map.unproject(state.box.currentPixel);
      if (start && end) {
        const rectangle = createFeature('rectangle', [start, end], { _drawDraft: true, _drawGuide: true });
        rectangle.id = 'draw-box-select';
        polygons.push(rectangle);
      }
    }
    const selected = state.primary;
    const handles: Feature[] = [];
    if (state.snapGuide && this.config.snapping && this.config.snapping.showGuides) {
      handles.push({
        type: 'Feature', id: 'draw-snap-guide',
        geometry: { type: 'Point', coordinates: state.snapGuide },
        properties: { _drawHandle: 'snap' },
      });
      if (state.draft?.coordinates.length) {
        lines.push({
          type: 'Feature', id: 'draw-snap-guide-line',
          geometry: {
            type: 'LineString',
            coordinates: [state.draft.coordinates[state.draft.coordinates.length - 1], state.snapGuide],
          },
          properties: { _drawDraft: true, _drawGuide: true },
        });
      }
    }
    if (selected && state.mode === 'select' && (this.config.editable ?? true)) {
      for (const handle of getHandles(selected, this.config.edit?.coordinates?.midpoints ?? true)) {
        handles.push({
          type: 'Feature', id: `${String(handle.featureId)}-${handle.kind}-${handle.coordPath?.join('-') ?? handle.index}`,
          geometry: { type: 'Point', coordinates: handle.coordinates },
          properties: { _drawHandle: handle.kind },
        });
      }
    }
    return {
      polygons: collection(polygons), lines: collection(lines), points: collection(points),
      handles: collection(handles), measurements: this.measurementFeatures(state, draft),
    };
  }

  private draftFeature(draft: DrawDraft | undefined, circleSteps?: number): Feature | undefined {
    if (!draft) return undefined;
    const coordinates = getDraftCoordinates(draft);
    if (!coordinates.length) return undefined;
    let feature: Feature;
    if (coordinates.length === 1) {
      feature = { type: 'Feature', geometry: { type: 'Point', coordinates: coordinates[0] }, properties: {} };
    } else if (draft.mode === 'polygon' && coordinates.length === 2) {
      feature = { type: 'Feature', geometry: { type: 'LineString', coordinates }, properties: {} };
    } else if (draft.mode === 'line' && coordinates.length < 2) return undefined;
    else {
      feature = createFeature(draft.mode, coordinates);
      if (draft.mode === 'circle') {
        feature.geometry = {
          type: 'Polygon',
          coordinates: createCircle(coordinates[0], coordinates[1], circleSteps),
        };
      }
    }
    feature.properties = { ...feature.properties, _drawActive: true, _drawDraft: true };
    delete feature.properties.center;
    delete feature.properties.radius;
    return feature;
  }

  private measurementFeatures(state: DrawRenderState, draft?: Feature): FeatureCollection {
    const features: Feature[] = [];
    const append = (feature: Feature, active: boolean): void => {
      const options = this.config.distance;
      const line = feature.geometry.type === 'LineString' || feature.geometry.type === 'MultiLineString';
      const polygon = feature.geometry.type === 'Polygon' || feature.geometry.type === 'MultiPolygon';
      if (line && options?.enabled) {
        if (!(options.showWhen ?? ['normal', 'active']).includes(active ? 'active' : 'normal')) return;
        const format = options.format ?? formatDistance;
        let total = 0;
        for (const coordinates of geometryPaths(feature)) {
          const distances = lineDistance(coordinates);
          total += distances.total;
          if (options.showSegment ?? true) {
            distances.segments.forEach((distance, index) => {
              features.push({
                type: 'Feature', geometry: {
                  type: 'Point', coordinates: midpoint(coordinates[index], coordinates[index + 1]),
                }, properties: { text: format(distance) },
              });
            });
          }
        }
        if (options.showTotal ?? false) {
          features.push({
            type: 'Feature', geometry: { type: 'Point', coordinates: featureAnchor(feature) },
            properties: { text: `Total: ${format(total)}` },
          });
        }
      } else if (polygon && (this.config.area?.enabled ?? false)) {
        if (!(this.config.area?.showWhen ?? ['normal', 'active']).includes(active ? 'active' : 'normal')) return;
        const format = this.config.area?.format ?? formatArea;
        const area = feature.geometry.type === 'MultiPolygon'
          ? feature.geometry.coordinates.reduce((sum, coordinates) => sum + polygonArea(coordinates), 0)
          : feature.geometry.type === 'Polygon' ? polygonArea(feature.geometry.coordinates) : 0;
        features.push({
          type: 'Feature', geometry: { type: 'Point', coordinates: featureAnchor(feature) },
          properties: { text: format(area) },
        });
      }
    };
    for (const feature of state.features) append(feature, feature.id !== undefined && state.selected.has(feature.id));
    if (draft) append(draft, true);
    return collection(features);
  }
}
