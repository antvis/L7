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
const assetUrl = (file: string) => `/@fs${new URL(`./fixture/${file}`, import.meta.url).pathname}`;
const coordinates: [number, number] = [6.86, 45.83];
const loaders = [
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
    layers: [
      { id: 'model', type: 'model', data: assetUrl('avocado.glb'), coordinates },
      {
        id: 'mesh', type: 'model', coordinates, rotation: [-90, 0, 0], pickable: true,
        data: { primitives: [{ positions: [-10000, -10000, 0, 10000, -10000, 0, 0, 10000, 0] }] },
      },
    ],
  },
  {
    file: 'l7-loaders-point-cloud.min.js',
    entry: '@antv/l7/loaders/point-cloud',
    layers: [{ id: 'cloud', type: 'point-cloud', data: assetUrl('alps-cloud.ply'), coordinates }],
  },
] satisfies { file: string; entry: string; layers: LayerConfig[] }[];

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

  async function openUmdMap(zoom = 9) {
    const page = runtime.page;
    const url = `${runtime.baseUrl}/umd-loaders`;
    await page.route(url, (route) => route.fulfill({
      contentType: 'text/html',
      body: '<div id="map" style="width:400px;height:300px"></div>',
    }), { times: 1 });
    await page.goto(url);
    await page.addScriptTag({ path: join(outDir, 'l7.min.js') });
    return page.evaluateHandle(async ({ center, zoom }) => {
      const { L7 } = window as typeof window & { L7: typeof import('../../src') };
      const map = new L7.Map({ container: 'map', map: { type: 'none', center, zoom } });
      await map.ready;
      return map;
    }, { center: coordinates, zoom });
  }

  test('enables file loaders and model rendering through separate classic scripts', async () => {
    const page = runtime.page;
    await page.route('https://unpkg.com/@loaders.gl/ply@*/dist/ply-worker.js', (route) => route.fulfill({
      contentType: 'text/javascript',
      path: join(root, 'node_modules', '@loaders.gl', 'ply', 'dist', 'ply-worker.js'),
    }));
    const map = await openUmdMap();

    try {
      for (const { entry, layers } of loaders) {
        for (const config of layers) {
          await expect(map.evaluate((map, config) => map.addLayer(config), config)).rejects.toThrow(entry);
        }
      }
      for (const { file, layers } of loaders) {
        await page.addScriptTag({ path: join(outDir, file) });
        const ids = await map.evaluate(async (map, configs) => {
          for (const config of configs) await map.addLayer(config);
          return configs.map(({ id }) => map.getLayer(id)?.id);
        }, layers);
        expect(ids).toEqual(layers.map(({ id }) => id));
      }
      const picked = await map.evaluate(async (map, center) => {
        await map.exportImage();
        return map.pick(map.project(center)!)?.layer.id;
      }, coordinates);
      expect(picked).toBe('mesh');
    } finally {
      await map.evaluate((map) => map.destroy());
    }
  }, 30_000);

  test('draws a textured GLB with the model extension', async () => {
    const map = await openUmdMap(12);
    try {
      await runtime.page.addScriptTag({ path: join(outDir, 'l7-loaders-model.min.js') });
      const painted = await map.evaluate(async (map, layer) => {
        await map.addLayer(layer);
        const image = await createImageBitmap(await map.exportImage());
        const context = new OffscreenCanvas(image.width, image.height).getContext('2d')!;
        context.drawImage(image, 0, 0);
        image.close();
        const pixels = context.getImageData(0, 0, context.canvas.width, context.canvas.height).data;
        return pixels.some((value, index) => index % 4 === 3 && value > 0);
      }, {
        id: 'textured-model', type: 'model', coordinates, data: assetUrl('avocado.glb'),
        scale: 60000, rotation: [-90, 0, 0],
      } satisfies LayerConfig);
      expect(painted).toBe(true);
    } finally {
      await map.evaluate((map) => map.destroy());
    }
  }, 30_000);
});
