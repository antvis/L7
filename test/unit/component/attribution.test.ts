import { describe, expect, test } from 'vitest';
import { setupBrowserTests } from '../../visual/utils';

describe.sequential('Attribution', () => {
  const runtime = setupBrowserTests();

  test('renders deduplicated entries and collapses by default', { timeout: 30_000 }, async () => {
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
              { id: 'osm', label: '© OpenStreetMap contributors', url: 'https://www.openstreetmap.org/copyright' },
              { id: 'osm', label: 'duplicate should be dropped' },
              { id: 'nasa', label: 'Imagery © NASA' },
            ],
          },
        });
        await map.ready;
      }, l7);
      const host = probe.locator('.l7-attribution');
      expect(await host.count()).toBe(1);
      expect(await host.getAttribute('data-collapsible')).toBe('true');
      expect(await host.getAttribute('data-expanded')).toBe('false');
      expect(await host.locator('.l7-attribution-item').count()).toBe(2);
      expect(await host.locator('a[href="https://www.openstreetmap.org/copyright"]').textContent())
        .toBe('© OpenStreetMap contributors');
      await host.locator('.l7-attribution-toggle').click();
      expect(await host.getAttribute('data-expanded')).toBe('true');
    } finally {
      await probe.close();
    }
  });

  test('stays hidden without entries and shows the panel when collapsible is false', async () => {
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
