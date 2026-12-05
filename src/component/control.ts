import type { CameraState } from '../engine';
import type { Map } from '../map';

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
  /** 方位的第一段决定排列方向，上下横排，左右竖排。 */
  position?: ControlPosition;
  /** 相对方位锚点的 CSS 像素偏移，向右为正。 */
  offsetX?: number;
  /** 相对方位锚点的 CSS 像素偏移，向下为正。 */
  offsetY?: number;
  /** 平铺一组按钮，或用子数组分组。默认一组放大和缩小按钮。 */
  buttons?: ControlButtonGroup | readonly ControlButtonGroup[];
}

export type ControlUpdate = Partial<Omit<ControlConfig, 'id' | 'type'>>;

export interface ControlComponent {
  readonly id: string;
  readonly type: 'control';
  readonly options: Readonly<ControlConfig>;
}

const POSITION: Record<ControlPosition, [number, number]> = {
  'top-left': [0, 0],
  top: [50, 0],
  'top-right': [100, 0],
  'left-top': [0, 0],
  left: [0, 50],
  'left-bottom': [0, 100],
  'right-top': [100, 0],
  right: [100, 50],
  'right-bottom': [100, 100],
  'bottom-left': [0, 100],
  bottom: [50, 100],
  'bottom-right': [100, 100],
};

const DEFAULT_BUTTONS: ControlButtonGroup = ['zoom-in', 'zoom-out'];

export class Control implements ControlComponent {
  readonly id: string;
  readonly type = 'control';
  private config: ControlConfig;
  private readonly host = document.createElement('div');
  private readonly toolbar = document.createElement('div');
  private readonly builtInButtons: Record<BuiltInControlButton, CustomControlButton & { iconClass?: string }>;
  private buttonEvents?: AbortController;

  constructor(
    private readonly map: Map,
    overlay: HTMLElement,
    config: ControlConfig,
    initialCamera: CameraState,
  ) {
    this.id = config.id;
    this.config = { ...config };
    this.builtInButtons = {
      'zoom-in': {
        id: 'zoom-in', label: '放大地图', icon: '+',
        onClick: ({ map }) => map.setZoom(map.getZoom() + 1),
      },
      'zoom-out': {
        id: 'zoom-out', label: '缩小地图', icon: '−',
        onClick: ({ map }) => map.setZoom(map.getZoom() - 1),
      },
      'reset-view': {
        id: 'reset-view', label: '重置视角', icon: '', iconClass: 'l7-control-reset-icon',
        onClick: ({ map }) => map.setCamera(initialCamera),
      },
    };
    this.host.className = 'l7-control-host';
    this.toolbar.className = 'l7-control-toolbar';
    this.toolbar.setAttribute('role', 'group');
    this.toolbar.setAttribute('aria-label', '地图控件');
    this.setButtons(config.buttons);
    this.place();
    this.host.append(this.toolbar);
    overlay.append(this.host);
  }

  get options(): Readonly<ControlConfig> {
    return this.config;
  }

  update(patch: ControlUpdate): void {
    const config: ControlConfig = { ...this.config, ...patch, id: this.id, type: this.type };
    if (config.buttons !== this.config.buttons) this.setButtons(config.buttons);
    this.config = config;
    this.place();
  }

  destroy(): void {
    this.buttonEvents?.abort();
    this.host.remove();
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
    const elements = groups.filter((buttons) => buttons.length).map((buttons) => {
      const group = document.createElement('div');
      group.className = 'l7-control-group';
      group.append(...buttons.map((option) => this.createButton(option, events.signal)));
      return group;
    });
    this.buttonEvents?.abort();
    this.buttonEvents = events;
    this.toolbar.replaceChildren(...elements);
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

    if (builtIn) button.disabled = !this.map.canSetCamera();
    button.addEventListener('click', (event) => {
      definition.onClick({ map: this.map, event });
    }, { signal });

    return button;
  }
}
