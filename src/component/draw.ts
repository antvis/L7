import type { Map } from '../map';
import type { ColorValue } from '../layer';
import { DrawHistory } from '../draw/history';
import { DrawStore } from '../draw/store';
import type {
  DrawConfig,
  DrawControlButton,
  DrawEventHandler,
  DrawEventName,
  DrawEventPayload,
  DrawGeometryMode,
  DrawMode,
  DrawModeOptions,
  DrawModeState,
  DrawValidationPhase,
  DrawValidationResult,
} from '../draw/types';
import {
  createCircle,
  createFeature,
  featureAnchor,
  featureMode,
  findSnapPosition,
  formatArea,
  formatDistance,
  geometryBounds,
  geometryPaths,
  getHandles,
  insertMidpoint,
  lineDistance,
  midpoint,
  moveFeature,
  moveHandle,
  polygonArea,
  removeVertex,
  samePosition,
  snapAngleToDegree,
  validateFeatureConstraints,
  type DrawHandle,
} from '../draw/utils';
import type { Feature, FeatureCollection, FeatureId, Position } from '../source';
import { isMapControlTarget } from '../utils';
import { BaseComponent } from './base';
import { createDrawIcon, POSITION } from './utils';

interface Draft {
  mode: DrawGeometryMode;
  coordinates: Position[];
  pointer?: Position;
}

interface ActiveDrag {
  featureId: FeatureId;
  original: Feature;
  current: Feature;
  originals: Feature[];
  currents: Feature[];
  handle?: DrawHandle;
  start: Position;
  pointerId: number;
  moved: boolean;
  historySnapshot?: FeatureCollection;
  insertedMidpoint: boolean;
}

interface BoxSelect {
  pointerId: number;
  startPixel: Position;
  currentPixel: Position;
}

interface PointerDraft {
  pointerId: number;
  start: Position;
  startPixel: Position;
  dragging: boolean;
  lastTime: number;
}

const DEFAULT_CONTROLS: readonly DrawControlButton[] = [
  'select', 'point', 'line', 'polygon', 'rectangle', 'circle', 'undo', 'redo', 'delete', 'clear',
];

const CONTROL_LABELS: Record<DrawControlButton, string> = {
  select: '选择和编辑',
  point: '绘制点',
  line: '绘制线',
  polygon: '绘制面',
  rectangle: '绘制矩形',
  circle: '绘制圆',
  undo: '撤销',
  redo: '重做',
  delete: '删除选中图形',
  clear: '清空绘制',
};

const MODE_BUTTONS = new Set<DrawControlButton>(['select', 'point', 'line', 'polygon', 'rectangle', 'circle']);
const ACTIVE_DRAW = new WeakMap<Map, Draw>();

function collection(features: Feature[] = []): FeatureCollection {
  return { type: 'FeatureCollection', features };
}

function pixelDistance(start: Position, end: Position): number {
  return Math.hypot(start[0] - end[0], start[1] - end[1]);
}

function sameGeometry(a: Feature, b: Feature): boolean {
  if (a.geometry.type !== b.geometry.type) return false;
  const aPaths = geometryPaths(a);
  const bPaths = geometryPaths(b);
  return aPaths.length === bPaths.length && aPaths.every((path, index) =>
    path.length === bPaths[index].length
    && path.every((position, positionIndex) => samePosition(position, bPaths[index][positionIndex])),
  );
}

function sameCollection(a: FeatureCollection, b: FeatureCollection): boolean {
  return a.features.length === b.features.length
    && a.features.every((feature, index) => feature === b.features[index]);
}

function segmentDistance(point: Position, start: Position, end: Position): number {
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  if (dx === 0 && dy === 0) return pixelDistance(point, start);
  const t = Math.max(0, Math.min(1, ((point[0] - start[0]) * dx + (point[1] - start[1]) * dy) / (dx * dx + dy * dy)));
  return pixelDistance(point, [start[0] + t * dx, start[1] + t * dy]);
}

function insidePolygon(point: Position, ring: Position[]): boolean {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const a = ring[i];
    const b = ring[j];
    if ((a[1] > point[1]) !== (b[1] > point[1])
      && point[0] < (b[0] - a[0]) * (point[1] - a[1]) / (b[1] - a[1]) + a[0]) inside = !inside;
  }
  return inside;
}

export class Draw extends BaseComponent<DrawConfig> {
  private readonly store: DrawStore;
  private readonly history: DrawHistory;
  private readonly previousTabIndex: string | null;
  private readonly previousTouchAction: string;
  private activeTouchId?: number;
  private pointerType = 'mouse';
  private readonly events = new AbortController();
  private readonly listeners = new globalThis.Map<DrawEventName, Set<DrawEventHandler>>();
  private readonly toolbar = document.createElement('div');
  private readonly helperElement = document.createElement('div');
  private helperOverride?: string | HTMLElement;
  private helperPixel?: Position;
  private hoveredId?: FeatureId;
  private snapGuide?: Position;
  private buttonEvents?: AbortController;
  private mode: DrawMode;
  private sessionModeOptions: DrawModeOptions = {};
  private selectedId?: FeatureId;
  private readonly selectedIds = new Set<FeatureId>();
  private draft?: Draft;
  private activeTouchPixel?: Position;
  private lastPointAt?: { position: Position; time: number };
  private activeDrag?: ActiveDrag;
  private boxSelect?: BoxSelect;
  private pointerDraft?: PointerDraft;
  private suppressClick = false;
  private destroyed = false;
  private layersReady = false;
  private renderDirty = false;
  private renderPromise?: Promise<void>;
  private readonly renderedData = new globalThis.Map<string, FeatureCollection>();
  private readonly featureRenderCache = new WeakMap<Feature, {
    active: boolean;
    hovered: boolean;
    rendered: Feature;
  }>();
  private readyTimer?: ReturnType<typeof setTimeout>;

  constructor(
    private readonly map: Map,
    private readonly overlay: HTMLElement,
    config: DrawConfig,
  ) {
    super(config);
    const active = ACTIVE_DRAW.get(map);
    if (active && !active.destroyed) throw new Error('[l7] 每个 Map 只能添加一个 Draw 组件');
    this.store = new DrawStore(config.data);
    this.history = new DrawHistory(config.history === false ? 100 : config.history?.maxSize);
    ACTIVE_DRAW.set(map, this);
    this.previousTabIndex = this.map.getContainer().getAttribute('tabindex');
    this.previousTouchAction = this.map.getContainer().style.touchAction;
    if (config.keyboard !== false) this.map.getContainer().tabIndex = 0;
    this.mode = config.mode ?? 'select';
    this.host.className = 'l7-control-host l7-draw-host';
    this.toolbar.className = 'l7-control-toolbar';
    this.toolbar.setAttribute('role', 'group');
    this.toolbar.setAttribute('aria-label', '地图绘制控件');
    this.helperElement.className = 'l7-draw-helper';
    this.helperElement.hidden = true;
    this.host.append(this.toolbar);
    this.overlay.append(this.host, this.helperElement);
    this.createButtons();
    this.place();
    this.attachEvents();
    this.updateCursor();
  }

