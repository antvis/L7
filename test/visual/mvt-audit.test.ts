import { PNG } from 'pngjs';
import { describe, expect, test } from 'vitest';
import { createCase } from './fixture/cases/layer-mvt-full';
import { setupBrowserTests } from './utils';

describe('MVT rendering', () => {
  const runtime = setupBrowserTests();

  test('applies layer opacity to point, line and polygon geometry', async () => {
    const map = await runtime.openMap(runtime.page, { type: 'none', center: [0, 0], zoom: 0, backgroundColor: '#ffffff' });
    const [layer] = createCase().layers;
    const capture = async (opacity: number) => {
      const bytes = await map.evaluate(async (map, { layer, opacity }) => {
        await map.addLayer({ ...layer, opacity });
        const center = map.project([0, 0])!;
        for (let frame = 0; frame < 120 && !map.pick(center); frame++) {
          await new Promise(requestAnimationFrame);
        }
        if (!map.pick(center)) throw new Error('MVT fixture did not load');
        const image = await map.exportImage();
        map.removeLayer(layer.id);
        return [...new Uint8Array(await image.arrayBuffer())];
      }, { layer, opacity });
      return PNG.sync.read(Buffer.from(bytes)).data;
    };
    expect((await capture(1)).some((channel) => channel !== 255)).toBe(true);
    expect((await capture(0)).every((channel) => channel === 255)).toBe(true);
  }, 30_000);
});
