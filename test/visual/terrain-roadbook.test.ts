import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { PNG } from 'pngjs';
import { describe, expect, test } from 'vitest';
import { setupBrowserTests } from './utils';

describe('Hangzhou terrain roadbook', () => {
  const runtime = setupBrowserTests();

  test('keeps the current view when flattening the terrain and moving the route marker', async () => {
    const { page, baseUrl } = runtime;
    const modulePath = fileURLToPath(new URL('../../src/index.ts', import.meta.url));
    const source = (await readFile(new URL('../../site/demos/hangzhou-terrain-route.js', import.meta.url), 'utf8'))
      .replace("'@antv/l7'", JSON.stringify(`/@fs${encodeURI(modulePath)}`))
      .replace('const map = new Map', 'const map = window.roadbookMap = new Map');
    const routeData = await readFile(new URL('./fixture/hangzhou-terrain-route.geojson', import.meta.url));
    const tile = new PNG({ width: 2, height: 2 });
    tile.data.set([129, 44, 0, 255, 129, 44, 0, 255, 129, 44, 0, 255, 129, 44, 0, 255]);
    const png = PNG.sync.write(tile);
    await page.route('https://elevation-tiles-prod.s3.amazonaws.com/**', (route) =>
      route.fulfill({ contentType: 'image/png', headers: { 'access-control-allow-origin': '*' }, body: png }));
    await page.route('https://tiles1.geovisearth.com/base/v1/img/**', (route) =>
      route.fulfill({ contentType: 'image/png', headers: { 'access-control-allow-origin': '*' }, body: png }));
    await page.route('https://mdn.alipayobjects.com/afts/file/evGdTqmehRcAAAAAQBAAAAgAetugAQFr', (route) =>
      route.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: routeData }));
    await page.route(baseUrl + '/roadbook', (route) =>
      route.fulfill({ contentType: 'text/html', body: '<div id="map" style="width:640px;height:480px"></div><script type="module">' + source + '</script>' }));
    await page.goto(baseUrl + '/roadbook');
    await page.waitForFunction(() => document.querySelector('#route-full')?.getAttribute('d')?.startsWith('M'));
    const map = await page.evaluateHandle<import('../../src').Map>('window.roadbookMap');
    const before = await map.evaluate((map) => {
      map.setCamera({ zoom: 13, bearing: 10, longitude: 120.12, latitude: 30.22 });
      return map.getCamera();
    });
    const focus = page.locator('#route-head');
    const previousX = await focus.getAttribute('cx');
    await page.locator('#route-pitch').click();
    expect(await map.evaluate((map) => map.getCamera())).toEqual({ ...before, pitch: 0 });
    await page.locator('#route-progress').evaluate((element: HTMLInputElement) => {
      element.valueAsNumber = Number(element.max) / 2;
      element.dispatchEvent(new Event('input'));
    });
    expect(await focus.getAttribute('cx')).not.toBe(previousX);
    expect(await page.locator('#route-played').getAttribute('d')).toMatch(/^M.*L/);
  }, 30_000);
});
