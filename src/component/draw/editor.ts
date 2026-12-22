import type { Feature, FeatureCollection, FeatureId, Position } from '../../source';
import { DrawHistory } from './history';
import { DrawStore } from './store';
import type {
  DrawConfig,
  DrawDraft,
  DrawEventHandler,
  DrawEventName,
  DrawEventPayload,
  DrawGeometryMode,
  DrawMode,
  DrawModeOptions,
  DrawModeState,
  DrawValidationPhase,
  DrawValidationResult,
} from './types';
import {
  createCircle,
  createFeature,
  featureMode,
  geometryBounds,
  getDraftCoordinates,
  insertMidpoint,
  isGeometryMode,
  moveFeature,
  moveHandle,
  removeVertex,
  sameGeometry,
  samePosition,
  validateFeatureConstraints,
  type DrawHandle,
} from './utils';

interface EditTransaction {
  featureId: FeatureId;
  original: Feature;
  current: Feature;
  originals: Feature[];
  currents: Feature[];
  handle?: DrawHandle;
  start: Position;
  moved: boolean;
  historySnapshot?: FeatureCollection;
  insertedMidpoint: boolean;
}

interface DrawEditorEffects {
  isDestroyed(): boolean;
  cancelGesture(): void;
  clearDraftGesture(): void;
  clearHover(): void;
  clearSnapFeedback(): void;
  updateCursor(): void;
  updateTouchAction(): void;
  updateToolbar(): void;
  render(): void;
}

export class DrawEditor {
  private readonly store: DrawStore;
  private readonly history: DrawHistory;
  private readonly listeners = new globalThis.Map<DrawEventName, Set<DrawEventHandler>>();
  private mode: DrawMode;
  private sessionModeOptions: DrawModeOptions = {};
  private selectedId?: FeatureId;
  private readonly selectedIds = new Set<FeatureId>();
  private draft?: { mode: DrawGeometryMode; coordinates: Position[]; pointer?: Position };
  private activeEdit?: EditTransaction;

  constructor(private readonly readConfig: () => DrawConfig, private readonly effects: DrawEditorEffects) {
    const { data, history, mode = 'select' } = this.config;
    this.store = new DrawStore(data);
    this.history = new DrawHistory(history === false ? 100 : history?.maxSize);
    this.mode = mode;
  }

  private get config(): DrawConfig {
    return this.readConfig();
  }

  get features(): readonly Feature[] {
    return this.store.getFeatures();
  }

  get selection(): ReadonlySet<FeatureId> {
    return this.selectedIds;
  }

  get primaryId(): FeatureId | undefined {
    return this.selectedId;
  }

  get primaryFeature(): Feature | undefined {
    return this.selectedId === undefined ? undefined : this.store.get(this.selectedId);
  }

  get currentDraft(): DrawDraft | undefined {
    return this.draft;
  }

  updateHistoryOptions(previous: DrawConfig['history']): void {
    const history = this.config.history;
    if (history === false) return;
    const previousMaxSize = previous === false ? undefined : previous?.maxSize;
    if (previousMaxSize !== history?.maxSize) this.history.setMaxSize(history?.maxSize);
  }

  clearListeners(): void {
    this.listeners.clear();
  }

  getMode(): DrawMode {
    return this.mode;
  }

  getModeState(): DrawModeState {
    return this.draft && (this.draft.coordinates.length > 0 || this.draft.pointer) ? 'drawing' : 'ready';
  }

  setMode(mode: DrawMode, options: DrawModeOptions = {}): void {
    if (this.effects.isDestroyed()) return;
    if (this.draft) this.abortDrawing();
    this.effects.cancelGesture();
    this.effects.clearHover();
    this.effects.clearSnapFeedback();
    if (mode !== 'select') this.deselectFeature();
    this.mode = mode;
    this.sessionModeOptions = options;
    this.emit('modechange');
    this.effects.updateCursor();
    this.effects.updateTouchAction();
    this.effects.updateToolbar();
    this.effects.render();
  }

