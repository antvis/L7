import type { Map } from '../../map';
import type { Feature, FeatureCollection, FeatureId, Position } from '../../source';
import { BaseComponent } from '../base';
import { DrawControls } from './controls';
import { DrawEditor } from './editor';
import { DrawInteraction } from './interaction';
import { DrawRenderer } from './renderer';
import type { DrawConfig, DrawControlItem, DrawEventHandler, DrawEventName, DrawMode, DrawModeOptions, DrawModeState } from './types';

const ACTIVE_DRAW = new WeakMap<Map, Draw>();

export class Draw extends BaseComponent<DrawConfig> {
  private readonly editor: DrawEditor;
  private readonly interaction: DrawInteraction;
  private readonly renderer: DrawRenderer;
  private readonly controls: DrawControls;
  private destroyed = false;
  private readyTimer?: ReturnType<typeof setTimeout>;

  constructor(private readonly map: Map, overlay: HTMLElement, config: DrawConfig) {
    super(config);
    const active = ACTIVE_DRAW.get(map);
    if (active && !active.destroyed) throw new Error('[l7] Only one Draw per map');

    const readConfig = () => this.config;
    this.editor = new DrawEditor(readConfig, {
      isDestroyed: () => this.destroyed,
      cancelGesture: () => this.interaction.cancel(),
      clearDraftGesture: () => this.interaction.clearDraftGesture(),
      clearHover: () => this.interaction.clearHover(),
      clearSnapFeedback: () => this.interaction.clearSnapFeedback(),
      updateCursor: () => this.interaction.updateCursor(),
      updateTouchAction: () => this.interaction.updateTouchAction(),
      updateToolbar: () => this.controls.updateToolbar(),
      render: () => this.requestRender(),
    });
    ACTIVE_DRAW.set(map, this);
    const editor = this.editor;
    this.interaction = new DrawInteraction(
      map, editor, readConfig, () => this.destroyed,
      () => this.requestRender(), (pixel) => this.controls.updateHelper(pixel),
    );
    this.renderer = new DrawRenderer(map, readConfig, () => {
      const draft = editor.currentDraft;
      return {
        features: editor.features, selected: editor.selection, primary: editor.primaryFeature,
        mode: editor.getMode(), draft, circleSteps: draft?.mode === 'circle' ? editor.modeOptions('circle').steps : undefined,
        ...this.interaction.preview,
      };
    }, (error) => editor.reportError(error));
    this.controls = new DrawControls(this.host, overlay, map.getContainer(), readConfig, () => ({
      mode: editor.getMode(),
      hasSelection: editor.selection.size > 0,
      hasFeatures: editor.features.length > 0,
      draftCount: editor.currentDraft?.coordinates.length ?? 0,
      canUndo: editor.canUndo(),
      canRedo: editor.canRedo(),
    }), (mode) => editor.minPoints(mode), (control, event) => this.runControl(control, event));
    this.interaction.attachEvents();
    this.interaction.updateCursor();
  }

  async initialize(): Promise<void> {
    await this.renderer.initialize();
    this.requestRender();
    this.readyTimer = setTimeout(() => this.editor.emit('ready'), 0);
  }

  refresh(): void {}

  getMode(): DrawMode {
    return this.editor.getMode();
  }

  getModeState(): DrawModeState {
    return this.editor.getModeState();
  }

  setMode(mode: DrawMode, options: DrawModeOptions = {}): void {
    this.editor.setMode(mode, options);
  }

  finishDrawing(): Feature | undefined {
    return this.editor.finishDrawing();
  }

  abortDrawing(): void {
    this.editor.abortDrawing();
  }

  removeLastPoint(): void {
    this.editor.removeLastPoint();
  }

  appendCoordinates(coordinates: Position[]): void {
    this.editor.appendCoordinates(coordinates);
  }

  add(input: Feature | FeatureCollection): FeatureId[] {
    return this.editor.add(input);
  }

  get(id: FeatureId): Feature | undefined {
    return this.editor.get(id);
  }

  getAll(): FeatureCollection {
    return this.editor.getAll();
  }

  set(data: FeatureCollection): void {
    this.editor.set(data);
  }

  delete(ids: FeatureId | readonly FeatureId[]): void {
    this.editor.delete(ids);
  }

  deleteAll(): void {
    this.editor.deleteAll();
  }

  deleteSelected(): void {
    this.editor.deleteSelected();
  }

  setFeatureProperty(id: FeatureId, property: string, value: unknown): void {
    this.editor.setFeatureProperty(id, property, value);
  }

  canUndo(): boolean {
    return this.editor.canUndo();
  }

  canRedo(): boolean {
    return this.editor.canRedo();
  }

  undo(): boolean {
    return this.editor.undo();
  }

  redo(): boolean {
    return this.editor.redo();
  }

  selectFeature(id: FeatureId): void {
    this.editor.selectFeature(id);
  }

  selectFeatures(ids: readonly FeatureId[]): void {
    this.editor.selectFeatures(ids);
  }

  deselectFeature(): void {
    this.editor.deselectFeature();
  }

  getSelected(): Feature | undefined {
    return this.editor.getSelected();
  }

  getSelectedIds(): FeatureId[] {
    return this.editor.getSelectedIds();
  }

  getSelectedFeatures(): Feature[] {
    return this.editor.getSelectedFeatures();
  }

  on(event: DrawEventName, handler: DrawEventHandler): void {
    this.editor.on(event, handler);
  }

  off(event: DrawEventName, handler: DrawEventHandler): void {
    this.editor.off(event, handler);
  }

  setHelper(content: string | HTMLElement): void {
    this.controls.setHelper(content, this.interaction.helperPixel);
  }

  destroy(): void {
    if (this.destroyed) return;
    this.destroyed = true;
    if (this.readyTimer) clearTimeout(this.readyTimer);
    this.interaction.detach();
    this.controls.detach();
    this.renderer.destroy();
    this.editor.emit('destroy');
    this.editor.clearListeners();
    this.interaction.restoreContainer();
    this.controls.removeHelper();
    if (ACTIVE_DRAW.get(this.map) === this) ACTIVE_DRAW.delete(this.map);
    super.destroy();
  }

  protected onUpdate(previous: DrawConfig): void {
    this.renderer.invalidateConfig();
    if (this.config.snapping === false && previous.snapping !== false) this.interaction.clearSnapFeedback();
    if (this.config.editable === false && previous.editable !== false) this.interaction.cancel();
    this.interaction.updateKeyboard(previous);
    this.editor.updateHistoryOptions(previous.history);
    if (this.config.data !== previous.data && this.config.data) this.set(this.config.data);
    if (this.config.mode !== previous.mode && this.config.mode) this.setMode(this.config.mode);
    if (this.config.controls !== previous.controls) this.controls.createButtons();
    this.interaction.updateGestures(previous);
    this.controls.place();
    this.interaction.updateCursor();
    this.interaction.updateTouchAction();
    this.controls.updateToolbar();
    this.requestRender();
  }

  private requestRender(): void {
    if (this.destroyed) return;
    this.controls.updateHelper(this.interaction.helperPixel);
    this.renderer.scheduleRender();
  }

  private runControl(control: DrawControlItem, event: MouseEvent): void {
    if (typeof control !== 'string') {
      control.onClick({ map: this.map, event });
      return;
    }
    if (control === 'undo') this.undo();
    else if (control === 'redo') this.redo();
    else if (control === 'delete') this.editor.removeFeatures('selected', true);
    else if (control === 'clear') this.editor.removeFeatures('all', true);
    else this.setMode(control);
    this.interaction.focusContainer();
  }
}