  async initialize(): Promise<void> {
    const model = this.renderModel();
    await this.map.addLayer({
      id: this.layerId('polygon'), type: 'polygon', data: model.polygons,
      fill: ({ properties }) => this.featureFill(properties),
      stroke: ({ properties }) => this.featureColor(properties),
      strokeWidth: () => this.config.styles?.lineWidth ?? 2,
      pickable: false, visible: this.config.visible ?? true,
    }, { zIndex: 10_000 });
    await this.map.addLayer({
      id: this.layerId('line'), type: 'line', data: model.lines,
      stroke: ({ properties }) => this.featureColor(properties),
      strokeWidth: () => this.config.styles?.lineWidth ?? 2,
      strokeDasharray: ({ properties }) => properties._drawDraft ? [5, 4] : null,
      strokeLinecap: 'round', pickable: false, visible: this.config.visible ?? true,
    }, { zIndex: 10_001 });
    await this.map.addLayer({
      id: this.layerId('point'), type: 'point', data: model.points,
      radius: () => this.config.styles?.pointRadius ?? 5,
      fill: ({ properties }) => this.featureColor(properties),
      stroke: '#ffffff', strokeWidth: 2, pickable: false, visible: this.config.visible ?? true,
    }, { zIndex: 10_002 });
    await this.map.addLayer({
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
      strokeWidth: 1.5, pickable: false, visible: this.config.visible ?? true,
    }, { zIndex: 10_003 });
    await this.map.addLayer({
      id: this.layerId('measurements'), type: 'text', data: model.measurements,
      text: ({ properties }) => String(properties.text ?? ''),
      fontSize: () => this.config.styles?.measurementFontSize ?? 12,
      fill: () => this.config.styles?.measurementColor ?? '#1f2937',
      haloColor: this.config.styles?.measurementHaloColor ?? '#ffffff', offset: [0, -10],
      collision: false, pickable: false, visible: this.config.visible ?? true,
    }, { zIndex: 10_004 });
    this.renderedData.set('polygon', model.polygons);
    this.renderedData.set('line', model.lines);
    this.renderedData.set('point', model.points);
    this.renderedData.set('handles', model.handles);
    this.renderedData.set('measurements', model.measurements);
    this.layersReady = true;
    this.scheduleRender();
    this.readyTimer = setTimeout(() => this.emit('ready'), 0);
  }

  refresh(): void {}

  getMode(): DrawMode {
    return this.mode;
  }

  getModeState(): DrawModeState {
    return this.draft && (this.draft.coordinates.length > 0 || this.draft.pointer) ? 'drawing' : 'ready';
  }

  setMode(mode: DrawMode, options: DrawModeOptions = {}): void {
    if (this.destroyed) return;
    if (this.draft) this.abortDrawing();
    this.cancelDrag();
    this.hoveredId = undefined;
    this.clearSnapFeedback();
    if (mode !== 'select') this.deselectFeature();
    this.mode = mode;
    this.sessionModeOptions = options;
    this.emit('modechange');
    this.updateCursor();
    this.updateTouchAction();
    this.updateToolbar();
    this.scheduleRender();
  }

  finishDrawing(): Feature | undefined {
    const draft = this.draft;
    if (!draft || this.destroyed) return undefined;
    const coordinates = this.draftCoordinates(draft).map((position) => [...position] as Position);
    const required = this.minPoints(draft.mode);
    if (coordinates.length < required) {
      this.reportError(new Error(`[l7] ${draft.mode} 至少需要 ${required} 个节点`), undefined, 'finish', draft.mode);
      return undefined;
    }
    if ((draft.mode === 'rectangle' || draft.mode === 'circle') && samePosition(coordinates[0], coordinates[1])) {
      this.reportError(new Error('[l7] 图形尺寸必须大于 0'), undefined, 'finish', draft.mode);
      return undefined;
    }
    if (!this.canCreate()) {
      this.reportError(new Error('[l7] 已达到最大绘制数量'), undefined, 'finish', draft.mode);
      return undefined;
    }
    const options = this.modeOptions(draft.mode);
    const feature = createFeature(draft.mode, coordinates);
    if (draft.mode === 'circle') {
      feature.geometry = { type: 'Polygon', coordinates: createCircle(coordinates[0], coordinates[1], options.steps) };
    }
    if (!this.validate(feature, 'finish', draft.mode)) return undefined;
    const snapshot = this.store.getAll();
    const [id] = this.store.add(feature);
    this.recordHistory(snapshot);
    const created = this.store.get(id)!;
    this.draft = undefined;
    this.pointerDraft = undefined;
    this.clearSnapFeedback();
    this.emit('drawend', { feature: created });
    this.emit('create', { feature: created });
    this.emitChange('create', created);

    const continueDrawing = options.continueDrawing ?? draft.mode === 'point';
    if (continueDrawing && this.canCreate()) {
      this.deselectFeature();
      this.updateToolbar();
    } else {
      this.mode = 'select';
      this.sessionModeOptions = {};
      this.emit('modechange');
      if (this.config.autoActive ?? true) this.selectFeature(id);
    }
    this.updateCursor();
    this.updateToolbar();
    this.scheduleRender();
    return created;
  }

  abortDrawing(): void {
    if (!this.draft) return;
    this.draft = undefined;
    this.pointerDraft = undefined;
    this.clearSnapFeedback();
    this.emit('drawabort');
    this.updateCursor();
    this.scheduleRender();
  }

  removeLastPoint(): void {
    if (!this.draft) return;
    this.draft.coordinates.pop();
    if (!this.draft.coordinates.length) this.draft = undefined;
    this.scheduleRender();
  }

  appendCoordinates(coordinates: Position[]): void {
    if (!this.isGeometryMode(this.mode)) return;
    for (const position of coordinates) {
      if (this.mode === 'point') {
        this.draft = { mode: 'point', coordinates: [[...position]] };
        this.emit('drawstart');
        this.finishDrawing();
        if (this.mode !== 'point') break;
        continue;
      }
      this.startDraft(this.mode, position);
      const options = this.modeOptions(this.mode);
      if (options.maxPoints !== undefined && this.draft!.coordinates.length >= options.maxPoints) {
        this.finishDrawing();
        break;
      }
    }
    this.scheduleRender();
  }

  add(input: Feature | FeatureCollection): FeatureId[] {
    this.cancelDrag();
    const snapshot = this.store.getAll();
    const ids = this.store.add(input);
    this.recordHistory(snapshot);
    this.emitChange('add');
    this.updateToolbar();
    this.scheduleRender();
    return ids;
  }

  get(id: FeatureId): Feature | undefined {
    const feature = this.store.get(id);
    return feature ? this.withBBox(feature) : undefined;
  }

  getAll(): FeatureCollection {
    const data = this.store.getAll();
    data.features = data.features.map((feature) => this.withBBox(feature));
    return data;
  }

  set(data: FeatureCollection): void {
    this.cancelDrag();
    const snapshot = this.store.getAll();
    this.store.set(data);
    this.recordHistory(snapshot);
    this.reconcileSelection();
    this.emitChange('set');
    this.updateToolbar();
    this.scheduleRender();
  }

  delete(ids: FeatureId | readonly FeatureId[]): void {
    const targets = new Set(Array.isArray(ids) ? ids : [ids]);
    if (!this.store.getFeatures().some((feature) => targets.has(feature.id!))) return;
    this.cancelDrag();
    const snapshot = this.store.getAll();
    this.store.delete(ids);
    this.recordHistory(snapshot);
    this.reconcileSelection();
    this.emitChange('delete');
    this.updateToolbar();
    this.scheduleRender();
  }

  deleteAll(): void {
    if (!this.store.length) return;
    this.cancelDrag();
    const snapshot = this.store.getAll();
    this.store.deleteAll();
    this.recordHistory(snapshot);
    this.deselectFeature();
    this.emitChange('deleteAll');
    this.updateToolbar();
    this.scheduleRender();
  }

  deleteSelected(): void {
    if (!this.selectedIds.size) return;
    this.cancelDrag();
    const snapshot = this.store.getAll();
    this.store.delete(this.getSelectedIds());
    this.recordHistory(snapshot);
    this.deselectFeature();
    this.emitChange('delete');
    this.updateToolbar();
    this.scheduleRender();
  }

