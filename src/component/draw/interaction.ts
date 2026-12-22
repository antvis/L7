import type { Map } from '../../map';
import type { Feature, FeatureId, Position } from '../../source';
import { isMapControlTarget } from '../../utils';
import type { DrawEditor } from './editor';
import type { DrawConfig, DrawEventPayload, DrawGeometryMode, DrawMode } from './types';
import {
  featureIntersectsBox,
  findSnapPosition,
  getHandles,
  hitFeature,
  isGeometryMode,
  pixelDistance,
  samePosition,
  snapAngleToDegree,
  type DrawHandle,
} from './utils';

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

export class DrawInteraction {
  private readonly previousTabIndex: string | null;
  private readonly previousTouchAction: string;
  private readonly events = new AbortController();
  private activeTouchId?: number;
  private activeTouchPixel?: Position;
  private pointerType = 'mouse';
  private lastPointAt?: { position: Position; time: number };
  private editPointerId?: number;
  private boxSelect?: BoxSelect;
  private pointerDraft?: PointerDraft;
  private suppressClick = false;
  private pointerPixel?: Position;
  private hoveredId?: FeatureId;
  private snapGuide?: Position;
  private readonly project = (coordinates: Position) => this.map.project(coordinates);
  private readonly unproject = (pixel: Position) => this.map.unproject(pixel);

  constructor(
    private readonly map: Map,
    private readonly editor: DrawEditor,
    private readonly readConfig: () => DrawConfig,
    private readonly isDestroyed: () => boolean,
    private readonly render: () => void,
    private readonly updateHelper: (pixel?: Position) => void,
  ) {
    const container = map.getContainer();
    this.previousTabIndex = container.getAttribute('tabindex');
    this.previousTouchAction = container.style.touchAction;
    if (this.config.keyboard !== false) container.tabIndex = 0;
  }

  private get config(): DrawConfig {
    return this.readConfig();
  }

  private get mode(): DrawMode {
    return this.editor.getMode();
  }

  private get tolerance(): number {
    return this.pointerType === 'touch' ? (this.config.touchBuffer ?? 25) : (this.config.pointerTolerance ?? 10);
  }

  get helperPixel(): Position | undefined {
    return this.pointerPixel;
  }

  get preview(): { hoveredId?: FeatureId; snapGuide?: Position; box?: BoxSelect } {
    return { hoveredId: this.hoveredId, snapGuide: this.snapGuide, box: this.boxSelect };
  }

  updateKeyboard(previous: DrawConfig): void {
    if (this.config.keyboard === previous.keyboard) return;
    if (this.config.keyboard === false) this.restoreTabIndex();
    else this.map.getContainer().tabIndex = 0;
  }

  updateGestures(previous: DrawConfig): void {
    if (this.config.touchEnabled === false && previous.touchEnabled !== false && this.activeTouchId !== undefined) {
      const pointerId = this.activeTouchId;
      this.cancel();
      this.release(pointerId);
      this.activeTouchId = undefined;
    }
    if (this.config.boxSelect === false && this.boxSelect) this.cancel();
  }

  clearDraftGesture(): void {
    this.pointerDraft = undefined;
  }

  clearHover(): void {
    this.hoveredId = undefined;
  }

  detach(): void {
    this.cancel();
    this.setCursor();
    this.events.abort();
  }

  restoreContainer(): void {
    this.restoreTabIndex();
    this.map.getContainer().style.touchAction = this.previousTouchAction;
  }

  private restoreTabIndex(): void {
    const container = this.map.getContainer();
    if (this.previousTabIndex === null) container.removeAttribute('tabindex');
    else container.setAttribute('tabindex', this.previousTabIndex);
  }

  attachEvents(): void {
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
    return this.isDestroyed() || isMapControlTarget(event.target, this.map.getContainer());
  }

  private stop(event: Event): void {
    event.preventDefault();
    event.stopImmediatePropagation();
  }

  private ignoreSecondaryTouch(event: PointerEvent): boolean {
    if (event.pointerType !== 'touch' || this.activeTouchId === undefined || this.activeTouchId === event.pointerId) return false;
    this.stop(event);
    return true;
  }

  private hasOtherPointer(pointerId: number): boolean {
    return (this.editPointerId !== undefined && this.editPointerId !== pointerId)
      || (this.pointerDraft !== undefined && this.pointerDraft.pointerId !== pointerId);
  }

