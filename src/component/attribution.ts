import type { ControlPosition } from './control';
import { POSITION } from './utils';

export interface AttributionEntry {
  /** Data source identifier, used for deduplication. */
  id: string;
  /** Display text, e.g. '© OpenStreetMap contributors'. */
  label: string;
  /** Click-through link. */
  url?: string;
}

export interface AttributionOptions {
  position?: ControlPosition;
  offsetX?: number;
  offsetY?: number;
  /** Collapses to an info icon, defaults to true. */
  collapsible?: boolean;
  /** Additional entries; merged with basemap defaults and deduplicated by id. */
  entries?: AttributionEntry[];
}

export class Attribution {
  private readonly host = document.createElement('div');
  private readonly panel = document.createElement('div');
  private readonly toggle = document.createElement('button');

  constructor(overlay: HTMLElement, private readonly options: AttributionOptions = {}) {
    this.host.className = 'l7-attribution';
    this.panel.className = 'l7-attribution-panel';
    this.toggle.className = 'l7-attribution-toggle';
    this.toggle.type = 'button';
    this.toggle.textContent = 'i';
    this.toggle.setAttribute('aria-label', 'Attribution');
    this.toggle.addEventListener('click', () => {
      this.host.dataset.expanded = this.host.dataset.expanded === 'true' ? 'false' : 'true';
    });
    this.host.dataset.collapsible = String(options.collapsible ?? true);
    if (this.host.dataset.collapsible === 'true') this.host.dataset.expanded = 'false';
    this.host.append(this.toggle, this.panel);
    overlay.append(this.host);
    this.place();
  }

  setEntries(entries: AttributionEntry[]): void {
    this.panel.replaceChildren(...entries.map((entry) => {
      const item: HTMLAnchorElement | HTMLSpanElement = entry.url
        ? Object.assign(document.createElement('a'), { href: entry.url, target: '_blank', rel: 'noreferrer noopener' })
        : document.createElement('span');
      item.className = 'l7-attribution-item';
      item.textContent = entry.label;
      return item;
    }));
    this.host.hidden = !entries.length;
  }

  destroy(): void {
    this.host.remove();
  }

  private place(): void {
    const { position = 'bottom-right', offsetX = 0, offsetY = 0 } = this.options;
    const [x, y] = POSITION[position];
    this.host.style.left = `${x}%`;
    this.host.style.top = `${y}%`;
    this.host.style.transform = `translate(${-x}%, ${-y}%) translate(${offsetX}px, ${offsetY}px)`;
  }
}
