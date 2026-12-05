import type { Map } from '../map';
import { AnchoredOverlay, type OverlayOptions } from './anchored-overlay';

export interface PopupOptions extends OverlayOptions {
  /** 字符串以纯文本显示。自定义 HTML 请传入元素。 */
  content?: string | HTMLElement;
  closeButton?: boolean;
}

export class Popup extends AnchoredOverlay {
  private readonly body = document.createElement('div');

  constructor(options: PopupOptions = {}) {
    const element = document.createElement('section');
    element.className = 'l7-popup';
    element.dataset.anchor = options.anchor ?? 'bottom';
    element.setAttribute('role', 'dialog');
    element.setAttribute('aria-label', '地图信息');
    super(element, { ...options, offset: options.offset ?? [0, -8] });
    this.body.className = 'l7-popup-body';
    element.append(this.body);
    if (options.closeButton ?? true) {
      element.classList.add('l7-popup-closable');
      const button = document.createElement('button');
      button.className = 'l7-ui-button l7-popup-close';
      button.type = 'button';
      button.textContent = '×';
      button.setAttribute('aria-label', '关闭弹窗');
      button.addEventListener('click', () => this.remove());
      element.append(button);
    }
    element.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') this.remove();
    });
    this.setContent(options.content ?? '');
  }

  addTo(map: Map): this {
    map.addPopup(this);
    return this;
  }

  setContent(content: string | HTMLElement): this {
    this.body.replaceChildren(content);
    return this;
  }
}
