import { PNG } from 'pngjs';
import { describe, expect, test } from 'vitest';
import { isMagenta, setupBrowserTests } from './utils';

describe('S2 cell rendering', () => {
  const runtime = setupBrowserTests();

  test.each(['none', 'globe'] as const)('draws and picks both sides of the date line in %s', async (type) => {
    const page = runtime.page;
    const map = await runtime.openMap(page, { type, center: [180, 0], zoom: 0, backgroundColor: '#000000' });
    const samples = await map.evaluate(async (map) => {
      await map.addLayer({
        id: 'cells', type: 's2', data: [{ cell: '7', color: '#ff00ff', value: 42 }],
        field: 'cell', fill: { field: 'color' }, pickable: true,
      });
      await map.exportImage();
      return [178, -178, 125].map((longitude) => {
        const pixel = map.project([longitude, 0])!;
        const hit = map.pick(pixel);
        return { pixel, id: hit?.featureId, value: hit?.properties?.value };
      });
    });
    const image = PNG.sync.read(await page.locator('canvas').screenshot());
    expect(samples.map(({ pixel, id, value }) => ({ drawn: isMagenta(image, pixel), id, value }))).toEqual([
      { drawn: true, id: '7', value: 42 }, { drawn: true, id: '7', value: 42 },
      { drawn: false, id: undefined, value: undefined },
    ]);
  });

  test('fills and picks a root cell around the north pole', async () => {
    const page = runtime.page;
    const map = await runtime.openMap(page, { type: 'globe', center: [0, 70], zoom: 0 });
    const samples = await map.evaluate(async (map) => {
      await map.addLayer({ id: 'polar', type: 's2', data: [{ cell: '5' }], field: 'cell', fill: '#ff00ff', pickable: true });
      await map.exportImage();
      return [80, 30].map((latitude) => {
        const pixel = map.project([0, latitude])!;
        return { pixel, id: map.pick(pixel)?.featureId };
      });
    });
    const image = PNG.sync.read(await page.locator('canvas').screenshot());
    expect(samples.map(({ pixel, id }) => ({ drawn: isMagenta(image, pixel), id }))).toEqual([
      { drawn: true, id: '5' }, { drawn: false, id: undefined },
    ]);
  });
});