  private endTouch(pointerId: number): void {
    if (this.activeTouchId !== pointerId) return;
    this.activeTouchId = undefined;
    this.updateTouchAction();
  }

  private pixel(event: MouseEvent): Position {
    const rect = this.map.getContainer().getBoundingClientRect();
    return [event.clientX - rect.left, event.clientY - rect.top];
  }

  private coordinates(event: MouseEvent): Position | null {
    return this.unproject(this.pixel(event));
  }

  private snappedPosition(position: Position | null, pixel: Position, excludeIds: readonly FeatureId[] = []): Position | null {
    const options = this.config.snapping;
    if (!position || !options) return position;
    const custom = options.toCustom?.(position);
    if (custom) return this.applySnapFeedback(custom, position);
    const source = options.data ?? 'draw';
    const excluded = new Set(excludeIds);
    const input = source === 'draw'
      ? this.editor.features
      : typeof source === 'function' ? source(position) : source;
    const inputFeatures = 'features' in input ? input.features : input;
    const features = inputFeatures.filter((feature) => !excluded.has(feature.id!)
      && (options.filter?.(feature) ?? feature.properties?.snapIgnore !== true));
    let snapped = findSnapPosition(position, pixel, {
      features,
      project: this.project,
      unproject: this.unproject,
      toCoordinate: options.toCoordinate ?? true,
      toLine: options.toLine ?? true,
      toMidpoint: options.toMidpoint ?? false,
      coordinateTolerance: options.coordinateTolerance ?? 12,
      lineTolerance: options.lineTolerance ?? 10,
      extraCoordinates: this.editor.currentDraft?.coordinates.slice(0, 1),
    });
    if (options.toDegree && samePosition(snapped, position) && this.editor.currentDraft?.coordinates.length) {
      const coordinates = this.editor.currentDraft.coordinates;
      snapped = snapAngleToDegree(
        position,
        coordinates[coordinates.length - 1],
        options.toDegree.degree,
        options.toDegree.backTracking ?? false,
        coordinates[coordinates.length - 2],
        { project: this.project, unproject: this.unproject },
      );
    }
    return this.applySnapFeedback(snapped, position);
  }

  private applySnapFeedback(snapped: Position, original: Position): Position {
    const active = !samePosition(snapped, original);
    if (active && (!this.snapGuide || !samePosition(this.snapGuide, snapped))) {
      this.snapGuide = [...snapped];
      this.editor.emit('snap', { position: snapped });
    } else if (!active) this.clearSnapFeedback();
    if (active) this.snapGuide = [...snapped];
    return snapped;
  }

  clearSnapFeedback(): void {
    if (!this.snapGuide) return;
    const position = this.snapGuide;
    this.snapGuide = undefined;
    this.editor.emit('unsnap', { position });
  }

