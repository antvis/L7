import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { describe, expect, test } from 'vitest';
import { setupBrowserTests } from './utils';

describe('Hangzhou terrain roadbook', () => {
  const runtime = setupBrowserTests();

  test('keeps the current view when flattening the terrain and moving the route marker', async () => {
    const { page, baseUrl } = runtime;
    const source = (await readFile(new URL('../../site/demos/hangzhou-terrain-route.js', import.meta.url), 'utf8'))
      .replace("'@antv/l7'", JSON.stringify(runtime.moduleUrl))
      .replace('const map = new Map', 'const map = window.roadbookMap = new Map');
    const assets = new URL('../../site/public/example-data/', import.meta.url);
    for (const file of ['track.geojson', 'dem.json', 'satellite.webp', 'avatar.webp']) {
      const name = `hangzhou-roadbook-${file}`;
      await page.route(`${baseUrl}/example-data/${name}`, (route) =>
        route.fulfill({ path: fileURLToPath(new URL(name, assets)) }));
    }
    await page.route(baseUrl + '/roadbook', (route) =>
      route.fulfill({ contentType: 'text/html', body: '<div id="map" style="width:640px;height:480px"></div><script type="module">' + source + '</script>' }));
    await page.goto(baseUrl + '/roadbook');
    await page.waitForFunction(() => document.querySelector('#route-full')?.getAttribute('d')?.startsWith('M'));
    const map = await page.evaluateHandle<import('../../src').Map>('window.roadbookMap');
    const before = await map.evaluate((map) => {
      map.setCamera({ zoom: 13, bearing: 10, longitude: 120.12, latitude: 30.22 });
      return map.getCamera();
    });
    await page.locator('#route-pitch').click();
    expect(await map.evaluate((map) => map.getCamera())).toEqual({ ...before, pitch: 0 });
    const focus = page.locator('#route-head');
    const previous = await focus.getAttribute('transform');
    expect(previous).toMatch(/^translate\(/);
    await page.locator('#route-progress').evaluate((element: HTMLInputElement) => {
      element.valueAsNumber = Number(element.max) / 2;
      element.dispatchEvent(new Event('input'));
    });
    expect(await focus.getAttribute('transform')).not.toBe(previous);
    expect(await page.locator('#route-played').getAttribute('d')).toMatch(/^M.*L/);
  }, 30_000);
});
