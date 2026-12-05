import type { Map } from '../map';
import { BaseComponent } from './base';

export interface PopupConfig {
  id: string;
  type: 'popup';
  coordinates: [number, number];
  /** 字符串作为文本显示；需要自定义内容时可传入 DOM 元素。 */
  content: string | HTMLElement;
  visible?: boolean;
  closeButton?: boolean;
  offsetX?: number;
  offsetY?: number;
}

export type PopupUpdate = Partial<Omit<PopupConfig, 'id' | 'type'>>;

export interface PopupComponent {
  readonly id: string;
  readonly type: 'popup';
  readonly options: Readonly<PopupConfig>;
}

export class Popup extends BaseComponent<PopupConfig> implements PopupComponent {
  private readonly content = document.createElement('div');
  private readonly close = document.createElement('button');
  private readonly events = new AbortController();

  constructor(private readonly map: Map, overlay: HTMLElement, config: PopupConfig) {
    super(config);
    this.host.className = 'l7-popup';
    this.content.className = 'l7-popup-content';
    this.close.className = 'l7-popup-close';
    this.close.type = 'button';
    this.close.setAttribute('aria-label', '关闭弹窗');
    this.close.textContent = '×';
    this.close.addEventListener('click', () => this.update({ visible: false }), { signal: this.events.signal });
    this.host.append(this.content, this.close);
    overlay.append(this.host);
    this.setContent();
    this.place();
  }

  protected onUpdate(previous: PopupConfig): void {
    if (this.config.content !== previous.content) this.setContent();
    this.place();
  }

  refresh(): void {
    this.place();
  }

  private place(): void {
    const { coordinates, visible = true, closeButton = true, offsetX = 0, offsetY = 0 } = this.config;
    const point = this.map.project(coordinates);
    this.host.hidden = !visible || !point;
    this.close.hidden = !closeButton;
    if (point) {
      this.host.style.left = `${point[0] + offsetX}px`;
      this.host.style.top = `${point[1] + offsetY}px`;
    }
  }

  destroy(): void {
    this.events.abort();
    super.destroy();
  }

  private setContent(): void {
    this.content.replaceChildren(this.config.content);
  }
}
