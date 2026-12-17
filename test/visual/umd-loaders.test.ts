import { execFile } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { afterAll, beforeAll, describe, expect, test } from 'vitest';
import type { LayerConfig } from '../../src';
import { setupBrowserTests } from './utils';

const root = fileURLToPath(new URL('../../', import.meta.url));
const assetUrl = (file: string) => `/@fs${encodeURI(join(root, 'test', 'visual', 'fixture', file))}`;
const coordinates: [number, number] = [6.86, 45.83];
const loaders: { file: string; entry: string; layers: LayerConfig[] }[] = [
  {
    file: 'l7-loaders-cog.min.js',
    entry: '@antv/l7/loaders/cog',
    layers: [
      { id: 'cog', type: 'cog', data: assetUrl('alps-relief.tif'), maxSize: 64 },
      { id: 'terrain', type: 'terrain', data: assetUrl('alps-dem.tif'), maxSize: 64 },
    ],
  },
  {
    file: 'l7-loaders-model.min.js',
    entry: '@antv/l7/loaders/model',
    layers: [{ id: 'model', type: 'model', data: assetUrl('avocado.glb'), coordinates }],
  },
  {
    file: 'l7-loaders-point-cloud.min.js',
    entry: '@antv/l7/loaders/point-cloud',
    layers: [{ id: 'cloud', type: 'point-cloud', data: assetUrl('alps-cloud.ply'), coordinates }],
  },
];

describe('standalone UMD loaders', () => {
  const runtime = setupBrowserTests();
  let outDir: string;

  beforeAll(async () => {
    outDir = await mkdtemp(join(tmpdir(), 'l7-umd-'));
    await promisify(execFile)(process.execPath, ['vite.umd.mjs', outDir], { cwd: root });
  }, 30_000);

  afterAll(async () => {
    if (outDir) await rm(outDir, { force: true, recursive: true });
  });

  test('converts GeoJSON without unsafe-eval in the UMD bundle', async () => {
    const page = await runtime.browser.newPage();
    const url = `${runtime.baseUrl}/geojson-csp`;
    await page.route(`${url}/l7.min.js`, (route) => route.fulfill({
      contentType: 'text/javascript',
      path: join(outDir, 'l7.min.js'),
    }));
    await page.route(`${url}/`, (route) => route.fulfill({
      contentType: 'text/html',
      headers: { 'Content-Security-Policy': "script-src 'self'" },
      body: '<script src="./l7.min.js"></script><script src="./probe.js"></script>',
    }));
    // Run the conversion in a page script. page.evaluate can bypass the document's CSP.
    await page.route(`${url}/probe.js`, (route) => route.fulfill({
      contentType: 'text/javascript',
      body: `
        const table = L7.tableFromGeoJSON({
          type: 'FeatureCollection',
          features: [{
            type: 'Feature',
            geometry: { type: 'Point', coordinates: [0, 0] },
            properties: { name: 'example' },
          }],
        });
        document.title = String(table.arrow.numRows);
      `,
    }));

    try {
      await page.goto(`${url}/`);
      expect((await page.pageErrors()).map((error) => error.message)).toEqual([]);
      expect(await page.title()).toBe('1');
    } finally {
      await page.close();
    }
  });

  test('loads file data through separate classic scripts', async () => {
    const page = runtime.page;
    const url = `${runtime.baseUrl}/umd-loaders`;
    await page.route(url, (route) => route.fulfill({
      contentType: 'text/html',
      body: '<div id="map" style="width:400px;height:300px"></div>',
    }));
    await page.route('https://unpkg.com/@loaders.gl/ply@*/dist/ply-worker.js', (route) => route.fulfill({
      contentType: 'text/javascript',
      path: join(root, 'node_modules', '@loaders.gl', 'ply', 'dist', 'ply-worker.js'),
    }));

    await page.goto(url);
    await page.addScriptTag({ path: join(outDir, 'l7.min.js') });
    const map = await page.evaluateHandle(async (center) => {
      const { L7 } = window as typeof window & { L7: typeof import('../../src') };
      const map = new L7.Map({ container: 'map', map: { type: 'none', center, zoom: 9 } });
      await map.ready;
      return map;
    }, coordinates);

    try {
      for (const { entry, layers } of loaders) {
        await expect(map.evaluate((map, config) => map.addLayer(config), layers[0])).rejects.toThrow(entry);
      }
      for (const { file, layers } of loaders) {
        await page.addScriptTag({ path: join(outDir, file) });
        const ids = await map.evaluate(async (map, configs) => {
          for (const config of configs) await map.addLayer(config);
          return configs.map(({ id }) => map.getLayer(id)?.id);
        }, layers);
        expect(ids).toEqual(layers.map(({ id }) => id));
      }
    } finally {
      await map.evaluate((map) => map.destroy());
    }
  }, 30_000);
});