  finishDrawing(): Feature | undefined {
    const draft = this.draft;
    if (!draft || this.effects.isDestroyed()) return undefined;
    const coordinates = getDraftCoordinates(draft);
    const required = this.minPoints(draft.mode);
    if (coordinates.length < required) {
      this.reportError(new Error(`[l7] Minimum vertices for ${draft.mode}: ${required}`), undefined, 'finish', draft.mode);
      return undefined;
    }
    if ((draft.mode === 'rectangle' || draft.mode === 'circle') && samePosition(coordinates[0], coordinates[1])) {
      this.reportError(new Error('[l7] Shape size must be positive'), undefined, 'finish', draft.mode);
      return undefined;
    }
    if (!this.canCreate()) {
      this.reportError(new Error('[l7] Drawing limit reached'), undefined, 'finish', draft.mode);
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
    this.effects.clearDraftGesture();
    this.effects.clearSnapFeedback();
    this.emit('drawend', { feature: created });
    this.emit('create', { feature: created });
    this.emitChange('create', created);

    const continueDrawing = options.continueDrawing ?? draft.mode === 'point';
    if (continueDrawing && this.canCreate()) {
      this.deselectFeature();
    } else {
      this.mode = 'select';
      this.sessionModeOptions = {};
      this.emit('modechange');
      if (this.config.autoActive ?? true) this.selectFeature(id);
    }
    this.effects.updateCursor();
    this.effects.updateToolbar();
    this.effects.render();
    return created;
  }

  abortDrawing(): void {
    if (!this.draft) return;
    this.draft = undefined;
    this.effects.clearDraftGesture();
    this.effects.clearSnapFeedback();
    this.emit('drawabort');
    this.effects.updateCursor();
    this.effects.render();
  }

  removeLastPoint(): void {
    if (!this.draft) return;
    this.draft.coordinates.pop();
    if (!this.draft.coordinates.length) this.draft = undefined;
    this.effects.render();
  }

  appendCoordinates(coordinates: Position[]): void {
    if (!isGeometryMode(this.mode)) return;
    for (const position of coordinates) {
      if (this.mode === 'point') {
        this.placePoint(position);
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
    this.effects.render();
  }

  add(input: Feature | FeatureCollection): FeatureId[] {
    this.effects.cancelGesture();
    const snapshot = this.store.getAll();
    const ids = this.store.add(input);
    this.recordHistory(snapshot);
    this.emitChange('add');
    this.effects.updateToolbar();
    this.effects.render();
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
    this.effects.cancelGesture();
    const snapshot = this.store.getAll();
    this.store.set(data);
    this.recordHistory(snapshot);
    this.reconcileSelection();
    this.emitChange('set');
    this.effects.updateToolbar();
    this.effects.render();
  }

  delete(ids: FeatureId | readonly FeatureId[]): void {
    const targets = new Set(Array.isArray(ids) ? ids : [ids]);
    if (!this.store.getFeatures().some((feature) => targets.has(feature.id!))) return;
    this.effects.cancelGesture();
    const snapshot = this.store.getAll();
    this.store.delete(ids);
    this.recordHistory(snapshot);
    this.reconcileSelection();
    this.emitChange('delete');
    this.effects.updateToolbar();
    this.effects.render();
  }

  deleteAll(): void {
    this.removeFeatures('all');
  }

  deleteSelected(): void {
    this.removeFeatures('selected');
  }

  removeFeatures(scope: 'all' | 'selected', interactive = false): void {
    const selected = scope === 'selected';
    if (selected ? !this.selectedIds.size : !this.store.length) return;
    this.effects.cancelGesture();
    const snapshot = this.store.getAll();
    const features = interactive ? (selected ? this.getSelectedFeatures() : snapshot.features) : undefined;
    if (selected) this.store.delete(this.getSelectedIds());
    else this.store.deleteAll();

    // History and deselection update the toolbar at different event boundaries.
    const needsToolbarUpdate = this.config.history === false && !this.selectedIds.size;
    this.recordHistory(snapshot);
    this.deselectFeature();
    const event = selected ? 'delete' : 'clear';
    if (interactive) this.emit(event, { features });
    this.emitChange(interactive || selected ? event : 'deleteAll');
    if (needsToolbarUpdate) this.effects.updateToolbar();
    this.effects.render();
  }

  setFeatureProperty(id: FeatureId, property: string, value: unknown): void {
    this.effects.cancelGesture();
    const snapshot = this.store.getAll();
    const feature = this.store.setProperty(id, property, value);
    this.recordHistory(snapshot);
    this.emitChange('propertychange', feature);
    this.effects.render();
  }

  canUndo(): boolean {
    return this.config.history !== false && this.history.canUndo;
  }

  canRedo(): boolean {
    return this.config.history !== false && this.history.canRedo;
  }

  undo(): boolean {
    if (this.config.history === false) return false;
    this.effects.cancelGesture();
    return this.restoreHistory(this.history.undo(this.store.getAll()), 'undo');
  }

  redo(): boolean {
    if (this.config.history === false) return false;
    this.effects.cancelGesture();
    return this.restoreHistory(this.history.redo(this.store.getAll()), 'redo');
  }

  private restoreHistory(data: FeatureCollection | undefined, action: 'undo' | 'redo'): boolean {
    if (!data || this.config.history === false) return false;
    this.abortDrawing();
    this.effects.cancelGesture();
    this.store.set(data);
    this.reconcileSelection();
    this.emitChange(action);
    this.effects.updateToolbar();
    this.effects.render();
    return true;
  }

  private recordHistory(snapshot: FeatureCollection = this.store.getAll()): void {
    if (this.config.history === false) return;
    this.history.record(snapshot);
    this.effects.updateToolbar();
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

  setSelection(ids: readonly FeatureId[], primary?: FeatureId, emitLegacy = true): void {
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
    this.effects.updateToolbar();
    this.effects.render();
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

  modeOptions(mode: DrawGeometryMode): DrawModeOptions {
    return { ...this.config.modeOptions?.[mode], ...this.sessionModeOptions };
  }

  minPoints(mode: DrawGeometryMode): number {
    const defaults = mode === 'line' ? 2 : mode === 'polygon' ? 3 : mode === 'point' ? 1 : 2;
    return this.modeOptions(mode).minPoints ?? defaults;
  }

  private validateDraftNode(mode: DrawGeometryMode, coordinates: Position[]): boolean {
    // Validate incomplete drafts as points so boundary checks apply before size checks.
    let candidate: Feature;
    if (coordinates.length >= this.minPoints(mode)) candidate = createFeature(mode, coordinates);
    else {
      candidate = { type: 'Feature', geometry: { type: 'Point', coordinates: [...coordinates[coordinates.length - 1]] }, properties: {} };
    }
    return this.validate(candidate, 'provisional', mode);
  }

  canCreate(): boolean {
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
    this.effects.render();
  }

  private validate(feature: Feature, phase: DrawValidationPhase, mode = featureMode(feature)): boolean {
    const constraintError = validateFeatureConstraints(feature, this.config.constraints);
    const result: DrawValidationResult | undefined = constraintError
      ? { valid: false, reason: constraintError }
      : this.modeOptions(mode).validate?.(feature, { mode, phase });
    const valid = result === undefined || result === true || (typeof result === 'object' && result.valid);
    if (!valid) {
      const reason = typeof result === 'object' ? result.reason : undefined;
      this.reportError(new Error(reason ?? '[l7] Invalid geometry'), feature, phase, mode);
    }
    return valid;
  }

  reportError(error: Error, feature?: Feature, phase?: DrawValidationPhase, mode?: DrawMode): void {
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

  emit(event: DrawEventName, payload: Partial<DrawEventPayload> = {}): void {
    const full: DrawEventPayload = { mode: this.mode, data: this.getAll(), ...payload };
    for (const handler of this.listeners.get(event) ?? []) handler(full);
  }

  private withBBox(feature: Feature): Feature {
    if (!this.config.bbox) return feature;
    return { ...feature, bbox: geometryBounds(feature) } as Feature;
  }

  placePoint(position: Position): void {
    this.draft = { mode: 'point', coordinates: [[...position]] };
    this.emit('drawstart');
    this.finishDrawing();
  }

  addTapVertex(mode: DrawGeometryMode, position: Position): void {
    if (!this.validateDraftNode(mode, this.draft ? [...this.draft.coordinates, position] : [position])) return;
    this.startDraft(mode, position);
    if ((mode === 'rectangle' || mode === 'circle') && this.draft!.coordinates.length === 2) {
      this.finishDrawing();
      return;
    }
    const maxPoints = this.modeOptions(mode).maxPoints;
    if (maxPoints !== undefined && this.draft!.coordinates.length >= maxPoints) this.finishDrawing();
  }

  startSampledDraft(mode: DrawGeometryMode, start: Position, position: Position): void {
    this.draft = { mode, coordinates: [[...start]], pointer: position };
    this.emit('drawstart');
  }

  previewDraft(position: Position | undefined, append = false): void {
    if (!this.draft) return;
    if (append && position) this.draft.coordinates.push([...position]);
    this.draft.pointer = position;
  }

  beginHandleEdit(handle: DrawHandle, position: Position): Pick<DrawEventPayload, 'feature' | 'features'> | undefined {
    const insertedMidpoint = handle.kind === 'midpoint';
    let historySnapshot: FeatureCollection | undefined;
    if (insertedMidpoint) {
      const feature = this.store.get(handle.featureId)!;
      const inserted = insertMidpoint(feature, handle);
      if (!this.validate(inserted, 'commit')) return undefined;
      historySnapshot = this.store.getAll();
      this.store.update(inserted);
      handle = {
        ...handle,
        kind: 'vertex',
        index: handle.index + 1,
        coordPath: handle.coordPath?.map((value, index, path) => index === path.length - 1 ? value + 1 : value),
      };
    }
    return this.beginEdit(this.store.get(handle.featureId)!, position, handle, insertedMidpoint, historySnapshot);
  }

  beginEdit(
    feature: Feature,
    position: Position,
    handle?: DrawHandle,
    insertedMidpoint = false,
    historySnapshot?: FeatureCollection,
  ): Pick<DrawEventPayload, 'feature' | 'features'> {
    const originals = !handle && this.selectedIds.has(feature.id!)
      ? this.getSelectedIds().map((id) => this.store.get(id)!)
      : [feature];
    this.activeEdit = {
      featureId: feature.id!, original: feature, current: feature, originals, currents: originals,
      handle, start: position, moved: false, historySnapshot, insertedMidpoint,
    };
    return { feature, features: originals };
  }

  get editFeatureIds(): FeatureId[] {
    return this.activeEdit?.originals.map((feature) => feature.id!) ?? [];
  }

  previewEdit(position: Position): void {
    const drag = this.activeEdit!;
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
    this.effects.render();
  }

  finishEdit(): void {
    const drag = this.activeEdit!;
    this.activeEdit = undefined;
    let features = drag.currents;
    const valid = !drag.moved || !features.some((feature) => !this.validate(feature, 'commit'));
    if (!valid) {
      if (drag.historySnapshot) this.store.set(drag.historySnapshot);
      else for (const feature of drag.originals) this.store.update(feature);
      features = drag.historySnapshot?.features ?? drag.originals;
    }
    const current = features.find((feature) => feature.id === drag.featureId)!;
    this.emit('dragend', { feature: current, features });
    this.effects.updateCursor();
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
    this.effects.clearSnapFeedback();
    this.effects.render();
  }

  cancelEdit(): void {
    const drag = this.activeEdit;
    if (!drag) return;
    if (drag.historySnapshot) this.store.set(drag.historySnapshot);
    else for (const feature of drag.originals) this.store.update(feature);
    this.activeEdit = undefined;
  }

  removeVertexAt(handle: DrawHandle): void {
    const feature = this.store.get(handle.featureId)!;
    const next = removeVertex(feature, handle);
    if (!next || !this.validate(next, 'commit')) {
      if (!next) this.reportError(new Error('[l7] Minimum vertex count reached'), feature, 'commit');
      return;
    }
    const snapshot = this.store.getAll();
    this.store.update(next);
    this.recordHistory(snapshot);
    this.emit('vertexremove', { feature: next, vertex: handle.coordinates });
    this.emitChange('removeVertex', next);
    this.effects.render();
  }
}