  setFeatureProperty(id: FeatureId, property: string, value: unknown): void {
    this.cancelDrag();
    const snapshot = this.store.getAll();
    const feature = this.store.setProperty(id, property, value);
    this.recordHistory(snapshot);
    this.emitChange('propertychange', feature);
    this.scheduleRender();
  }

  canUndo(): boolean {
    return this.config.history !== false && this.history.canUndo;
  }

  canRedo(): boolean {
    return this.config.history !== false && this.history.canRedo;
  }

  undo(): boolean {
    if (this.config.history === false) return false;
    this.cancelDrag();
    return this.restoreHistory(this.history.undo(this.store.getAll()), 'undo');
  }

  redo(): boolean {
    if (this.config.history === false) return false;
    this.cancelDrag();
    return this.restoreHistory(this.history.redo(this.store.getAll()), 'redo');
  }

  private restoreHistory(data: FeatureCollection | undefined, action: 'undo' | 'redo'): boolean {
    if (!data || this.config.history === false) return false;
    this.abortDrawing();
    this.cancelDrag();
    this.store.set(data);
    this.reconcileSelection();
    this.emitChange(action);
    this.updateToolbar();
    this.scheduleRender();
    return true;
  }

  private recordHistory(snapshot: FeatureCollection = this.store.getAll()): void {
    if (this.config.history === false) return;
    this.history.record(snapshot);
    this.updateToolbar();
  }

  selectFeature(id: FeatureId): void {
    if (!this.store.get(id) || this.mode === 'static') return;
    this.setSelection([id], id);
  }

  selectFeatures(ids: readonly FeatureId[]): void {
    if (this.mode === 'static') return;
    this.setSelection(ids, ids[ids.length - 1]);
  }

  deselectFeature(): void {
    this.setSelection([]);
  }

  getSelected(): Feature | undefined {
    return this.selectedId !== undefined ? this.get(this.selectedId) : undefined;
  }

  getSelectedIds(): FeatureId[] {
    return [...this.selectedIds];
  }

  getSelectedFeatures(): Feature[] {
    return this.getSelectedIds().map((id) => this.get(id)!);
  }

  private setSelection(ids: readonly FeatureId[], primary?: FeatureId, emitLegacy = true): void {
    const nextIds = [...new Set(ids)].filter((id) => Boolean(this.store.get(id)));
    const next = new Set(nextIds);
    const previousIds = new Set(this.selectedIds);
    const previousFeatures = [...previousIds].map((id) => this.store.get(id)).filter((feature): feature is Feature => Boolean(feature));
    const previousPrimary = this.selectedId;
    const changed = nextIds.length !== this.selectedIds.size
      || nextIds.some((id) => !this.selectedIds.has(id))
      || (primary !== undefined && primary !== previousPrimary);
    if (!changed) return;
    this.selectedIds.clear();
    for (const id of nextIds) this.selectedIds.add(id);
    this.selectedId = primary !== undefined && next.has(primary) ? primary : nextIds[nextIds.length - 1];
    if (emitLegacy) {
      for (const feature of previousFeatures) {
        if (feature.id !== undefined && !next.has(feature.id)) this.emit('deselect', { feature });
      }
      for (const id of nextIds) {
        if (!previousIds.has(id)) this.emit('select', { feature: this.store.get(id)! });
      }
    }
    const selected = this.getSelectedFeatures();
    this.emit('selectionchange', { feature: this.getSelected(), features: selected });
    this.updateToolbar();
    this.scheduleRender();
  }

  private reconcileSelection(): void {
    const ids = [...this.selectedIds].filter((id) => Boolean(this.store.get(id)));
    this.setSelection(ids, this.selectedId, false);
  }

  on(event: DrawEventName, handler: DrawEventHandler): void {
    const handlers = this.listeners.get(event) ?? new Set<DrawEventHandler>();
    handlers.add(handler);
    this.listeners.set(event, handlers);
  }

  off(event: DrawEventName, handler: DrawEventHandler): void {
    const handlers = this.listeners.get(event);
    handlers?.delete(handler);
    if (!handlers?.size) this.listeners.delete(event);
  }

  setHelper(content: string | HTMLElement): void {
    this.helperOverride = content;
    this.updateHelper();
  }

  destroy(): void {
    if (this.destroyed) return;
    this.destroyed = true;
    if (this.readyTimer) clearTimeout(this.readyTimer);
    this.cancelDrag();
    this.setCursor();
    this.events.abort();
    this.buttonEvents?.abort();
    for (const suffix of ['measurements', 'handles', 'point', 'line', 'polygon']) this.map.removeLayer(this.layerId(suffix));
    this.emit('destroy');
    this.listeners.clear();
    if (this.previousTabIndex === null) this.map.getContainer().removeAttribute('tabindex');
    else this.map.getContainer().setAttribute('tabindex', this.previousTabIndex);
    this.map.getContainer().style.touchAction = this.previousTouchAction;
    this.helperElement.remove();
    if (ACTIVE_DRAW.get(this.map) === this) ACTIVE_DRAW.delete(this.map);
    super.destroy();
  }

  protected onUpdate(previous: DrawConfig): void {
    this.renderedData.clear();
    if (this.config.snapping === false && previous.snapping !== false) this.clearSnapFeedback();
    if (this.config.editable === false && previous.editable !== false) this.cancelDrag();
    if (this.config.keyboard !== previous.keyboard) {
      if (this.config.keyboard === false) {
        if (this.previousTabIndex === null) this.map.getContainer().removeAttribute('tabindex');
        else this.map.getContainer().setAttribute('tabindex', this.previousTabIndex);
      } else this.map.getContainer().tabIndex = 0;
    }
    if (this.config.history !== false) {
      const previousMaxSize = previous.history === false ? undefined : previous.history?.maxSize;
      if (previousMaxSize !== this.config.history?.maxSize) this.history.setMaxSize(this.config.history?.maxSize);
    }
    if (this.config.data !== previous.data && this.config.data) this.set(this.config.data);
    if (this.config.mode !== previous.mode && this.config.mode) this.setMode(this.config.mode);
    if (this.config.controls !== previous.controls) this.createButtons();
    if (this.config.touchEnabled === false && previous.touchEnabled !== false && this.activeTouchId !== undefined) {
      const pointerId = this.activeTouchId;
      this.cancelDrag();
      if (this.map.getContainer().hasPointerCapture(pointerId)) this.map.getContainer().releasePointerCapture(pointerId);
      this.activeTouchId = undefined;
    }
    if (this.config.boxSelect === false && this.boxSelect) this.cancelDrag();
    this.place();
    this.updateCursor();
    this.updateTouchAction();
    this.updateToolbar();
    this.scheduleRender();
  }

  private layerId(suffix: string): string {
    return `${this.id}-${suffix}`;
  }

  private isGeometryMode(mode: DrawMode): mode is DrawGeometryMode {
    return ['point', 'line', 'polygon', 'rectangle', 'circle'].includes(mode);
  }

  private modeOptions(mode: DrawGeometryMode): DrawModeOptions {
    return { ...this.config.modeOptions?.[mode], ...this.sessionModeOptions };
  }

  private minPoints(mode: DrawGeometryMode): number {
    const defaults = mode === 'line' ? 2 : mode === 'polygon' ? 3 : mode === 'point' ? 1 : 2;
    return this.modeOptions(mode).minPoints ?? defaults;
  }

