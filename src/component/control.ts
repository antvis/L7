import type { CameraState } from '../engine';
import type { Map } from '../map';
import { BaseComponent } from './base';
import { POSITION } from './utils';

export type ControlPosition =
  | 'top-left' | 'top' | 'top-right'
  | 'bottom-left' | 'bottom' | 'bottom-right'
  | 'left-top' | 'left' | 'left-bottom'
  | 'right-top' | 'right' | 'right-bottom';

export type BuiltInControlButton = 'zoom-in' | 'zoom-out' | 'reset-view';

export interface CustomControlButton {
  id: string;
  label: string;
  icon: string | HTMLElement;
  onClick(context: { map: Map; event: MouseEvent }): void;
}

export type ControlButton = BuiltInControlButton | CustomControlButton;
export type ControlButtonGroup = readonly ControlButton[];

export interface ControlConfig {
  id: string;
  type: 'control';
  visible?: boolean;
  /** The first segment of the position decides the layout direction: horizontal for top/bottom, vertical for left/right. */
  position?: ControlPosition;
  /** Offset in CSS pixels relative to the position anchor, positive to the right. */
  offsetX?: number;
  /** Offset in CSS pixels relative to the position anchor, positive downwards. */
  offsetY?: number;
  /** A flat list of buttons, or nested arrays for groups. Defaults to a zoom-in/zoom-out group. */
  buttons?: ControlButtonGroup | readonly ControlButtonGroup[];
}

export type ControlUpdate = Partial<Omit<ControlConfig, 'id' | 'type'>>;

const DEFAULT_BUTTONS: ControlButtonGroup = ['zoom-in', 'zoom-out'];

export class Control extends BaseComponent<ControlConfig> {
  private readonly toolbar = document.createElement('div');
  private readonly builtInButtons: Record<BuiltInControlButton, CustomControlButton & { iconClass?: string }>;
  private buttonEvents?: AbortController;
  private cameraButtons: HTMLButtonElement[] = [];

  constructor(
    private readonly map: Map,
    overlay: HTMLElement,
    config: ControlConfig,
    initialCamera: CameraState,
  ) {
    super(config);
    this.builtInButtons = {
      'zoom-in': {
        id: 'zoom-in', label: 'Zoom in', icon: '+',
        onClick: ({ map }) => map.setZoom(map.getZoom() + 1),
      },
      'zoom-out': {
        id: 'zoom-out', label: 'Zoom out', icon: '−',
        onClick: ({ map }) => map.setZoom(map.getZoom() - 1),
      },
      'reset-view': {
        id: 'reset-view', label: 'Reset view', icon: '', iconClass: 'l7-control-reset-icon',
        onClick: ({ map }) => map.setCamera(map.getCamera().globeOffset
          ? { globeOffset: [0, 0], ...initialCamera }
          : initialCamera),
      },
    };
    this.host.className = 'l7-control-host';
    this.toolbar.className = 'l7-control-toolbar';
    this.toolbar.setAttribute('role', 'group');
    this.toolbar.setAttribute('aria-label', 'Map controls');
    this.setButtons(config.buttons);
    this.place();
    this.host.append(this.toolbar);
    overlay.append(this.host);
  }

  refresh(): void {
    if (!this.cameraButtons.length) return;
    const disabled = !this.map.canSetCamera();
    for (const button of this.cameraButtons) {
      if (button.disabled !== disabled) button.disabled = disabled;
    }
  }

  destroy(): void {
    this.buttonEvents?.abort();
    super.destroy();
  }

  protected onUpdate(previous: ControlConfig): void {
    if (this.config.buttons !== previous.buttons) this.setButtons(this.config.buttons);
    this.place();
  }

  private place(): void {
    const { position = 'top-right', offsetX = 0, offsetY = 0, visible = true } = this.config;
    const [x, y] = POSITION[position];
    this.host.dataset.direction = position.startsWith('left') || position.startsWith('right') ? 'vertical' : 'horizontal';
    this.host.style.left = `${x}%`;
    this.host.style.top = `${y}%`;
    this.host.style.transform = `translate(${-x}%, ${-y}%) translate(${offsetX}px, ${offsetY}px)`;
    this.host.hidden = !visible || !this.toolbar.childElementCount;
  }

  private setButtons(options: NonNullable<ControlConfig['buttons']> = DEFAULT_BUTTONS): void {
    const groups = options.every((item): item is ControlButtonGroup => Array.isArray(item))
      ? options
      : [options as ControlButtonGroup];
    const events = new AbortController();
    this.cameraButtons = [];
    const elements = groups.filter((buttons) => buttons.length).map((buttons) => {
      const group = document.createElement('div');
      group.className = 'l7-control-group';
      group.append(...buttons.map((option) => this.createButton(option, events.signal)));
      return group;
    });
    this.buttonEvents?.abort();
    this.buttonEvents = events;
    this.toolbar.replaceChildren(...elements);
    this.refresh();
  }

  private createButton(option: ControlButton, signal: AbortSignal): HTMLButtonElement {
    const builtIn = typeof option === 'string' ? this.builtInButtons[option] : undefined;
    const definition = builtIn ?? option as CustomControlButton;
    const { icon, label } = definition;
    const button = document.createElement('button');
    button.className = 'l7-control-button';
    button.type = 'button';
    button.title = label;
    button.setAttribute('aria-label', label);
    button.dataset.action = definition.id;

    const symbol = document.createElement('span');
    symbol.setAttribute('aria-hidden', 'true');
    if (builtIn?.iconClass) symbol.className = builtIn.iconClass;
    symbol.append(icon);
    button.append(symbol);

    if (builtIn) this.cameraButtons.push(button);
    button.addEventListener('click', (event) => {
      definition.onClick({ map: this.map, event });
    }, { signal });

    return button;
  }
}
