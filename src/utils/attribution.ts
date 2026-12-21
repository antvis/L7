import type { ControlPosition } from '../component/control';
import { POSITION } from '../component/utils';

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

/** Mount attribution entries on the control overlay; returns a cleanup or undefined when there is nothing to show. */
export function createAttribution(
  overlay: HTMLElement,
  options: AttributionOptions,
  entries: AttributionEntry[],
): (() => void) | undefined {
  if (!entries.length) return undefined;

  // 底图适配器的默认条目未来在此拼在用户条目之前；按 id 去重，先到先得。
  const byId = new Map<string, AttributionEntry>();
  for (const entry of entries) if (!byId.has(entry.id)) byId.set(entry.id, entry);

  const host = document.createElement('div');
  host.className = 'l7-attribution';
  host.dataset.collapsible = String(options.collapsible ?? true);
  if (host.dataset.collapsible === 'true') host.dataset.expanded = 'false';

  const toggle = document.createElement('button');
  toggle.className = 'l7-attribution-toggle';
  toggle.type = 'button';
  toggle.textContent = 'i';
  toggle.setAttribute('aria-label', 'Attribution');
  toggle.addEventListener('click', () => {
    host.dataset.expanded = host.dataset.expanded === 'true' ? 'false' : 'true';
  });

  const panel = document.createElement('div');
  panel.className = 'l7-attribution-panel';
  panel.replaceChildren(...[...byId.values()].map((entry) => {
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

  host.append(toggle, panel);
  overlay.append(host);
  return () => host.remove();
}