  private validateDraftNode(mode: DrawGeometryMode, coordinates: Position[]): boolean {
    // 草稿未成形时按单点校验，长度/面积类约束自然跳过，围栏与禁交立即生效。
    let candidate: Feature;
    if (coordinates.length >= this.minPoints(mode)) candidate = createFeature(mode, coordinates);
    else {
      candidate = { type: 'Feature', geometry: { type: 'Point', coordinates: [...coordinates[coordinates.length - 1]] }, properties: {} };
    }
    return this.validate(candidate, 'provisional', mode);
  }

  private canCreate(): boolean {
    if (this.config.multiple === false && this.store.length >= 1) return false;
    return this.config.maxCount === undefined || this.store.length < this.config.maxCount;
  }

  private startDraft(mode: DrawGeometryMode, position: Position): void {
    if (!this.draft) {
      this.draft = { mode, coordinates: [[...position]] };
      this.emit('drawstart');
    } else {
      const last = this.draft.coordinates[this.draft.coordinates.length - 1];
      if (samePosition(last, position)) return;
      this.draft.coordinates.push([...position]);
    }
    this.draft.pointer = undefined;
    this.scheduleRender();
  }

  private draftCoordinates(draft: Draft): Position[] {
    const coordinates = draft.coordinates.map((position) => [...position] as Position);
    if (draft.pointer && !samePosition(coordinates[coordinates.length - 1], draft.pointer)) coordinates.push([...draft.pointer]);
    return coordinates;
  }

  private validate(feature: Feature, phase: DrawValidationPhase, mode = featureMode(feature)): boolean {
    const constraintError = validateFeatureConstraints(feature, this.config.constraints);
    const result: DrawValidationResult | undefined = constraintError
      ? { valid: false, reason: constraintError }
      : this.modeOptions(mode).validate?.(feature, { mode, phase });
    const valid = result === undefined || result === true || (typeof result === 'object' && result.valid);
    if (!valid) {
      const reason = typeof result === 'object' ? result.reason : undefined;
      this.reportError(new Error(reason ?? '[l7] 图形校验失败'), feature, phase, mode);
    }
    return valid;
  }

  private reportError(error: Error, feature?: Feature, phase?: DrawValidationPhase, mode?: DrawMode): void {
    if (mode && mode !== this.mode) {
      const previous = this.mode;
      this.mode = mode;
      this.emit('error', { error, feature, phase });
      this.mode = previous;
    } else this.emit('error', { error, feature, phase });
  }

  private emitChange(action: string, feature?: Feature): void {
    this.emit('change', { action, feature });
  }

  private emit(event: DrawEventName, payload: Partial<DrawEventPayload> = {}): void {
    const full: DrawEventPayload = { mode: this.mode, data: this.getAll(), ...payload };
    for (const handler of this.listeners.get(event) ?? []) handler(full);
  }

