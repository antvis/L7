import { describe, expect, test } from 'vitest';
import type { Position } from '../../../src';
import { setupBrowserTests } from '../../visual/utils';

describe.sequential('Draw', () => {
  const runtime = setupBrowserTests();

  test('draws and edits all geometry types', async () => {
    const probe = await runtime.browser.newPage({ viewport: { width: 800, height: 600 } });
    try {
      const map = await runtime.openMap(probe, { type: 'none', center: [0, 0], zoom: 4 });
      const draw = await map.evaluateHandle(async (map) => {
        const draw = await map.addComponent({
          id: 'editor', type: 'draw', bbox: true,
          distance: { enabled: true, showSegment: true, showTotal: true },
          area: { enabled: true },
        });
        draw.on('error', ({ error }) => {
          map.getContainer().dataset.error = error?.message;
        });
        return draw;
      });
      const container = probe.locator('#map');
      const bounds = (await container.boundingBox())!;
      expect(await probe.getByRole('group', { name: '地图绘制控件' }).locator('button').count()).toBe(10);

      const click = async (position: Position, clickCount = 1): Promise<void> => {
        const pixel = await map.evaluate((map, coordinates) => map.project(coordinates)!, position);
        await probe.mouse.click(bounds.x + pixel[0], bounds.y + pixel[1], { clickCount });
      };
      const drag = async (from: Position, offset: Position): Promise<void> => {
        const start = await map.evaluate((map, coordinates) => map.project(coordinates)!, from);
        await probe.mouse.move(bounds.x + start[0], bounds.y + start[1]);
        await probe.mouse.down();
        await probe.mouse.move(bounds.x + start[0] + offset[0], bounds.y + start[1] + offset[1], { steps: 5 });
        await probe.mouse.up();
      };

      await draw.evaluate((draw) => draw.setMode('point', { continueDrawing: false }));
      await click([0, 0]);
      await expect.poll(() => draw.evaluate((draw) => draw.getAll().features.length)).toBe(1);
      expect(await draw.evaluate((draw) => draw.getMode())).toBe('select');

      await draw.evaluate((draw) => draw.setMode('line'));
      await click([-3, -1]);
      await click([0, 0]);
      await click([3, 1], 2);
      await expect.poll(() => draw.evaluate((draw) => draw.getAll().features.length)).toBe(2);

      await draw.evaluate((draw) => draw.setMode('polygon'));
      await click([-3, -2]);
      await click([3, -2]);
      await click([0, 2], 2);
      await expect.poll(() => draw.evaluate((draw) => draw.getAll().features.length)).toBe(3);

      await draw.evaluate((draw) => draw.setMode('rectangle'));
      await click([-2, -1]);
      await click([2, 2]);
      await expect.poll(() => draw.evaluate((draw) => draw.getAll().features.length)).toBe(4);

      const rectangle = await draw.evaluate((draw) => {
        const feature = draw.getAll().features.find((item) => item.properties?.drawType === 'rectangle')!;
        return { id: feature.id!, ring: feature.geometry.type === 'Polygon' ? feature.geometry.coordinates[0] : [] };
      });
      await draw.evaluate((draw, id) => draw.selectFeature(id), rectangle.id);
      await drag(rectangle.ring[2], [30, 15]);
      await expect.poll(() => draw.evaluate((draw, id) => {
        const feature = draw.get(id)!;
        return feature.geometry.type === 'Polygon' ? feature.geometry.coordinates[0][2][0] : null;
      }, rectangle.id)).not.toBe(rectangle.ring[2][0]);
      expect(await draw.evaluate((draw, id) => {
        const feature = draw.get(id)!;
        return feature.geometry.type === 'Polygon' ? feature.geometry.coordinates[0][0] : null;
      }, rectangle.id)).toEqual(rectangle.ring[0]);

      await draw.evaluate((draw) => draw.setMode('circle'));
      await draw.evaluate((draw) => draw.setMode('circle', { steps: 6 }));
      await click([0, 0]);
      await click([0, 2]);
      await expect.poll(() => draw.evaluate((draw) => draw.getAll().features.length)).toBe(5);
      expect(await map.evaluate((map) => map.getZoom())).toBe(4);
      expect(await draw.evaluate((draw) => {
        const feature = draw.getAll().features.at(-1)!;
        return feature.geometry.type === 'Polygon' ? feature.geometry.coordinates[0].length : 0;
      })).toBe(7);
      expect(await draw.evaluate((draw) => 'bbox' in draw.getAll().features[0])).toBe(true);
      expect(await map.evaluate((map) => map.getLayer('editor-measurements')?.data?.length)).toBeGreaterThan(0);

      const lineId = await draw.evaluate((draw) => draw.getAll().features.find((feature) => feature.properties?.drawType === 'line')!.id!);
      await draw.evaluate((draw, id) => draw.selectFeature(id), lineId);
      const firstVertex = await draw.evaluate((draw, id) => {
        const feature = draw.get(id)!;
        return feature.geometry.type === 'LineString' ? feature.geometry.coordinates[0] : null;
      }, lineId);
      await drag(firstVertex!, [20, 12]);
      await expect.poll(() => draw.evaluate((draw, id) => {
        const feature = draw.get(id)!;
        return feature.geometry.type === 'LineString' ? feature.geometry.coordinates[0][0] : null;
      }, lineId)).not.toBe(firstVertex![0]);

      const middle = await draw.evaluate((draw, id) => {
        const feature = draw.get(id)!;
        if (feature.geometry.type !== 'LineString') return null;
        const [a, b] = feature.geometry.coordinates;
        return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] as Position;
      }, lineId);
      const beforeInsert = await draw.evaluate((draw, id) => {
        const feature = draw.get(id)!;
        return feature.geometry.type === 'LineString' ? feature.geometry.coordinates.length : 0;
      }, lineId);
      await drag(middle!, [12, 8]);
      await expect.poll(() => draw.evaluate((draw, id) => {
        const feature = draw.get(id)!;
        return feature.geometry.type === 'LineString' ? feature.geometry.coordinates.length : 0;
      }, lineId)).toBe(beforeInsert + 1);

      const inserted = await draw.evaluate((draw, id) => {
        const feature = draw.get(id)!;
        return feature.geometry.type === 'LineString' ? feature.geometry.coordinates[1] : null;
      }, lineId);
      const insertedPixel = await map.evaluate((map, coordinates) => map.project(coordinates)!, inserted!);
      await probe.mouse.click(bounds.x + insertedPixel[0], bounds.y + insertedPixel[1], { button: 'right' });
      await expect.poll(() => draw.evaluate((draw, id) => {
        const feature = draw.get(id)!;
        return feature.geometry.type === 'LineString' ? feature.geometry.coordinates.length : 0;
      }, lineId)).toBe(beforeInsert);

      const beforeInvalid = await draw.evaluate((draw) => draw.getAll().features.length);
      await draw.evaluate((draw) => draw.setMode('polygon', {
        validate: () => ({ valid: false, reason: 'invalid polygon' }),
      }));
      await click([-3, -2]);
      await click([3, -2]);
      await click([0, 2], 2);
      expect(await draw.evaluate((draw) => draw.getAll().features.length)).toBe(beforeInvalid);
      expect(await container.getAttribute('data-error')).toBe('invalid polygon');
      await draw.evaluate((draw) => draw.abortDrawing());

      await draw.evaluate((draw) => draw.setMode('line', {
        interaction: 'click-drag', dragSample: { distance: 2, interval: 0 },
      }));
      await drag([-2, 0], [45, 20]);
      await expect.poll(() => draw.evaluate((draw) => draw.getAll().features.length)).toBe(beforeInvalid + 1);

      await draw.evaluate((draw, id) => draw.setFeatureProperty(id, 'name', 'route'), lineId);
      expect(await draw.evaluate((draw, id) => draw.get(id)?.properties?.name, lineId)).toBe('route');
      const beforeDelete = await draw.evaluate((draw) => draw.getAll().features.length);
      await draw.evaluate((draw) => draw.deleteSelected());
      expect(await draw.evaluate((draw) => draw.getAll().features.length)).toBe(beforeDelete - 1);

      expect(await map.evaluate((map) => map.removeComponent('editor'))).toBe(true);
      expect(await map.evaluate((map) => map.getLayer('editor-line'))).toBeUndefined();
      expect(await container.locator('.l7-draw-host').count()).toBe(0);
      await map.evaluate((map) => map.destroy());
    } finally {
      await probe.close();
    }
  }, 60_000);

  test('renders previews alongside existing business properties', async () => {
    const probe = await runtime.browser.newPage({ viewport: { width: 800, height: 600 } });
    try {
      const map = await runtime.openMap(probe, { type: 'none', center: [0, 0], zoom: 4 });
      const draw = await map.evaluateHandle(async (map) => {
        const draw = await map.addComponent({
          id: 'preview-editor', type: 'draw',
          data: {
            type: 'FeatureCollection',
            features: [{
              type: 'Feature', id: 'existing-point', properties: { name: 'existing' },
              geometry: { type: 'Point', coordinates: [1, 1] },
            }],
          },
          modeOptions: { rectangle: { interaction: 'click-move-or-drag' } },
        });
        draw.on('error', ({ error }) => {
          if (error) map.getContainer().dataset.previewError = error.message;
        });
        return draw;
      });
      await draw.evaluate((draw) => draw.setMode('rectangle'));
      const bounds = (await probe.locator('#map').boundingBox())!;
      const first = await map.evaluate((map) => map.project([-2, -1])!);
      await probe.mouse.click(bounds.x + first[0], bounds.y + first[1]);
      const second = await map.evaluate((map) => map.project([2, 1])!);
      await probe.mouse.click(bounds.x + second[0], bounds.y + second[1]);
      await expect.poll(() => draw.evaluate((draw) => draw.getAll().features.length)).toBe(2);
      await draw.evaluate((draw) => draw.setMode('circle', { steps: 6 }));
      const center = await map.evaluate((map) => map.project([0, 0])!);
      await probe.mouse.click(bounds.x + center[0], bounds.y + center[1]);
      const edge = await map.evaluate((map) => map.project([0, 1])!);
      await probe.mouse.click(bounds.x + edge[0], bounds.y + edge[1]);
      await expect.poll(() => draw.evaluate((draw) => draw.getAll().features.length)).toBe(3);
      expect(await probe.locator('#map').getAttribute('data-preview-error')).toBeNull();
      await map.evaluate((map) => map.destroy());
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('applies the drawing cursor to the canvas that receives pointer events', async () => {
    const probe = await runtime.browser.newPage({ viewport: { width: 800, height: 600 } });
    try {
      const map = await runtime.openMap(probe, { type: 'none', center: [0, 0], zoom: 4 });
      const draw = await map.evaluateHandle(async (map) => map.addComponent({ id: 'cursor-editor', type: 'draw' }));
      await map.evaluate((map) => {
        map.getContainer().querySelector('canvas')!.style.cursor = 'grab';
      });
      await draw.evaluate((draw) => draw.setMode('rectangle'));
      expect(await map.evaluate((map) => getComputedStyle(map.getContainer().querySelector('canvas')!).cursor)).toBe('crosshair');
      await draw.evaluate((draw) => draw.setMode('select'));
      expect(await map.evaluate((map) => getComputedStyle(map.getContainer().querySelector('canvas')!).cursor)).toBe('grab');
      await map.evaluate((map) => map.destroy());
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('renders SVG icons and updates their colors', async () => {
    const probe = await runtime.browser.newPage({ viewport: { width: 800, height: 600 } });
    try {
      const map = await runtime.openMap(probe, { type: 'none', center: [0, 0], zoom: 4 });
      const draw = await map.evaluateHandle(async (map) => map.addComponent({ id: 'icon-editor', type: 'draw' }));
      const buttons = probe.locator('.l7-draw-button');
      expect(await buttons.locator('svg.l7-draw-icon').count()).toBe(10);
      expect(await buttons.first().locator('svg').getAttribute('viewBox')).toBe('0 0 24 24');

      await map.evaluate(async (map) => {
        await map.updateComponent('icon-editor', { iconColor: '#123456', activeIconColor: '#abcdef' });
      });
      await draw.evaluate((draw) => draw.setMode('rectangle'));
      expect(await probe.locator('.l7-draw-button[data-action="line"]').evaluate((button) => button.style.color)).toBe('rgb(18, 52, 86)');
      const active = probe.locator('.l7-draw-button[data-action="rectangle"]');
      expect(await active.evaluate((button) => button.style.color)).toBe('rgb(171, 205, 239)');
      expect(await active.locator('svg').evaluate((svg) => getComputedStyle(svg).stroke)).toBe('rgb(171, 205, 239)');

      await map.evaluate(async (map) => {
        await map.updateComponent('icon-editor', { activeIconColor: '#ff5500' });
      });
      expect(await active.evaluate((button) => button.style.color)).toBe('rgb(255, 85, 0)');
      await map.evaluate((map) => map.destroy());
    } finally {
      await probe.close();
    }
  }, 30_000);
});
