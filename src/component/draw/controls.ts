import type { Position } from '../../source';
import { POSITION } from '../utils';
import type { DrawConfig, DrawControlButton, DrawControlItem, DrawGeometryMode, DrawMode } from './types';
import { createDrawIcon, drawStyles, isGeometryMode } from './utils';

const DEFAULT_BUTTONS: readonly DrawControlButton[] = [
  'edit', 'select', 'point', 'line', 'polygon', 'rectangle', 'circle', 'undo', 'redo', 'delete', 'clear',
];

const CONTROL_LABELS: Record<DrawControlButton, string> = {
  edit: 'Edit',
  select: 'Select',
  point: 'Point',
  line: 'Line',
  polygon: 'Polygon',
  rectangle: 'Rectangle',
  circle: 'Circle',
  undo: 'Undo',
  redo: 'Redo',
  delete: 'Delete',
  clear: 'Clear',
};

const MODE_BUTTONS = new Set<DrawControlButton>(['edit', 'select', 'point', 'line', 'polygon', 'rectangle', 'circle']);

export interface DrawControlState {
  readonly mode: DrawMode;
  readonly hasSelection: boolean;
  readonly hasFeatures: boolean;
  readonly draftCount: number;
  readonly canMutate: boolean;
  readonly canUndo: boolean;
  readonly canRedo: boolean;
}

export class DrawControls {
  private readonly toolbar = document.createElement('div');
  private readonly helperElement = document.createElement('div');
  private helperOverride?: string | HTMLElement;
  private buttonEvents?: AbortController;

  constructor(
    private readonly host: HTMLElement,
    overlay: HTMLElement,
    private readonly container: HTMLElement,
    private readonly readConfig: () => DrawConfig,
    private readonly readState: () => DrawControlState,
    private readonly minPoints: (mode: DrawGeometryMode) => number,
    private readonly onButton: (control: DrawControlItem, event: MouseEvent) => void,
  ) {
    this.host.className = 'l7-control-host l7-draw-host';
    this.toolbar.className = 'l7-control-toolbar';
    this.toolbar.setAttribute('role', 'group');
    this.toolbar.setAttribute('aria-label', 'Drawing tools');
    this.helperElement.className = 'l7-draw-helper';
    this.helperElement.hidden = true;
    const style = document.createElement('style');
    style.textContent = drawStyles;
    this.host.append(style, this.toolbar);
    overlay.append(this.host, this.helperElement);
    this.createButtons();
    this.place();
  }

  private get config(): DrawConfig {
    return this.readConfig();
  }

  setHint(content: string | HTMLElement, pixel?: Position): void {
    this.helperOverride = content;
    this.updateHelper(pixel);
  }

  detach(): void {
    this.buttonEvents?.abort();
  }

  removeHelper(): void {
    this.helperElement.remove();
  }

  updateHelper(pixel?: Position): void {
    const state = this.readState();
    const options = this.config.hints || {};
    const editing = state.mode === 'edit' && state.hasSelection && options.edit;
    if (this.config.hints === false || this.config.visible === false || !pixel
      || (!isGeometryMode(state.mode) && !editing)) {
      this.helperElement.hidden = true;
      return;
    }
    let content = this.helperOverride;
    if (!content && editing) content = options.edit;
    if (!content && isGeometryMode(state.mode)) {
      const count = state.draftCount;
      if (!count) content = options.draw ?? 'Click to start.';
      else if ((state.mode === 'line' || state.mode === 'polygon') && count >= this.minPoints(state.mode)
        || ((state.mode === 'rectangle' || state.mode === 'circle') && count >= 1)) {
        content = options.drawFinish ?? 'Double-click or Enter to finish. Esc to cancel.';
      } else content = options.drawContinue ?? 'Click to add a vertex.';
    }
    if (!content) {
      this.helperElement.hidden = true;
      return;
    }
    if (typeof content === 'string') {
      if (this.helperElement.textContent !== content) this.helperElement.textContent = content;
    } else if (!this.helperElement.contains(content)) this.helperElement.replaceChildren(content);
    this.helperElement.hidden = false;
    const container = this.container;
    // Leave room for the CSS translation and edge spacing.
    const margin = 12;
    const left = Math.min(pixel[0], Math.max(margin, container.clientWidth - this.helperElement.offsetWidth - margin * 2));
    const top = Math.min(pixel[1], Math.max(margin, container.clientHeight - this.helperElement.offsetHeight - margin * 2));
    this.helperElement.style.left = `${Math.max(margin, left)}px`;
    this.helperElement.style.top = `${Math.max(margin, top)}px`;
  }

  createButtons(): void {
    const { mode } = this.readState();
    this.buttonEvents?.abort();
    this.buttonEvents = new AbortController();
    const { buttons = DEFAULT_BUTTONS } = this.config;
    const group = document.createElement('div');
    group.className = 'l7-control-group';
    for (const control of buttons) {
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
      if (builtIn && MODE_BUTTONS.has(control)) button.setAttribute('aria-pressed', String(control === mode));
      button.addEventListener('click', (event) => {
        if (!button.disabled) this.onButton(control, event);
      }, { signal: this.buttonEvents.signal });
      group.append(button);
    }
    this.toolbar.replaceChildren(group);
    this.updateToolbar();
  }

  updateToolbar(): void {
    const state = this.readState();
    const { buttons, visible, activeIconColor, iconColor } = this.config;
    this.host.hidden = visible === false || buttons?.length === 0 || state.mode === 'static';
    for (const button of this.toolbar.querySelectorAll<HTMLButtonElement>('button')) {
      const action = button.dataset.action as DrawControlButton;
      const active = MODE_BUTTONS.has(action) && action === state.mode;
      if (MODE_BUTTONS.has(action)) button.setAttribute('aria-pressed', String(active));
      button.style.color = (active ? activeIconColor : iconColor) ?? '';
      if (action === 'undo') button.disabled = !state.canMutate || !state.canUndo;
      if (action === 'redo') button.disabled = !state.canMutate || !state.canRedo;
      if (action === 'delete') button.disabled = !state.canMutate || !state.hasSelection;
      if (action === 'clear') button.disabled = !state.canMutate || !state.hasFeatures;
    }
  }

  place(): void {
    const { position = 'top-left', offsetX = 0, offsetY = 0 } = this.config;
    const [x, y] = POSITION[position];
    this.host.dataset.direction = position.startsWith('left') || position.startsWith('right') ? 'vertical' : 'horizontal';
    this.host.style.left = `${x}%`;
    this.host.style.top = `${y}%`;
    this.host.style.transform = `translate(${-x}%, ${-y}%) translate(${offsetX}px, ${offsetY}px)`;
  }
}