  private withBBox(feature: Feature): Feature {
    if (!this.config.bbox) return feature;
    return { ...feature, bbox: geometryBounds(feature) } as Feature;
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

  private scheduleRender(): void {
    if (this.destroyed) return;
    this.updateHelper();
    if (!this.layersReady) {
      this.renderDirty = true;
      return;
    }
    if (!this.map.getLayer(this.layerId('polygon'))) return;
    this.renderDirty = true;
    if (this.renderPromise) return;
    this.renderPromise = this.flushRender()
      .catch((error: unknown) => {
        if (!this.destroyed) this.reportError(error instanceof Error ? error : new Error(String(error)));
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
    const polygons: Feature[] = [];
    const lines: Feature[] = [];
    const points: Feature[] = [];
    for (const feature of this.store.getFeatures()) {
      const active = feature.id !== undefined && this.selectedIds.has(feature.id);
      const hovered = feature.id === this.hoveredId;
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
    const draft = this.draftFeature();
    if (draft) {
      if (draft.geometry.type === 'Polygon') polygons.push(draft);
      else if (draft.geometry.type === 'LineString') lines.push(draft);
      else points.push(draft);
    }
    if (this.boxSelect) {
      const start = this.map.unproject(this.boxSelect.startPixel);
      const end = this.map.unproject(this.boxSelect.currentPixel);
      if (start && end) {
        const rectangle = createFeature('rectangle', [start, end], { _drawDraft: true, _drawGuide: true });
        rectangle.id = 'draw-box-select';
        polygons.push(rectangle);
      }
    }
    const selected = this.selectedId !== undefined ? this.store.get(this.selectedId) : undefined;
    const handles: Feature[] = [];
    if (this.snapGuide && this.config.snapping && this.config.snapping.showGuides) {
      handles.push({
        type: 'Feature', id: 'draw-snap-guide',
        geometry: { type: 'Point', coordinates: this.snapGuide },
        properties: { _drawHandle: 'snap' },
      });
      if (this.draft?.coordinates.length) {
        lines.push({
          type: 'Feature', id: 'draw-snap-guide-line',
          geometry: {
            type: 'LineString',
            coordinates: [this.draft.coordinates[this.draft.coordinates.length - 1], this.snapGuide],
          },
          properties: { _drawDraft: true, _drawGuide: true },
        });
      }
    }
    if (selected && this.mode === 'select' && (this.config.editable ?? true)) {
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
      handles: collection(handles), measurements: this.measurementFeatures(draft),
    };
  }

  private draftFeature(): Feature | undefined {
    const draft = this.draft;
    if (!draft) return undefined;
    const coordinates = this.draftCoordinates(draft);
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
          coordinates: createCircle(coordinates[0], coordinates[1], this.modeOptions('circle').steps),
        };
      }
    }
    feature.properties = { ...feature.properties, _drawActive: true, _drawDraft: true };
    delete feature.properties.center;
    delete feature.properties.radius;
    return feature;
  }

  private measurementFeatures(draft?: Feature): FeatureCollection {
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
            properties: { text: `总长 ${format(total)}` },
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
    for (const feature of this.store.getFeatures()) append(feature, feature.id !== undefined && this.selectedIds.has(feature.id));
    if (draft) append(draft, true);
    return collection(features);
  }

  private updateHelper(): void {
    const options = typeof this.config.helper === 'object' ? this.config.helper : {};
    const editing = this.mode === 'select' && this.selectedId !== undefined && options.edit;
    if (this.config.helper === false || this.config.visible === false || !this.helperPixel
      || (!this.isGeometryMode(this.mode) && !editing)) {
      this.helperElement.hidden = true;
      return;
    }
    let content = this.helperOverride;
    if (!content && editing) content = options.edit;
    if (!content && this.isGeometryMode(this.mode)) {
      const count = this.draft?.coordinates.length ?? 0;
      if (!count) content = options.draw ?? '单击开始绘制';
      else if ((this.mode === 'line' || this.mode === 'polygon') && count >= this.minPoints(this.mode)
        || ((this.mode === 'rectangle' || this.mode === 'circle') && count >= 1)) {
        content = options.drawFinish ?? '双击或按 Enter 完成，Esc 取消';
      } else content = options.drawContinue ?? '单击继续添加节点';
    }
    if (!content) {
      this.helperElement.hidden = true;
      return;
    }
    if (typeof content === 'string') {
      if (this.helperElement.textContent !== content) this.helperElement.textContent = content;
    } else if (!this.helperElement.contains(content)) this.helperElement.replaceChildren(content);
    this.helperElement.hidden = false;
    const container = this.map.getContainer();
    // translate(12px, 12px) 再偏移一次，clamp 需同时预留 CSS 偏移与两侧边距。
    const margin = 12;
    const left = Math.min(this.helperPixel[0], Math.max(margin, container.clientWidth - this.helperElement.offsetWidth - margin * 2));
    const top = Math.min(this.helperPixel[1], Math.max(margin, container.clientHeight - this.helperElement.offsetHeight - margin * 2));
    this.helperElement.style.left = `${Math.max(margin, left)}px`;
    this.helperElement.style.top = `${Math.max(margin, top)}px`;
  }

  private createButtons(): void {
    this.buttonEvents?.abort();
    this.buttonEvents = new AbortController();
    const controls = this.config.controls === false ? [] : (this.config.controls ?? DEFAULT_CONTROLS);
    const group = document.createElement('div');
    group.className = 'l7-control-group';
    for (const control of controls) {
      const builtIn = typeof control === 'string';
      const id = builtIn ? control : control.id;
      const label = builtIn ? CONTROL_LABELS[control] : control.label;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'l7-control-button l7-draw-button';
      button.dataset.action = id;
      button.title = label;
      button.setAttribute('aria-label', label);
      button.append(builtIn ? createDrawIcon(control) : control.icon);
      if (builtIn && MODE_BUTTONS.has(control)) button.setAttribute('aria-pressed', String(control === this.mode));
      button.addEventListener('click', (event) => {
        if (!builtIn) {
          control.onClick({ map: this.map, event });
          return;
        }
        if (MODE_BUTTONS.has(control)) this.setMode(control as DrawMode);
        else if (control === 'undo') this.undo();
        else if (control === 'redo') this.redo();
        else if (control === 'delete') this.deleteSelectedInteractive();
        else if (control === 'clear') this.clearInteractive();
        this.focusContainer();
      }, { signal: this.buttonEvents.signal });
      group.append(button);
    }
    this.toolbar.replaceChildren(group);
    this.updateToolbar();
  }

  private updateToolbar(): void {
    for (const button of this.toolbar.querySelectorAll<HTMLButtonElement>('button')) {
      const action = button.dataset.action as DrawControlButton;
      const active = MODE_BUTTONS.has(action) && action === this.mode;
      if (MODE_BUTTONS.has(action)) button.setAttribute('aria-pressed', String(active));
      button.style.color = active
        ? (this.config.activeIconColor ?? '')
        : (this.config.iconColor ?? '');
      if (action === 'undo') button.disabled = !this.canUndo();
      if (action === 'redo') button.disabled = !this.canRedo();
      if (action === 'delete') button.disabled = !this.selectedIds.size;
      if (action === 'clear') button.disabled = !this.store.length;
    }
  }

  private place(): void {
    const { position = 'top-left', offsetX = 0, offsetY = 0, visible = true } = this.config;
    const [x, y] = POSITION[position];
    this.host.dataset.direction = position.startsWith('left') || position.startsWith('right') ? 'vertical' : 'horizontal';
    this.host.style.left = `${x}%`;
    this.host.style.top = `${y}%`;
    this.host.style.transform = `translate(${-x}%, ${-y}%) translate(${offsetX}px, ${offsetY}px)`;
    this.host.hidden = !visible || this.config.controls === false;
  }

  private deleteSelectedInteractive(): void {
    if (!this.selectedIds.size) return;
    this.cancelDrag();
    const snapshot = this.store.getAll();
    const features = this.getSelectedFeatures();
    this.store.delete(this.getSelectedIds());
    this.recordHistory(snapshot);
    this.deselectFeature();
    this.emit('delete', { features });
    this.emitChange('delete');
    this.updateToolbar();
    this.scheduleRender();
  }

  private clearInteractive(): void {
    if (!this.store.length) return;
    this.cancelDrag();
    const snapshot = this.store.getAll();
    const features = snapshot.features;
    this.store.deleteAll();
    this.recordHistory(snapshot);
    this.deselectFeature();
    this.emit('clear', { features });
    this.emitChange('clear');
    this.updateToolbar();
    this.scheduleRender();
  }

  private attachEvents(): void {
    const container = this.map.getContainer();
    const options = { capture: true, signal: this.events.signal };
    container.addEventListener('pointerdown', this.onPointerDown, options);
    container.addEventListener('pointermove', this.onPointerMove, options);
    container.addEventListener('pointerup', this.onPointerUp, options);
    container.addEventListener('pointercancel', this.onPointerCancel, options);
    container.addEventListener('click', this.onClick, options);
    container.addEventListener('dblclick', this.onDoubleClick, options);
    container.addEventListener('contextmenu', this.onContextMenu, options);
    container.addEventListener('keydown', this.onKeyDown, options);
  }

  private ignored(event: Event): boolean {
    return this.destroyed || isMapControlTarget(event.target, this.map.getContainer());
  }

  private stop(event: Event): void {
    event.preventDefault();
    event.stopImmediatePropagation();
  }

  private pixel(event: MouseEvent): Position {
    const rect = this.map.getContainer().getBoundingClientRect();
    return [event.clientX - rect.left, event.clientY - rect.top];
  }

  private coordinates(event: MouseEvent): Position | null {
    return this.map.unproject(this.pixel(event));
  }

  private snappedPosition(position: Position | null, pixel: Position, excludeIds: readonly FeatureId[] = []): Position | null {
    const options = this.config.snapping;
    if (!position || !options) return position;
    const custom = options.toCustom?.(position);
    if (custom) return this.applySnapFeedback(custom, position);
    const source = options.data ?? 'draw';
    const excluded = new Set(excludeIds);
    const input = source === 'draw'
      ? this.store.getFeatures()
      : typeof source === 'function' ? source(position) : source;
    const inputFeatures = 'features' in input ? input.features : input;
    const features = inputFeatures.filter((feature) => !excluded.has(feature.id!)
      && (options.filter?.(feature) ?? feature.properties?.snapIgnore !== true));
    let snapped = findSnapPosition(position, pixel, {
      features,
      project: (coordinates) => this.map.project(coordinates),
      unproject: (pixel) => this.map.unproject(pixel),
      toCoordinate: options.toCoordinate ?? true,
      toLine: options.toLine ?? true,
      toMidpoint: options.toMidpoint ?? false,
      coordinateTolerance: options.coordinateTolerance ?? 12,
      lineTolerance: options.lineTolerance ?? 10,
      extraCoordinates: this.draft?.coordinates.slice(0, 1),
    });
    if (options.toDegree && samePosition(snapped, position) && this.draft?.coordinates.length) {
      const coordinates = this.draft.coordinates;
      snapped = snapAngleToDegree(
        position,
        coordinates[coordinates.length - 1],
        options.toDegree.degree,
        options.toDegree.backTracking ?? false,
        coordinates[coordinates.length - 2],
        { project: (coordinates) => this.map.project(coordinates), unproject: (pixel) => this.map.unproject(pixel) },
      );
    }
    return this.applySnapFeedback(snapped, position);
  }

  private applySnapFeedback(snapped: Position, original: Position): Position {
    const active = !samePosition(snapped, original);
    if (active && (!this.snapGuide || !samePosition(this.snapGuide, snapped))) {
      this.snapGuide = [...snapped];
      this.emit('snap', { position: snapped });
    } else if (!active) this.clearSnapFeedback();
    if (active) this.snapGuide = [...snapped];
    return snapped;
  }

  private clearSnapFeedback(): void {
    if (!this.snapGuide) return;
    const position = this.snapGuide;
    this.snapGuide = undefined;
    this.emit('unsnap', { position });
  }

  private readonly onPointerDown = (event: PointerEvent): void => {
    if (this.ignored(event) || event.button !== 0) return;
    this.pointerType = event.pointerType || 'mouse';
    if (this.pointerType === 'touch') {
      if (this.config.touchEnabled === false) return;
      if (this.activeTouchId !== undefined && this.activeTouchId !== event.pointerId) {
        this.stop(event);
        return;
      }
      this.activeTouchId = event.pointerId;
      this.activeTouchPixel = this.pixel(event);
      this.updateTouchAction();
    }
    this.suppressClick = false;
    this.focusContainer();
    const position = this.coordinates(event);
    if (!position) return;
    if (this.isGeometryMode(this.mode)) {
      this.stop(event);
      const interaction = this.modeOptions(this.mode).interaction ?? 'click-move';
      if (interaction !== 'click-move') {
        this.pointerDraft = {
          pointerId: event.pointerId, start: this.snappedPosition(position, this.pixel(event))!, startPixel: this.pixel(event),
          dragging: false, lastTime: 0,
        };
        this.map.getContainer().setPointerCapture(event.pointerId);
      }
      return;
    }
    if (this.mode !== 'select') return;
    const pixel = this.pixel(event);
    let handle = this.hitHandle(pixel);
    if (handle) {
      this.stop(event);
      this.suppressClick = true;
      const insertedMidpoint = handle.kind === 'midpoint';
      let historySnapshot: FeatureCollection | undefined;
      if (insertedMidpoint) {
        const feature = this.store.get(handle.featureId)!;
        const inserted = insertMidpoint(feature, handle);
        if (!this.validate(inserted, 'commit')) return;
        historySnapshot = this.store.getAll();
        this.store.update(inserted);
        handle = {
          ...handle,
          kind: 'vertex',
          index: handle.index + 1,
          coordPath: handle.coordPath?.map((value, index, path) => index === path.length - 1 ? value + 1 : value),
        };
      }
      const original = this.store.get(handle.featureId)!;
      this.beginDrag(original, position, event.pointerId, handle, insertedMidpoint, historySnapshot);
      return;
    }
    const feature = this.hitFeature(pixel);
    if (feature) {
      this.stop(event);
      this.suppressClick = true;
      const id = feature.id!;
      if (event.shiftKey) {
        const ids = new Set(this.selectedIds);
        if (ids.has(id)) ids.delete(id);
        else ids.add(id);
        this.setSelection([...ids], ids.has(id) ? id : [...ids][ids.size - 1]);
        if (!ids.has(id)) return;
      } else if (!this.selectedIds.has(id)) this.selectFeature(id);
      else if (this.selectedId !== id) this.setSelection([...this.selectedIds], id);
      if ((this.config.editable ?? true) && (this.config.edit?.draggable ?? true)) {
        this.beginDrag(feature, position, event.pointerId);
      }
    } else if (event.shiftKey && (this.config.boxSelect ?? true)) {
      this.stop(event);
      this.suppressClick = true;
      this.boxSelect = { pointerId: event.pointerId, startPixel: pixel, currentPixel: pixel };
      this.map.getContainer().setPointerCapture(event.pointerId);
      this.setCursor('crosshair');
      this.scheduleRender();
    }
  };

  private readonly onPointerMove = (event: PointerEvent): void => {
    if (this.ignored(event) || (event.pointerType === 'touch' && this.config.touchEnabled === false)) return;
    if (event.pointerType === 'touch' && this.activeTouchId !== undefined && this.activeTouchId !== event.pointerId) {
      this.stop(event);
      return;
    }
    this.helperPixel = this.pixel(event);
    this.updateHelper();
    if (this.boxSelect) {
      if (this.boxSelect.pointerId !== event.pointerId) return;
      this.stop(event);
      this.boxSelect.currentPixel = this.pixel(event);
      this.scheduleRender();
      return;
    }
    if ((this.activeDrag && this.activeDrag.pointerId !== event.pointerId)
      || (this.pointerDraft && this.pointerDraft.pointerId !== event.pointerId)) return;
    const position = this.coordinates(event);
    if (!position) return;
    if (this.activeDrag) {
      this.stop(event);
      const excludeIds = this.activeDrag.originals.map((feature) => feature.id!);
      const snapped = this.snappedPosition(position, this.pixel(event), excludeIds)!;
      this.moveActiveDrag(snapped);
      return;
    }
    if (this.pointerDraft) {
      this.stop(event);
      this.movePointerDraft(this.snappedPosition(position, this.pixel(event))!, event.timeStamp);
      return;
    }
    if (this.isGeometryMode(this.mode)) {
      if (this.draft) {
        this.stop(event);
        this.draft.pointer = this.snappedPosition(position, this.pixel(event))!;
        this.scheduleRender();
      }
      return;
    }
    if (this.mode === 'select') {
      const handle = this.hitHandle(this.pixel(event));
      const hovered = handle ? undefined : this.hitFeature(this.pixel(event));
      const hoveredId = hovered?.id;
      if (hoveredId !== this.hoveredId) {
        this.hoveredId = hoveredId;
        this.scheduleRender();
      }
      this.setCursor(handle ? 'move' : hovered ? 'grab' : undefined);
    }
  };

  private readonly onPointerUp = (event: PointerEvent): void => {
    if (event.pointerType === 'touch' && this.activeTouchId !== undefined && this.activeTouchId !== event.pointerId) {
      this.stop(event);
      return;
    }
    if ((this.activeDrag && this.activeDrag.pointerId !== event.pointerId)
      || (this.pointerDraft && this.pointerDraft.pointerId !== event.pointerId)) return;
    if (this.activeTouchId === event.pointerId) {
      this.activeTouchId = undefined;
      this.updateTouchAction();
    }
    if (this.boxSelect) {
      if (this.boxSelect.pointerId !== event.pointerId) return;
      this.stop(event);
      this.finishBoxSelect();
      return;
    }
    if (this.activeDrag) {
      this.stop(event);
      this.finishDrag();
      return;
    }
    if (this.pointerDraft) {
      this.stop(event);
      const pointer = this.pointerDraft;
      if (pointer.dragging) {
        this.suppressClick = true;
        this.finishDrawing();
      }
      this.pointerDraft = undefined;
      if (this.map.getContainer().hasPointerCapture(event.pointerId)) this.map.getContainer().releasePointerCapture(event.pointerId);
      return;
    }
    if (this.pointerType === 'touch' && event.pointerType === 'touch' && this.config.touchEnabled !== false) {
      const downPixel = this.activeTouchPixel;
      const upPixel = this.pixel(event);
      if (downPixel && upPixel && pixelDistance(downPixel, upPixel) <= (this.config.touchBuffer ?? 25)) {
        if (this.isGeometryMode(this.mode)
          && (this.modeOptions(this.mode).interaction ?? 'click-move') === 'click-move') {
          const position = this.snappedPosition(this.coordinates(event), upPixel);
          if (position) {
            this.suppressClick = true;
            this.handleGeometryTap(event, position, upPixel);
          }
        } else if (this.mode === 'select' && !this.hitFeature(upPixel)) {
          this.suppressClick = true;
          this.deselectFeature();
        }
      }
    }
  };

  private readonly onPointerCancel = (event: PointerEvent): void => {
    if (event.pointerType === 'touch' && this.activeTouchId !== undefined && this.activeTouchId !== event.pointerId) {
      this.stop(event);
      return;
    }
    if ((this.activeDrag && this.activeDrag.pointerId !== event.pointerId)
      || (this.pointerDraft && this.pointerDraft.pointerId !== event.pointerId)) return;
    if (this.activeTouchId === event.pointerId) {
      this.activeTouchId = undefined;
      this.updateTouchAction();
    }
    if (this.activeDrag || this.boxSelect || this.pointerDraft) {
      this.stop(event);
      this.cancelDrag();
      this.abortDrawing();
    }
  };

  private readonly onClick = (event: MouseEvent): void => {
    if (this.ignored(event) || (this.pointerType === 'touch' && this.config.touchEnabled === false)) return;
    if (this.suppressClick) {
      this.stop(event);
      this.suppressClick = false;
      return;
    }
    if (this.isGeometryMode(this.mode)) {
      this.stop(event);
      const position = this.snappedPosition(this.coordinates(event), this.pixel(event));
      if (!position || !this.canCreate()) {
        if (!this.canCreate()) this.reportError(new Error('[l7] 已达到最大绘制数量'));
        return;
      }
      if ((this.modeOptions(this.mode).interaction ?? 'click-move') === 'click-drag') return;
      this.handleGeometryTap(event, position, this.pixel(event));
      return;
    }
    if (this.mode === 'select' && !this.hitFeature(this.pixel(event))) this.deselectFeature();
  };

  /** 单击/触屏 tap 的统一绘制入口；触屏在 pointerup 直接调用，不依赖兼容 click。 */
  private handleGeometryTap(event: MouseEvent | PointerEvent, position: Position, pixel: Position): void {
    if (!this.isGeometryMode(this.mode)) return;
    if (this.mode === 'point') {
      // 双击尾击与连续快速点击同一位置时去重，避免堆叠重复点。
      const last = this.lastPointAt;
      if (last && samePosition(last.position, position) && event.timeStamp - last.time < 500) return;
      this.lastPointAt = { position: [...position] as Position, time: event.timeStamp };
      this.draft = { mode: 'point', coordinates: [position] };
      this.emit('drawstart');
      this.finishDrawing();
      return;
    }
    if (this.draft && (this.mode === 'line' || this.mode === 'polygon')) {
      const first = this.draft.coordinates[0];
      const firstPixel = this.map.project(first);
      const tolerance = this.pointerType === 'touch'
        ? (this.config.touchBuffer ?? 25)
        : (this.config.pointerTolerance ?? 10);
      if (this.pointerType === 'touch') {
        // 触屏连续两次 tap 同一位置：直接以现有节点完成，不依赖 dblclick 兼容事件。
        const lastPixel = this.map.project(this.draft.coordinates[this.draft.coordinates.length - 1]);
        if (lastPixel && pixelDistance(pixel, lastPixel) <= tolerance
          && this.draft.coordinates.length >= this.minPoints(this.mode)) {
          this.finishDrawing();
          return;
        }
      }
      if (firstPixel && pixelDistance(pixel, firstPixel) <= tolerance
        && this.draft.coordinates.length >= this.minPoints(this.mode)) {
        this.draft.pointer = undefined;
        this.finishDrawing();
        return;
      }
    }
    if (!this.validateDraftNode(this.mode, this.draft ? [...this.draft.coordinates, position] : [position])) return;
    this.startDraft(this.mode, position);
    if ((this.mode === 'rectangle' || this.mode === 'circle') && this.draft!.coordinates.length === 2) {
      this.finishDrawing();
      return;
    }
    const maxPoints = this.modeOptions(this.mode).maxPoints;
    if (maxPoints !== undefined && this.draft!.coordinates.length >= maxPoints) this.finishDrawing();
  }

  private readonly onKeyDown = (event: KeyboardEvent): void => {
    if (this.destroyed || this.config.keyboard === false || this.ignored(event)) return;
    const key = event.key.toLowerCase();
    if ((event.ctrlKey || event.metaKey) && key === 'z') {
      const restored = event.shiftKey ? this.redo() : this.undo();
      if (restored) this.stop(event);
      return;
    }
    if (key === 'escape') {
      if (this.activeDrag || this.boxSelect || this.pointerDraft) {
        this.cancelDrag();
        if (this.draft) this.abortDrawing();
      } else if (this.draft) this.abortDrawing();
      else this.deselectFeature();
      this.stop(event);
    } else if (key === 'enter' && this.draft) {
      this.finishDrawing();
      this.stop(event);
    } else if ((key === 'delete' || key === 'backspace') && this.selectedIds.size) {
      this.deleteSelectedInteractive();
      this.stop(event);
    }
  };

  private readonly onDoubleClick = (event: MouseEvent): void => {
    if (this.ignored(event) || (this.pointerType === 'touch' && this.config.touchEnabled === false)
      || !this.isGeometryMode(this.mode)) return;
    this.stop(event);
    if (this.draft && (this.mode === 'line' || this.mode === 'polygon')) {
      this.finishDrawing();
    }
  };

  private readonly onContextMenu = (event: MouseEvent): void => {
    if (this.ignored(event)) return;
    if (this.isGeometryMode(this.mode)) {
      this.stop(event);
      return;
    }
    if (this.mode !== 'select' || !(this.config.editable ?? true)
      || !(this.config.edit?.coordinates?.deletable ?? true)) return;
    const handle = this.hitHandle(this.pixel(event));
    if (!handle || handle.kind !== 'vertex') return;
    this.stop(event);
    const feature = this.store.get(handle.featureId)!;
    const next = removeVertex(feature, handle);
    if (!next || !this.validate(next, 'commit')) {
      if (!next) this.reportError(new Error('[l7] 不能删除节点，否则会低于最小节点数'), feature, 'commit');
      return;
    }
    const snapshot = this.store.getAll();
    this.store.update(next);
    this.recordHistory(snapshot);
    this.emit('vertexremove', { feature: next, vertex: handle.coordinates });
    this.emitChange('removeVertex', next);
    this.scheduleRender();
  };

  private beginDrag(
    feature: Feature,
    position: Position,
    pointerId: number,
    handle?: DrawHandle,
    insertedMidpoint = false,
    historySnapshot?: FeatureCollection,
  ): void {
    const originals = !handle && this.selectedIds.has(feature.id!)
      ? this.getSelectedIds().map((id) => this.store.get(id)!)
      : [feature];
    this.activeDrag = {
      featureId: feature.id!, original: feature, current: feature, originals, currents: originals,
      handle, start: position, pointerId, moved: false, historySnapshot, insertedMidpoint,
    };
    this.map.getContainer().setPointerCapture(pointerId);
    this.setCursor('move');
    this.emit('dragstart', { feature, features: originals });
  }

  private moveActiveDrag(position: Position): void {
    const drag = this.activeDrag!;
    let next: Feature[];
    if (drag.handle) {
      const mode = featureMode(drag.current);
      next = [moveHandle(drag.current, drag.handle, position, this.modeOptions(mode).steps)];
    } else {
      const delta: Position = [position[0] - drag.start[0], position[1] - drag.start[1]];
      next = drag.originals.map((feature) => moveFeature(feature, delta));
    }
    if (next.every((feature, index) => sameGeometry(feature, drag.currents[index]))) return;
    if (next.some((feature) => !this.validate(feature, 'provisional'))) return;
    drag.historySnapshot ??= this.store.getAll();
    drag.currents = next;
    drag.current = next.find((feature) => feature.id === drag.featureId)!;
    drag.moved = true;
    for (const feature of next) this.store.update(feature);
    this.emit('dragging', { feature: drag.current, features: next });
    this.scheduleRender();
  }

  private finishDrag(): void {
    const drag = this.activeDrag!;
    const container = this.map.getContainer();
    if (container.hasPointerCapture(drag.pointerId)) container.releasePointerCapture(drag.pointerId);
    this.activeDrag = undefined;
    let features = drag.currents;
    const valid = !drag.moved || !features.some((feature) => !this.validate(feature, 'commit'));
    if (!valid) {
      if (drag.historySnapshot) this.store.set(drag.historySnapshot);
      else for (const feature of drag.originals) this.store.update(feature);
      features = drag.historySnapshot?.features ?? drag.originals;
    }
    const current = features.find((feature) => feature.id === drag.featureId)!;
    this.emit('dragend', { feature: current, features });
    this.updateCursor();
    if (valid && (drag.moved || drag.insertedMidpoint)) {
      if (drag.historySnapshot) this.recordHistory(drag.historySnapshot);
      if (drag.insertedMidpoint) {
        this.emit('vertexadd', { feature: drag.original, vertex: drag.handle?.coordinates });
        this.emitChange('addVertex', drag.original);
      }
      if (drag.moved) {
        const action = drag.handle ? 'changeCoordinates' : 'move';
        for (const feature of features) {
          this.emit('update', { feature, action });
          this.emitChange(action, feature);
        }
      }
    }
    this.clearSnapFeedback();
    this.scheduleRender();
  }

  private cancelDrag(): void {
    const drag = this.activeDrag;
    const container = this.map.getContainer();
    if (drag) {
      if (drag.historySnapshot) this.store.set(drag.historySnapshot);
      else for (const feature of drag.originals) this.store.update(feature);
      if (container.hasPointerCapture(drag.pointerId)) container.releasePointerCapture(drag.pointerId);
      this.activeDrag = undefined;
    }
    if (this.boxSelect) {
      if (container.hasPointerCapture(this.boxSelect.pointerId)) container.releasePointerCapture(this.boxSelect.pointerId);
      this.boxSelect = undefined;
    }
    this.pointerDraft = undefined;
    this.clearSnapFeedback();
    this.updateCursor();
  }

  private finishBoxSelect(): void {
    const box = this.boxSelect!;
    const container = this.map.getContainer();
    if (container.hasPointerCapture(box.pointerId)) container.releasePointerCapture(box.pointerId);
    this.boxSelect = undefined;
    const left = Math.min(box.startPixel[0], box.currentPixel[0]);
    const right = Math.max(box.startPixel[0], box.currentPixel[0]);
    const top = Math.min(box.startPixel[1], box.currentPixel[1]);
    const bottom = Math.max(box.startPixel[1], box.currentPixel[1]);
    const ids = new Set(this.selectedIds);
    let primary = this.selectedId;
    for (const feature of this.store.getFeatures()) {
      if (!this.featureIntersectsBox(feature, left, right, top, bottom)) continue;
      ids.add(feature.id!);
      primary = feature.id;
    }
    this.setSelection([...ids], primary);
    this.updateCursor();
    this.scheduleRender();
  }

  private featureIntersectsBox(feature: Feature, left: number, right: number, top: number, bottom: number): boolean {
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (const path of geometryPaths(feature)) {
      for (const position of path) {
        const pixel = this.map.project(position);
        if (!pixel) continue;
        minX = Math.min(minX, pixel[0]);
        minY = Math.min(minY, pixel[1]);
        maxX = Math.max(maxX, pixel[0]);
        maxY = Math.max(maxY, pixel[1]);
      }
    }
    return maxX >= left && minX <= right && maxY >= top && minY <= bottom;
  }

  private movePointerDraft(position: Position, time: number): void {
    const pointer = this.pointerDraft!;
    const mode = this.mode as DrawGeometryMode;
    const sample = this.modeOptions(mode).dragSample;
    if (!pointer.dragging && pixelDistance(pointer.startPixel, this.map.project(position) ?? pointer.startPixel) < 3) return;
    if (pointer.dragging && time - pointer.lastTime < (sample?.interval ?? 40)) return;
    if (!pointer.dragging) {
      pointer.dragging = true;
      this.draft = { mode, coordinates: [[...pointer.start]], pointer: position };
      this.emit('drawstart');
    } else if (this.draft) {
      const previous = this.draft.coordinates[this.draft.coordinates.length - 1];
      const previousPixel = this.map.project(previous);
      const currentPixel = this.map.project(position);
      if ((mode === 'line' || mode === 'polygon') && previousPixel && currentPixel
        && pixelDistance(previousPixel, currentPixel) >= (sample?.distance ?? 12)) {
        this.draft.coordinates.push([...position]);
      }
      this.draft.pointer = position;
    }
    pointer.lastTime = time;
    this.scheduleRender();
  }

  private hitHandle(pixel: Position): DrawHandle | undefined {
    if (this.selectedId === undefined || !(this.config.editable ?? true)) return undefined;
    const feature = this.store.get(this.selectedId);
    if (!feature) return undefined;
    const tolerance = this.pointerType === 'touch'
      ? (this.config.touchBuffer ?? 25)
      : (this.config.pointerTolerance ?? 10);
    return getHandles(feature, this.config.edit?.coordinates?.midpoints ?? true)
      .filter((handle) => {
        if (handle.kind === 'midpoint') return this.config.edit?.coordinates?.midpoints ?? true;
        if (handle.kind === 'center' || feature.geometry.type === 'Point' || feature.geometry.type === 'MultiPoint') {
          return this.config.edit?.draggable ?? true;
        }
        return this.config.edit?.coordinates?.draggable ?? true;
      })
      .find((handle) => {
        const projected = this.map.project(handle.coordinates);
        return projected && pixelDistance(pixel, projected) <= tolerance;
      });
  }

  private hitFeature(pixel: Position): Feature | undefined {
    const features = this.store.getFeatures();
    const tolerance = this.pointerType === 'touch'
      ? (this.config.touchBuffer ?? 25)
      : (this.config.pointerTolerance ?? 10);
    for (let index = features.length - 1; index >= 0; index--) {
      const feature = features[index];
      const type = feature.geometry.type;
      if (type === 'Point' || type === 'MultiPoint') {
        for (const path of geometryPaths(feature)) {
          const point = this.map.project(path[0]);
          if (point && pixelDistance(pixel, point) <= tolerance) return feature;
        }
      } else if (type === 'LineString' || type === 'MultiLineString') {
        for (const coordinates of geometryPaths(feature)) {
          const points = coordinates.map((position) => this.map.project(position));
          for (let i = 1; i < points.length; i++) {
            const start = points[i - 1];
            const end = points[i];
            if (start && end && segmentDistance(pixel, start, end) <= tolerance) return feature;
          }
        }
      } else {
        const polygons = feature.geometry.type === 'Polygon'
          ? [feature.geometry.coordinates]
          : feature.geometry.type === 'MultiPolygon' ? feature.geometry.coordinates : [];
        for (const polygon of polygons) {
          const rings = polygon.map((coordinates) => coordinates.map((position) => this.map.project(position))
            .filter((position): position is Position => Boolean(position)));
          const [outer, ...holes] = rings;
          if (outer?.length >= 3 && insidePolygon(pixel, outer)
            && !holes.some((ring) => ring.length >= 3 && insidePolygon(pixel, ring))) return feature;
          for (const ring of rings) {
            for (let i = 1; i < ring.length; i++) {
              if (segmentDistance(pixel, ring[i - 1], ring[i]) <= tolerance) return feature;
            }
          }
        }
      }
    }
    return undefined;
  }

  private updateTouchAction(): void {
    const container = this.map.getContainer();
    container.style.touchAction = this.config.touchEnabled !== false
      && (this.isGeometryMode(this.mode) || this.activeTouchId !== undefined)
      ? 'none'
      : this.previousTouchAction;
  }

  private focusContainer(): void {
    if (this.config.keyboard !== false) this.map.getContainer().focus({ preventScroll: true });
  }

  private updateCursor(): void {
    this.setCursor(this.isGeometryMode(this.mode) ? 'crosshair' : undefined);
  }

  private setCursor(cursor?: 'crosshair' | 'move' | 'grab'): void {
    const container = this.map.getContainer();
    container.classList.remove('l7-draw-cursor-crosshair', 'l7-draw-cursor-move', 'l7-draw-cursor-grab');
    container.style.cursor = '';
    if (cursor) container.classList.add(`l7-draw-cursor-${cursor}`);
  }
}