  private readonly onPointerDown = (event: PointerEvent): void => {
    if (this.ignored(event) || event.button !== 0) return;
    this.pointerType = event.pointerType || 'mouse';
    if (this.pointerType === 'touch') {
      if (this.config.touchEnabled === false) return;
      if (this.ignoreSecondaryTouch(event)) return;
      this.activeTouchId = event.pointerId;
      this.activeTouchPixel = this.pixel(event);
      this.updateTouchAction();
    }
    this.suppressClick = false;
    this.focusContainer();
    const position = this.coordinates(event);
    if (!position) return;
    if (isGeometryMode(this.mode)) {
      this.stop(event);
      const interaction = this.editor.modeOptions(this.mode).interaction ?? 'click-move';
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
    const handle = this.hitHandle(pixel);
    if (handle) {
      this.stop(event);
      this.suppressClick = true;
      const edit = this.editor.beginHandleEdit(handle, position);
      if (edit) this.captureEdit(event.pointerId, edit);
      return;
    }
    const feature = this.hitFeature(pixel);
    if (feature) {
      this.stop(event);
      this.suppressClick = true;
      const id = feature.id!;
      if (event.shiftKey) {
        const ids = new Set(this.editor.selection);
        if (ids.has(id)) ids.delete(id);
        else ids.add(id);
        this.editor.setSelection([...ids], ids.has(id) ? id : [...ids][ids.size - 1]);
        if (!ids.has(id)) return;
      } else if (!this.editor.selection.has(id)) this.editor.selectFeature(id);
      else if (this.editor.primaryId !== id) this.editor.setSelection([...this.editor.selection], id);
      if ((this.config.editable ?? true) && (this.config.edit?.draggable ?? true)) {
        this.captureEdit(event.pointerId, this.editor.beginEdit(feature, position));
      }
    } else if (event.shiftKey && (this.config.boxSelect ?? true)) {
      this.stop(event);
      this.suppressClick = true;
      this.boxSelect = { pointerId: event.pointerId, startPixel: pixel, currentPixel: pixel };
      this.map.getContainer().setPointerCapture(event.pointerId);
      this.setCursor('crosshair');
      this.render();
    }
  };

  private readonly onPointerMove = (event: PointerEvent): void => {
    if (this.ignored(event) || (event.pointerType === 'touch' && this.config.touchEnabled === false)) return;
    if (this.ignoreSecondaryTouch(event)) return;
    this.pointerPixel = this.pixel(event);
    this.updateHelper(this.pointerPixel);
    if (this.boxSelect) {
      if (this.boxSelect.pointerId !== event.pointerId) return;
      this.stop(event);
      this.boxSelect.currentPixel = this.pixel(event);
      this.render();
      return;
    }
    if (this.hasOtherPointer(event.pointerId)) return;
    const position = this.coordinates(event);
    if (!position) return;
    if (this.editPointerId !== undefined) {
      this.stop(event);
      const excludeIds = this.editor.editFeatureIds;
      const snapped = this.snappedPosition(position, this.pixel(event), excludeIds)!;
      this.editor.previewEdit(snapped);
      return;
    }
    if (this.pointerDraft) {
      this.stop(event);
      this.movePointerDraft(this.snappedPosition(position, this.pixel(event))!, event.timeStamp);
      return;
    }
    if (isGeometryMode(this.mode)) {
      if (this.editor.currentDraft) {
        this.stop(event);
        this.editor.previewDraft(this.snappedPosition(position, this.pixel(event))!);
        this.render();
      }
      return;
    }
    if (this.mode === 'select') {
      const handle = this.hitHandle(this.pixel(event));
      const hovered = handle ? undefined : this.hitFeature(this.pixel(event));
      const hoveredId = hovered?.id;
      if (hoveredId !== this.hoveredId) {
        this.hoveredId = hoveredId;
        this.render();
      }
      this.setCursor(handle ? 'move' : hovered ? 'grab' : undefined);
    }
  };

  private readonly onPointerUp = (event: PointerEvent): void => {
    if (this.ignoreSecondaryTouch(event) || this.hasOtherPointer(event.pointerId)) return;
    this.endTouch(event.pointerId);
    if (this.boxSelect) {
      if (this.boxSelect.pointerId !== event.pointerId) return;
      this.stop(event);
      this.finishBoxSelect();
      return;
    }
    if (this.editPointerId !== undefined) {
      this.stop(event);
      this.release(event.pointerId);
      this.editPointerId = undefined;
      this.editor.finishEdit();
      return;
    }
    if (this.pointerDraft) {
      this.stop(event);
      const pointer = this.pointerDraft;
      if (pointer.dragging) {
        this.suppressClick = true;
        this.editor.finishDrawing();
      }
      this.pointerDraft = undefined;
      this.release(event.pointerId);
      return;
    }
    if (this.pointerType === 'touch' && event.pointerType === 'touch' && this.config.touchEnabled !== false) {
      const downPixel = this.activeTouchPixel;
      const upPixel = this.pixel(event);
      if (downPixel && upPixel && pixelDistance(downPixel, upPixel) <= (this.config.touchBuffer ?? 25)) {
        if (isGeometryMode(this.mode)
          && (this.editor.modeOptions(this.mode).interaction ?? 'click-move') === 'click-move') {
          const position = this.snappedPosition(this.coordinates(event), upPixel);
          if (position) {
            this.suppressClick = true;
            this.handleGeometryTap(event, position, upPixel);
          }
        } else if (this.mode === 'select' && !this.hitFeature(upPixel)) {
          this.suppressClick = true;
          this.editor.deselectFeature();
        }
      }
    }
  };

  private readonly onPointerCancel = (event: PointerEvent): void => {
    if (this.ignoreSecondaryTouch(event) || this.hasOtherPointer(event.pointerId)) return;
    this.endTouch(event.pointerId);
    if (this.editPointerId !== undefined || this.boxSelect || this.pointerDraft) {
      this.stop(event);
      this.cancel();
      this.editor.abortDrawing();
    }
  };

  private readonly onClick = (event: MouseEvent): void => {
    if (this.ignored(event) || (this.pointerType === 'touch' && this.config.touchEnabled === false)) return;
    if (this.suppressClick) {
      this.stop(event);
      this.suppressClick = false;
      return;
    }
    if (isGeometryMode(this.mode)) {
      this.stop(event);
      const position = this.snappedPosition(this.coordinates(event), this.pixel(event));
      if (!position || !this.editor.canCreate()) {
        if (!this.editor.canCreate()) this.editor.reportError(new Error('[l7] Drawing limit reached'));
        return;
      }
      if ((this.editor.modeOptions(this.mode).interaction ?? 'click-move') === 'click-drag') return;
      this.handleGeometryTap(event, position, this.pixel(event));
      return;
    }
    if (this.mode === 'select' && !this.hitFeature(this.pixel(event))) this.editor.deselectFeature();
  };

  // Touch can complete a tap without relying on a compatibility click.
  private handleGeometryTap(event: MouseEvent | PointerEvent, position: Position, pixel: Position): void {
    if (!isGeometryMode(this.mode)) return;
    if (this.mode === 'point') {
      // Ignore repeated clicks at the same position to avoid duplicate points.
      const last = this.lastPointAt;
      if (last && samePosition(last.position, position) && event.timeStamp - last.time < 500) return;
      this.lastPointAt = { position: [...position] as Position, time: event.timeStamp };
      this.editor.placePoint(position);
      return;
    }
    const draft = this.editor.currentDraft;
    if (draft && (this.mode === 'line' || this.mode === 'polygon')) {
      const firstPixel = this.project(draft.coordinates[0]);
      const tolerance = this.tolerance;
      if (this.pointerType === 'touch') {
        // Finish on a double-tap without waiting for a synthetic dblclick event.
        const lastPixel = this.project(draft.coordinates[draft.coordinates.length - 1]);
        if (lastPixel && pixelDistance(pixel, lastPixel) <= tolerance
          && draft.coordinates.length >= this.editor.minPoints(this.mode)) {
          this.editor.finishDrawing();
          return;
        }
      }
      if (firstPixel && pixelDistance(pixel, firstPixel) <= tolerance
        && draft.coordinates.length >= this.editor.minPoints(this.mode)) {
        this.editor.previewDraft(undefined);
        this.editor.finishDrawing();
        return;
      }
    }
    this.editor.addTapVertex(this.mode, position);
  }

  private readonly onKeyDown = (event: KeyboardEvent): void => {
    if (this.isDestroyed() || this.config.keyboard === false || this.ignored(event)) return;
    const key = event.key.toLowerCase();
    if ((event.ctrlKey || event.metaKey) && key === 'z') {
      const restored = event.shiftKey ? this.editor.redo() : this.editor.undo();
      if (restored) this.stop(event);
      return;
    }
    if (key === 'escape') {
      if (this.editPointerId !== undefined || this.boxSelect || this.pointerDraft) {
        this.cancel();
        if (this.editor.currentDraft) this.editor.abortDrawing();
      } else if (this.editor.currentDraft) this.editor.abortDrawing();
      else this.editor.deselectFeature();
      this.stop(event);
    } else if (key === 'enter' && this.editor.currentDraft) {
      this.editor.finishDrawing();
      this.stop(event);
    } else if ((key === 'delete' || key === 'backspace') && this.editor.selection.size) {
      this.editor.removeFeatures('selected', true);
      this.stop(event);
    }
  };

  private readonly onDoubleClick = (event: MouseEvent): void => {
    if (this.ignored(event) || (this.pointerType === 'touch' && this.config.touchEnabled === false)
      || !isGeometryMode(this.mode)) return;
    this.stop(event);
    if (this.editor.currentDraft && (this.mode === 'line' || this.mode === 'polygon')) {
      this.editor.finishDrawing();
    }
  };

  private readonly onContextMenu = (event: MouseEvent): void => {
    if (this.ignored(event)) return;
    if (isGeometryMode(this.mode)) {
      this.stop(event);
      return;
    }
    if (this.mode !== 'select' || !(this.config.editable ?? true)
      || !(this.config.edit?.coordinates?.deletable ?? true)) return;
    const handle = this.hitHandle(this.pixel(event));
    if (!handle || handle.kind !== 'vertex') return;
    this.stop(event);
    this.editor.removeVertexAt(handle);
  };

  private captureEdit(pointerId: number, payload: Partial<DrawEventPayload>): void {
    this.editPointerId = pointerId;
    this.map.getContainer().setPointerCapture(pointerId);
    this.setCursor('move');
    this.editor.emit('dragstart', payload);
  }

  private release(pointerId: number): void {
    const container = this.map.getContainer();
    if (container.hasPointerCapture(pointerId)) container.releasePointerCapture(pointerId);
  }

  cancel(): void {
    this.editor.cancelEdit();
    if (this.editPointerId !== undefined) this.release(this.editPointerId);
    this.editPointerId = undefined;
    if (this.boxSelect) this.release(this.boxSelect.pointerId);
    this.boxSelect = undefined;
    this.clearDraftGesture();
    this.clearSnapFeedback();
    this.updateCursor();
  }

  private finishBoxSelect(): void {
    const box = this.boxSelect!;
    this.release(box.pointerId);
    this.boxSelect = undefined;
    const left = Math.min(box.startPixel[0], box.currentPixel[0]);
    const right = Math.max(box.startPixel[0], box.currentPixel[0]);
    const top = Math.min(box.startPixel[1], box.currentPixel[1]);
    const bottom = Math.max(box.startPixel[1], box.currentPixel[1]);
    const ids = new Set(this.editor.selection);
    let primary = this.editor.primaryId;
    for (const feature of this.editor.features) {
      if (!featureIntersectsBox(feature, [left, right, top, bottom], this.project)) continue;
      ids.add(feature.id!);
      primary = feature.id;
    }
    this.editor.setSelection([...ids], primary);
    this.updateCursor();
    this.render();
  }

  private movePointerDraft(position: Position, time: number): void {
    const pointer = this.pointerDraft!;
    const mode = this.mode as DrawGeometryMode;
    const sample = this.editor.modeOptions(mode).dragSample;
    if (!pointer.dragging && pixelDistance(pointer.startPixel, this.project(position) ?? pointer.startPixel) < 3) return;
    if (pointer.dragging && time - pointer.lastTime < (sample?.interval ?? 40)) return;
    if (!pointer.dragging) {
      pointer.dragging = true;
      this.editor.startSampledDraft(mode, pointer.start, position);
    } else if (this.editor.currentDraft) {
      const previous = this.editor.currentDraft.coordinates[this.editor.currentDraft.coordinates.length - 1];
      const previousPixel = this.project(previous);
      const currentPixel = this.project(position);
      const append = (mode === 'line' || mode === 'polygon') && !!previousPixel && !!currentPixel
        && pixelDistance(previousPixel, currentPixel) >= (sample?.distance ?? 12);
      this.editor.previewDraft(position, append);
    }
    pointer.lastTime = time;
    this.render();
  }

  private hitHandle(pixel: Position): DrawHandle | undefined {
    if (this.editor.primaryId === undefined || !(this.config.editable ?? true)) return undefined;
    const feature = this.editor.primaryFeature;
    if (!feature) return undefined;
    const tolerance = this.tolerance;
    return getHandles(feature, this.config.edit?.coordinates?.midpoints ?? true)
      .filter((handle) => {
        if (handle.kind === 'midpoint') return this.config.edit?.coordinates?.midpoints ?? true;
        if (handle.kind === 'center' || feature.geometry.type === 'Point' || feature.geometry.type === 'MultiPoint') {
          return this.config.edit?.draggable ?? true;
        }
        return this.config.edit?.coordinates?.draggable ?? true;
      })
      .find((handle) => {
        const projected = this.project(handle.coordinates);
        return projected && pixelDistance(pixel, projected) <= tolerance;
      });
  }

  private hitFeature(pixel: Position): Feature | undefined {
    return hitFeature(this.editor.features, pixel, this.tolerance, this.project);
  }

  updateTouchAction(): void {
    const container = this.map.getContainer();
    container.style.touchAction = this.config.touchEnabled !== false
      && (isGeometryMode(this.mode) || this.activeTouchId !== undefined)
      ? 'none'
      : this.previousTouchAction;
  }

  focusContainer(): void {
    if (this.config.keyboard !== false) this.map.getContainer().focus({ preventScroll: true });
  }

  updateCursor(): void {
    this.setCursor(isGeometryMode(this.mode) ? 'crosshair' : undefined);
  }

  private setCursor(cursor?: 'crosshair' | 'move' | 'grab'): void {
    const container = this.map.getContainer();
    container.classList.remove('l7-draw-cursor-crosshair', 'l7-draw-cursor-move', 'l7-draw-cursor-grab');
    container.style.cursor = '';
    if (cursor) container.classList.add(`l7-draw-cursor-${cursor}`);
  }
}
