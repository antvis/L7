import type { ControlPosition } from '../component/control';
import { POSITION } from '../component/utils';

export interface AttributionEntry {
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
  /** Additional entries; rendered as given, callers are responsible for deduplication. */
  entries?: AttributionEntry[];
}

/** Mount attribution entries on the control overlay; returns a cleanup or undefined when there is nothing to show. */
export function createAttribution(overlay: HTMLElement, options: AttributionOptions): (() => void) | undefined {
  const entries = options.entries;
  if (!entries?.length) return undefined;

  const collapsible = options.collapsible ?? true;
  const host = document.createElement('details');
  host.className = 'l7-attribution';
  if (!collapsible) host.open = true;

  const toggle = document.createElement('summary');
  toggle.className = 'l7-attribution-toggle';
  toggle.textContent = 'i';
  toggle.setAttribute('aria-label', 'Attribution');
  if (!collapsible) toggle.style.display = 'none';

  host.replaceChildren(toggle, ...entries.map((entry) => {
    const item: HTMLAnchorElement | HTMLSpanElement = entry.url
      ? Object.assign(document.createElement('a'), { href: entry.url, target: '_blank', rel: 'noreferrer noopener' })
      : document.createElement('span');
    item.className = 'l7-attribution-item';
    item.textContent = entry.label;
    return item;
  }));

  const [x, y] = POSITION[options.position ?? 'bottom-right'];
  const { offsetX = 0, offsetY = 0 } = options;
  host.style.left = `${x}%`;
  host.style.top = `${y}%`;
  host.style.transform = `translate(${-x}%, ${-y}%) translate(${offsetX}px, ${offsetY}px)`;

  overlay.append(host);
  return () => host.remove();
}
