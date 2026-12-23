import { fileURLToPath } from 'node:url';
import { PNG } from 'pngjs';
import { describe, expect, test } from 'vitest';
import { createCase } from './fixture/cases/layer-mvt-full';
import { isMagenta, setupBrowserTests } from './utils';

describe('MVT rendering', () => {
  const runtime = setupBrowserTests();

  test('does not stretch a lake from the hydrography demo across the Mercator viewport', async () => {
    const page = await runtime.browser.newPage({ deviceScaleFactor: 1 });
    try {
      const map = await runtime.openMap(page, { type: 'none', center: [67.5, 41.2], zoom: 3.4 });
      const tile = fileURLToPath(new URL('./fixture/world.pbf', import.meta.url));
      await page.route('**/tiles/0/0/0.pbf', (route) => route.fulfill({ path: tile }));
      const lake = [-112.5, 41.2] as const;
      await map.evaluate(async (map, lake) => {
        await map.addLayer({
          id: 'water', type: 'mvt', data: { tiles: '/tiles/{z}/{x}/{y}.pbf', maxTileZoom: 0 },
          sourceLayer: 'lakes', polygon: { fill: '#ff00ff' }, pickable: true,
        });
        map.setCenter([...lake]);
      }, lake);
      await expect.poll(() => map.evaluate((map) => map.pick([200, 150])?.properties?.name)).toBe('Great Salt');
      const capture = async () => {
        await map.evaluate(async (map) => { await map.exportImage(); });
        return PNG.sync.read(await page.locator('canvas').screenshot());
      };
      expect(isMagenta(await capture(), [200, 150])).toBe(true);
      await map.evaluate((map) => map.setCenter([67.5, 41.2]));
      const drawn = isMagenta(await capture(), [200, 150]);
      const hit = await map.evaluate((map) => map.pick([200, 150])?.properties?.name ?? null);
      expect({ drawn, hit }).toEqual({ drawn: false, hit: null });
    } finally {
      await page.close();
    }
  }, 30_000);

  test('applies layer opacity to point, line and polygon geometry', async () => {
    const map = await runtime.openMap(runtime.page, { type: 'none', center: [0, 0], zoom: 0, backgroundColor: '#ffffff' });
    const [layer] = createCase().layers;
    if (layer.type !== 'mvt') throw new Error('Expected MVT fixture');
    const serializableLayer = { ...layer };
    delete serializableLayer.filter;
    const capture = async (opacity: number) => {
      const bytes = await map.evaluate(async (map, { layer, opacity }) => {
        await map.addLayer({ ...layer, opacity, filter: () => true });
        const center = map.project([0, 0])!;
        for (let frame = 0; frame < 120 && !map.pick(center); frame++) {
          await new Promise(requestAnimationFrame);
        }
        if (!map.pick(center)) throw new Error('MVT fixture did not load');
        const image = await map.exportImage();
        map.removeLayer(layer.id);
        return [...new Uint8Array(await image.arrayBuffer())];
      }, { layer: serializableLayer, opacity });
      return PNG.sync.read(Buffer.from(bytes)).data;
    };
    expect((await capture(1)).some((channel) => channel !== 255)).toBe(true);
    expect((await capture(0)).every((channel) => channel === 255)).toBe(true);
  }, 30_000);
});
