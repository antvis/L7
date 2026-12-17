import { describe, expect, test } from 'vitest';
import type { Position } from '../../../src';
import { setupBrowserTests } from '../../visual/utils';

describe.sequential('Draw Multi editing', () => {
  const runtime = setupBrowserTests();

  test('imports, renders and edits Multi features', async () => {
    const probe = await runtime.browser.newPage({ viewport: { width: 800, height: 600 } });
    try {
      const map = await runtime.openMap(probe, { type: 'none', center: [0, 0], zoom: 4 });
      const draw = await map.evaluateHandle(async (map) => map.addComponent({
        id: 'multi-editor', type: 'draw',
        distance: { enabled: true, showTotal: true },
        area: { enabled: true },
        data: {
          type: 'FeatureCollection',
          features: [
            {
              type: 'Feature', id: 'multi-point',
              geometry: { type: 'MultiPoint', coordinates: [[0, 0], [4, 4]] },
            },
            {
              type: 'Feature', id: 'multi-line',
              geometry: {
                type: 'MultiLineString',
                coordinates: [[[0, 0], [1, 0], [2, 0]], [[4, 4], [5, 5], [6, 6]]],
              },
            },
            {
              type: 'Feature', id: 'multi-polygon',
              geometry: {
                type: 'MultiPolygon',
                coordinates: [
                  [[[0, 0], [2, 0], [2, 2], [0, 2], [0, 0]]],
                  [[[4, 4], [6, 4], [6, 6], [4, 6], [4, 4]]],
                ],
              },
            },
          ],
        },
      }));
      expect(await draw.evaluate((draw) => draw.getAll().features.length)).toBe(3);
      expect(await map.evaluate((map) => map.getLayer('multi-editor-point')?.data?.length)).toBeGreaterThan(0);
      expect(await map.evaluate((map) => map.getLayer('multi-editor-line')?.data?.length)).toBeGreaterThan(0);
      expect(await map.evaluate((map) => map.getLayer('multi-editor-polygon')?.data?.length)).toBeGreaterThan(0);
      expect(await map.evaluate((map) => map.getLayer('multi-editor-measurements')?.data?.length)).toBeGreaterThan(0);

      const bounds = (await probe.locator('#map').boundingBox())!;
      const drag = async (from: Position, offset: Position): Promise<void> => {
        const start = await map.evaluate((map, coordinates) => map.project(coordinates)!, from);
        await probe.mouse.move(bounds.x + start[0], bounds.y + start[1]);
        await probe.mouse.down();
        await probe.mouse.move(bounds.x + start[0] + offset[0], bounds.y + start[1] + offset[1], { steps: 5 });
        await probe.mouse.up();
      };

      await draw.evaluate((draw) => draw.selectFeature('multi-polygon'));
      await drag([6, 4], [25, 10]);
      await expect.poll(() => draw.evaluate((draw) => {
        const feature = draw.get('multi-polygon')!;
        return feature.geometry.type === 'MultiPolygon' ? feature.geometry.coordinates[1][0][1][0] : null;
      })).not.toBe(6);
      expect(await draw.evaluate((draw) => {
        const feature = draw.get('multi-polygon')!;
        return feature.geometry.type === 'MultiPolygon' ? feature.geometry.coordinates[0][0][1] : null;
      })).toEqual([2, 0]);
      expect(await draw.evaluate((draw) => draw.undo())).toBe(true);
      expect(await draw.evaluate((draw) => {
        const feature = draw.get('multi-polygon')!;
        return feature.geometry.type === 'MultiPolygon' ? feature.geometry.coordinates[1][0][1] : null;
      })).toEqual([6, 4]);

      await draw.evaluate((draw) => draw.selectFeature('multi-line'));
      await drag([4.5, 4.5], [15, 10]);
      await expect.poll(() => draw.evaluate((draw) => {
        const feature = draw.get('multi-line')!;
        return feature.geometry.type === 'MultiLineString' ? feature.geometry.coordinates[1].length : 0;
      })).toBe(4);
      expect(await draw.evaluate((draw) => {
        const feature = draw.get('multi-line')!;
        return feature.geometry.type === 'MultiLineString' ? feature.geometry.coordinates[0].length : 0;
      })).toBe(3);

      await draw.evaluate((draw) => draw.selectFeature('multi-point'));
      await drag([4, 4], [20, 20]);
      await expect.poll(() => draw.evaluate((draw) => {
        const feature = draw.get('multi-point')!;
        return feature.geometry.type === 'MultiPoint' ? feature.geometry.coordinates[1][0] : null;
      })).not.toBe(4);
      expect(await draw.evaluate((draw) => {
        const feature = draw.get('multi-point')!;
        return feature.geometry.type === 'MultiPoint' ? feature.geometry.coordinates[0] : null;
      })).toEqual([0, 0]);
      await map.evaluate((map) => map.destroy());
    } finally {
      await probe.close();
    }
  }, 30_000);
});
