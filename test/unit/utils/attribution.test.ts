import { afterEach, beforeEach, describe, expect, it, test, vi } from 'vitest';
import { createAttribution } from '../../../src/utils/attribution';
import { setupBrowserTests } from '../../visual/utils';

class StubElement {
  className = '';
  open?: boolean;
  textContent = '';
  readonly style: Record<string, string> = {};
  readonly attributes = new Map<string, string>();
  readonly children: StubElement[] = [];
  removed = false;

  setAttribute(name: string, value: string): void {
    this.attributes.set(name, value);
  }

  replaceChildren(...children: StubElement[]): void {
    this.children.splice(0, this.children.length, ...children);
  }

  append(...children: StubElement[]): void {
    this.children.push(...children);
  }

  remove(): void {
    this.removed = true;
  }
}

describe('createAttribution', () => {
  let created: StubElement[];
  let overlay: StubElement;

  beforeEach(() => {
    created = [];
    overlay = new StubElement();
    vi.stubGlobal('document', {
      createElement: () => {
        const el = new StubElement();
        created.push(el);
        return el;
      },
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns undefined without entries and mounts nothing', () => {
    expect(createAttribution(overlay as unknown as HTMLElement, {})).toBeUndefined();
    expect(createAttribution(overlay as unknown as HTMLElement, { entries: [] })).toBeUndefined();
    expect(overlay.children).toHaveLength(0);
  });

  it('renders entries as links or spans at the default position', () => {
    const cleanup = createAttribution(overlay as unknown as HTMLElement, {
      entries: [
        { label: '© OpenStreetMap contributors', url: 'https://www.openstreetmap.org/copyright' },
        { label: 'Imagery © NASA' },
      ],
    });
    expect(cleanup).toBeTypeOf('function');
    const [host, toggle, link, span] = created;
    expect(host.className).toBe('l7-attribution');
    expect(host.open).toBeUndefined();
    expect(toggle.className).toBe('l7-attribution-toggle');
    expect(toggle.textContent).toBe('i');
    expect(toggle.attributes.get('aria-label')).toBe('Attribution');
    expect(host.children).toEqual([toggle, link, span]);
    expect(link).toMatchObject({
      href: 'https://www.openstreetmap.org/copyright',
      target: '_blank',
      rel: 'noreferrer noopener',
      className: 'l7-attribution-item',
      textContent: '© OpenStreetMap contributors',
    });
    expect(span).toMatchObject({ className: 'l7-attribution-item', textContent: 'Imagery © NASA' });
    expect(host.style).toEqual({
      left: '100%',
      top: '100%',
      transform: 'translate(-100%, -100%) translate(0px, 0px)',
    });
    expect(overlay.children).toEqual([host]);
  });

  it('honors position, offsets and collapsible false', () => {
    createAttribution(overlay as unknown as HTMLElement, {
      entries: [{ label: '© OSM' }],
      position: 'top-left',
      offsetX: 8,
      offsetY: -4,
      collapsible: false,
    });
    const [host, toggle] = created;
    expect(host.open).toBe(true);
    expect(toggle.style.display).toBe('none');
    expect(host.style).toEqual({
      left: '0%',
      top: '0%',
      transform: 'translate(0%, 0%) translate(8px, -4px)',
    });
  });

  it('cleanup removes the host', () => {
    const cleanup = createAttribution(overlay as unknown as HTMLElement, { entries: [{ label: '© OSM' }] });
    const host = created[0];
    expect(host.removed).toBe(false);
    cleanup!();
    expect(host.removed).toBe(true);
  });
});

describe.sequential('Attribution (browser)', () => {
  const runtime = setupBrowserTests();

  test('renders entries as given and collapses by default', { timeout: 30_000 }, async () => {
    const probe = await runtime.browser.newPage({ deviceScaleFactor: 2 });
    try {
      const url = `${runtime.baseUrl}/attribution-test`;
      await probe.route(url, (route) => route.fulfill({
        contentType: 'text/html',
        body: '<body style="margin:0"><div id="map" style="width:420px;height:300px"></div></body>',
      }));
      await probe.goto(url);
      const l7 = await probe.evaluateHandle<typeof import('../../../src')>(
        `import(${JSON.stringify(runtime.moduleUrl)})`,
      );
      await probe.evaluateHandle(async ({ Map }) => {
        const map = new Map({
          container: 'map',
          map: { type: 'none', center: [3, 4], zoom: 3 },
          attribution: {
            entries: [
              { label: '© OpenStreetMap contributors', url: 'https://www.openstreetmap.org/copyright' },
              { label: 'Imagery © NASA' },
            ],
          },
        });
        await map.ready;
      }, l7);
      const host = probe.locator('.l7-attribution');
      expect(await host.count()).toBe(1);
      expect(await host.getAttribute('open')).toBe(null);
      expect(await host.locator('.l7-attribution-item').count()).toBe(2);
      expect(await host.locator('a[href="https://www.openstreetmap.org/copyright"]').textContent())
        .toBe('© OpenStreetMap contributors');
      await host.locator('.l7-attribution-toggle').click();
      expect(await host.getAttribute('open')).toBe('');
    } finally {
      await probe.close();
    }
  });

  test('stays hidden without entries', async () => {
    const probe = await runtime.browser.newPage({ deviceScaleFactor: 2 });
    try {
      const url = `${runtime.baseUrl}/attribution-test-2`;
      await probe.route(url, (route) => route.fulfill({
        contentType: 'text/html',
        body: '<body style="margin:0"><div id="map" style="width:420px;height:300px"></div></body>',
      }));
      await probe.goto(url);
      const l7 = await probe.evaluateHandle<typeof import('../../../src')>(
        `import(${JSON.stringify(runtime.moduleUrl)})`,
      );
      await probe.evaluateHandle(async ({ Map }) => {
        const map = new Map({ container: 'map', map: { type: 'none', center: [3, 4], zoom: 3 } });
        await map.ready;
      }, l7);
      expect(await probe.locator('.l7-attribution').count()).toBe(0);
    } finally {
      await probe.close();
    }
  });
});
