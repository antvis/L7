import { readFile } from 'node:fs/promises';
import { PNG } from 'pngjs';
import { describe, expect, test } from 'vitest';
import { setupBrowserTests } from './utils';

describe('Hangzhou terrain roadbook', () => {
  const runtime = setupBrowserTests();

  test('keeps the current view when flattening the terrain and moving the route marker', async () => {
    const { page, baseUrl } = runtime;
    const source = (await readFile(new URL('../../site/demos/hangzhou-terrain-route.js', import.meta.url), 'utf8'))
      .replace("'@antv/l7'", JSON.stringify(runtime.moduleUrl))
      .replace('const map = new Map', 'const map = window.roadbookMap = new Map');
    const headers = { 'access-control-allow-origin': '*' };
    await page.route('https://cdn.jsdelivr.net/**/hangzhou-roadbook-track.geojson', (route) =>
      route.fulfill({ headers, json: {
        type: 'Feature', properties: {},
        geometry: { type: 'LineString', coordinates: [[120.08, 30.27], [120.12, 30.21], [120.16, 30.23]] },
      } }));
    await page.route('https://mdn.alipayobjects.com/afts/file/rjLHRYNpyV4AAAAAYEAAAAgAetugAQFr', (route) =>
      route.fulfill({ headers, json: {
        bounds: [120.06, 30.18, 120.18, 30.29], width: 2, height: 2, elevations: [0, 40, 80, 120],
      } }));
    const image = new PNG({ width: 1, height: 1 });
    image.data.set([40, 80, 120, 255]);
    const png = PNG.sync.write(image);
    for (const url of [
      'https://mdn.alipayobjects.com/afts/file/qIB7S6veP2EAAAAAgCAAAAgAetugAQFr',
      'https://cdn.jsdelivr.net/**/hangzhou-roadbook-avatar.webp',
    ]) {
      await page.route(url, (route) => route.fulfill({ headers, contentType: 'image/png', body: png }));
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
