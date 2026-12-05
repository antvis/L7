import type { CameraState } from '../engine';
import type { Map } from '../map';
import { mountHTML, type UIRendering } from './utils';

export type ControlPosition =
  | 'top-left' | 'top' | 'top-right'
  | 'bottom-left' | 'bottom' | 'bottom-right'
  | 'left-top' | 'left' | 'left-bottom'
  | 'right-top' | 'right' | 'right-bottom';

export type BuiltInControlButton = 'zoom-in' | 'zoom-out' | 'reset-view' | 'fullscreen';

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

const BUILT_IN_BUTTONS = {
  'zoom-in': {
    label: '放大地图', icon: '+',
    onClick: ({ map }) => map.setZoom(map.getZoom() + 1),
  },
  'zoom-out': {
    label: '缩小地图', icon: '−',
    onClick: ({ map }) => map.setZoom(map.getZoom() - 1),
  },
  'reset-view': {
    label: '重置视角', icon: '',
    onClick: ({ map, initialCamera }) => map.setCamera(initialCamera),
  },
  fullscreen: {
    label: '全屏地图', icon: '⛶',
    onClick: ({ map, updateFullscreen }) => {
      const container = map.getContainer();
      const doc = container.ownerDocument;
      const task = doc.fullscreenElement === container
        ? doc.exitFullscreen()
        : container.requestFullscreen();
      void task.catch(updateFullscreen);
    },
  },
} satisfies Record<BuiltInControlButton, {
  label: string;
  icon: string;
  onClick(context: Parameters<CustomControlButton['onClick']>[0] & {
    initialCamera: CameraState;
    updateFullscreen?: () => void;
  }): void;
}>;

const DEFAULT_BUTTONS: ControlButtonGroup = ['zoom-in', 'zoom-out'];

export class Control implements ControlComponent {
  readonly id: string;
  readonly type = 'control';
  private config: ControlConfig;
  private readonly host = document.createElement('div');
  private readonly toolbar = document.createElement('div');
  private readonly stopPainting?: () => void;
  private buttonEvents?: AbortController;

  constructor(
    private readonly map: Map,
    overlay: HTMLElement,
    config: ControlConfig,
    private readonly initialCamera: CameraState,
    mode: UIRendering,
  ) {
    this.id = config.id;
    this.config = { ...config };
    this.host.className = 'l7-control-host';
    this.toolbar.className = 'l7-control-toolbar';
    this.toolbar.setAttribute('role', 'group');
    this.toolbar.setAttribute('aria-label', '地图控件');
    this.setButtons(config.buttons);
    this.place();
    overlay.append(this.host);
    this.stopPainting = mountHTML(this.host, this.toolbar, mode);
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
    this.stopPainting?.();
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
    const { icon, label } = typeof option === 'string' ? BUILT_IN_BUTTONS[option] : option;
    const button = document.createElement('button');
    button.className = 'l7-control-button';
    button.type = 'button';
    button.title = label;
    button.setAttribute('aria-label', label);
    button.dataset.action = typeof option === 'string' ? option : option.id;

    const symbol = document.createElement('span');
    symbol.setAttribute('aria-hidden', 'true');
    if (option === 'reset-view') symbol.className = 'l7-control-reset-icon';
    symbol.append(icon);
    button.append(symbol);

    const updateFullscreen = option === 'fullscreen' ? this.bindFullscreen(button, signal) : undefined;
    if (typeof option === 'string' && option !== 'fullscreen') {
      button.disabled = !this.map.canSetCamera();
    }
    const onClick = typeof option === 'string'
      ? (context: Parameters<CustomControlButton['onClick']>[0]) => {
        BUILT_IN_BUTTONS[option].onClick({ ...context, initialCamera: this.initialCamera, updateFullscreen });
      }
      : (context: Parameters<CustomControlButton['onClick']>[0]) => option.onClick(context);
    button.addEventListener('click', (event) => {
      onClick({ map: this.map, event });
    }, { signal });

    return button;
  }

  private bindFullscreen(button: HTMLButtonElement, signal: AbortSignal): () => void {
    const container = this.map.getContainer();
    const doc = container.ownerDocument;
    const update = () => {
      const active = doc.fullscreenElement === container;
      button.title = active ? '退出全屏' : '全屏地图';
      button.setAttribute('aria-label', button.title);
      button.setAttribute('aria-pressed', String(active));
    };
    button.disabled = !doc.fullscreenEnabled;
    doc.addEventListener('fullscreenchange', update, { signal });
    update();
    return update;
  }
}
