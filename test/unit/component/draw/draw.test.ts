import { describe, expect, test } from 'vitest';
import type { Position } from '../../../../src';
import { setupBrowserTests } from '../../../visual/utils';

describe.sequential('Draw', () => {
  const runtime = setupBrowserTests();

  test('cleans up a failed initialization without removing existing layers', async () => {
    const probe = await runtime.browser.newPage();
    try {
      const map = await runtime.openMap(probe, { type: 'none' });
      const existing = await map.evaluateHandle((map) => map.addLayer({
        id: 'editor-line', type: 'line', data: { type: 'FeatureCollection', features: [] },
      }));
      await expect(map.evaluate((map) => map.addComponent({ id: 'editor', type: 'draw' })))
        .rejects.toThrow('Duplicate layer.id: editor-line');

      expect(await map.evaluate((map, layer) => ({
        keptExisting: map.getLayer('editor-line') === layer,
        partialLayers: Boolean(map.getLayer('editor-polygon')),
        component: Boolean(map.getComponent('editor')),
      }), existing)).toEqual({ keptExisting: true, partialLayers: false, component: false });
      expect(await probe.locator('.l7-draw-host').count()).toBe(0);

      expect(await map.evaluate(async (map) => {
        map.removeLayer('editor-line');
        return (await map.addComponent({ id: 'editor', type: 'draw' })).type;
      })).toBe('draw');
    } finally {
      await probe.close();
    }
  });

  test('ignores marker clicks while drawing on the same map', async () => {
    const probe = await runtime.browser.newPage({ viewport: { width: 800, height: 600 } });
    try {
      const map = await runtime.openMap(probe, { type: 'none', center: [0, 0], zoom: 4 });
      const draw = await map.evaluateHandle(async (map) => {
        await map.addComponent({
          id: 'marker', type: 'marker', coordinates: [0, 0],
          onClick: () => { map.getContainer().dataset.markerClicked = 'true'; },
        });
        return map.addComponent({ id: 'editor', type: 'draw', mode: 'point', controls: false });
      });
      expect(await map.evaluate((map) => Boolean(map.getLayer('editor-measurements')))).toBe(true);
      await probe.locator('.l7-marker').click();
      expect(await probe.locator('#map').getAttribute('data-marker-clicked')).toBe('true');
      expect(await draw.evaluate((draw) => draw.getAll().features)).toHaveLength(0);

      await probe.locator('#map').click({ position: { x: 200, y: 200 } });
      expect(await draw.evaluate((draw) => draw.getAll().features)).toHaveLength(1);
    } finally {
      await probe.close();
    }
  });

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
      const tools = probe.getByRole('group', { name: 'Drawing tools' });
      const labels = await tools.getByRole('button').evaluateAll((buttons) => buttons.map((button) => button.getAttribute('aria-label')));
      expect(labels).toEqual(['Select', 'Point', 'Line', 'Polygon', 'Rectangle', 'Circle', 'Undo', 'Redo', 'Delete', 'Clear']);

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

  test('wraps long helper text and keeps it inside the container near the edges', async () => {
    const probe = await runtime.browser.newPage({ viewport: { width: 800, height: 600 } });
    try {
      const map = await runtime.openMap(probe, { type: 'none', center: [0, 0], zoom: 4 });
      await map.evaluateHandle(async (map) => {
        const draw = await map.addComponent({
          id: 'edge-editor', type: 'draw',
          helper: { drawContinue: 'Click to add another vertex. This long helper wraps and stays inside the map near the edge.' },
        });
        draw.setMode('line');
        draw.appendCoordinates([[0, 0]]);
        return draw;
      });
      const container = (await probe.locator('#map').boundingBox())!;
      await probe.mouse.move(container.x + container.width - 3, container.y + container.height - 3);
      const helper = (await probe.locator('.l7-draw-helper').boundingBox())!;
      expect(helper.width).toBeLessThanOrEqual(242);
      expect(helper.x).toBeGreaterThanOrEqual(container.x);
      expect(helper.y).toBeGreaterThanOrEqual(container.y);
      expect(helper.x + helper.width).toBeLessThanOrEqual(container.x + container.width);
      expect(helper.y + helper.height).toBeLessThanOrEqual(container.y + container.height);
      await map.evaluate((map) => map.destroy());
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('lets double-clicks contribute vertices until the draft is finishable', async () => {
    const probe = await runtime.browser.newPage({ viewport: { width: 800, height: 600 } });
    try {
      const map = await runtime.openMap(probe, { type: 'none', center: [0, 0], zoom: 4 });
      const draw = await map.evaluateHandle(async (map) => {
        const draw = await map.addComponent({ id: 'dblclick-editor', type: 'draw', controls: false });
        draw.setMode('line');
        return draw;
      });
      const bounds = (await probe.locator('#map').boundingBox())!;
      const click = async (position: Position, clickCount = 1): Promise<void> => {
        const pixel = await map.evaluate((map, coordinates) => map.project(coordinates)!, position);
        await probe.mouse.click(bounds.x + pixel[0], bounds.y + pixel[1], { clickCount });
      };

      await click([0, 0], 2);
      expect(await draw.evaluate((draw) => draw.getAll().features.length)).toBe(0);
      expect(await draw.evaluate((draw) => draw.getModeState())).toBe('drawing');

      await click([2, 1], 2);
      await expect.poll(() => draw.evaluate((draw) => draw.getAll().features.length)).toBe(1);
      const feature = await draw.evaluate((draw) => draw.getAll().features[0]);
      const coordinates = feature.geometry.type === 'LineString' ? feature.geometry.coordinates : [];
      expect(coordinates).toHaveLength(2);
      expect(new Set(coordinates.map((position) => position.join(','))).size).toBe(2);
      await map.evaluate((map) => map.destroy());
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('rejects features outside the containWithin fence but accepts the ones inside', async () => {
    const probe = await runtime.browser.newPage({ viewport: { width: 800, height: 600 } });
    try {
      const map = await runtime.openMap(probe, { type: 'none', center: [5, 5], zoom: 4 });
      const draw = await map.evaluateHandle(async (map) => {
        const draw = await map.addComponent({
          id: 'fence-editor', type: 'draw', controls: false,
          constraints: {
            containWithin: { type: 'Feature', geometry: { type: 'Polygon', coordinates: [[[0, 0], [10, 0], [10, 10], [0, 10], [0, 0]]] } },
          },
        });
        draw.on('error', ({ error }) => { map.getContainer().dataset.fenceError = error?.message ?? ''; });
        draw.setMode('line');
        return draw;
      });
      const bounds = (await probe.locator('#map').boundingBox())!;
      const click = async (position: Position, clickCount = 1): Promise<void> => {
        const pixel = await map.evaluate((map, coordinates) => map.project(coordinates)!, position);
        await probe.mouse.click(bounds.x + pixel[0], bounds.y + pixel[1], { clickCount });
      };

      await click([12, 5]);
      expect(await draw.evaluate((draw) => draw.getAll().features.length)).toBe(0);
      expect(await draw.evaluate((draw) => draw.getModeState())).toBe('ready');
      expect(await map.evaluate((map) => map.getContainer().dataset.fenceError)).toBe('Outside drawing area');

      await click([8, 5]);
      expect(await draw.evaluate((draw) => draw.getModeState())).toBe('drawing');
      await click([12, 5]);
      expect(await draw.evaluate((draw) => draw.getModeState())).toBe('drawing');
      expect(await map.evaluate((map) => map.getContainer().dataset.fenceError)).toBe('Outside drawing area');

      await click([6, 5]);
      await click([6, 5], 2);
      await expect.poll(() => draw.evaluate((draw) => draw.getAll().features.length)).toBe(1);
      await map.evaluate((map) => map.destroy());
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('finishes a one-click draft with the double-clicked position as the last vertex', async () => {
    const probe = await runtime.browser.newPage({ viewport: { width: 800, height: 600 } });
    try {
      const map = await runtime.openMap(probe, { type: 'none', center: [0, 0], zoom: 4 });
      const draw = await map.evaluateHandle(async (map) => {
        const draw = await map.addComponent({ id: 'dbl-finish-editor', type: 'draw', controls: false });
        draw.setMode('line');
        return draw;
      });
      const bounds = (await probe.locator('#map').boundingBox())!;
      const click = async (position: Position, clickCount = 1): Promise<void> => {
        const pixel = await map.evaluate((map, coordinates) => map.project(coordinates)!, position);
        await probe.mouse.click(bounds.x + pixel[0], bounds.y + pixel[1], { clickCount });
      };

      await click([0, 0]);
      await click([2, 1], 2);
      await expect.poll(() => draw.evaluate((draw) => draw.getAll().features.length)).toBe(1);
      const feature = await draw.evaluate((draw) => draw.getAll().features[0]);
      const coordinates = feature.geometry.type === 'LineString' ? feature.geometry.coordinates : [];
      expect(coordinates).toHaveLength(2);
      expect(coordinates[1]?.[0]).toBeCloseTo(2, 1);
      expect(coordinates[1]?.[1]).toBeCloseTo(1, 1);
      await map.evaluate((map) => map.destroy());
    } finally {
      await probe.close();
    }
  }, 30_000);
});

describe.sequential('Draw advanced interactions', () => {
  const runtime = setupBrowserTests();

  test.each([
    { trigger: 'deleteSelected', action: 'delete', event: undefined, all: false, selected: true, history: true },
    { trigger: 'deleteAll', action: 'deleteAll', event: undefined, all: true, selected: true, history: true },
    { trigger: 'Delete', action: 'delete', event: 'delete', all: false, selected: true, history: true },
    { trigger: 'delete', action: 'delete', event: 'delete', all: false, selected: true, history: true },
    { trigger: 'clear', action: 'clear', event: 'clear', all: true, selected: true, history: true },
    { trigger: 'clear', action: 'clear', event: 'clear', all: true, selected: false, history: false },
  ])('preserves $trigger events and toolbar state (history: $history)', async ({ trigger, action, event, all, selected, history }) => {
    const probe = await runtime.browser.newPage();
    try {
      const map = await runtime.openMap(probe, { type: 'none' });
      const draw = await map.evaluateHandle(async (map, history) => map.addComponent({
        id: 'delete-editor', type: 'draw', bbox: true, history: history ? {} : false,
        data: {
          type: 'FeatureCollection',
          features: [
            { type: 'Feature', id: 'first', geometry: { type: 'Point', coordinates: [0, 0] } },
            { type: 'Feature', id: 'second', geometry: { type: 'Point', coordinates: [1, 1] } },
            { type: 'Feature', id: 'third', geometry: { type: 'Point', coordinates: [2, 2] } },
          ],
        },
      }), history);
      if (selected) await draw.evaluate((draw) => draw.selectFeatures(['second', 'first']));
      const events = await draw.evaluateHandle((draw) => {
        const log: unknown[] = [];
        const disabled = (action: string) => document.querySelector<HTMLButtonElement>(`.l7-draw-button[data-action="${action}"]`)!.disabled;
        for (const event of ['deselect', 'selectionchange', 'delete', 'clear', 'change'] as const) {
          draw.on(event, ({ action, data, features }) => log.push({
            event, action, data: data.features.map(({ id }) => id),
            features: features?.map(({ id, bbox }) => ({ id, bbox })),
            undoDisabled: disabled('undo'), deleteDisabled: disabled('delete'), clearDisabled: disabled('clear'),
          }));
        }
        return log;
      });

      if (trigger === 'deleteSelected' || trigger === 'deleteAll') {
        await draw.evaluate((draw, trigger) => draw[trigger](), trigger);
      } else if (trigger === 'Delete') {
        await probe.locator('#map').focus();
        await probe.keyboard.press(trigger);
      } else {
        await probe.locator(`.l7-draw-button[data-action="${trigger}"]`).click();
      }

      const data = all ? [] : ['third'];
      const toolbarAtChange = { undoDisabled: !history, deleteDisabled: true, clearDisabled: all && history };
      const expected = [];
      if (selected) expected.push({ event: 'selectionchange', action: undefined, data, features: [], ...toolbarAtChange, deleteDisabled: false });
      if (event) {
        const features = all
          ? ['first', 'second', 'third'].map((id) => ({ id, bbox: undefined }))
          : [{ id: 'second', bbox: [1, 1, 1, 1] }, { id: 'first', bbox: [0, 0, 0, 0] }];
        expected.push({ event, action: undefined, data, features, ...toolbarAtChange });
      }
      expected.push({ event: 'change', action, data, features: undefined, ...toolbarAtChange });
      expect(await events.jsonValue()).toEqual(expected);
      expect(await draw.evaluate((draw) => draw.getSelectedIds())).toEqual([]);
      expect(await probe.locator('.l7-draw-button[data-action="delete"]').isDisabled()).toBe(true);
      expect(await probe.locator('.l7-draw-button[data-action="clear"]').isDisabled()).toBe(all);
      expect(await draw.evaluate((draw) => draw.undo())).toBe(history);
      if (history) {
        expect(await draw.evaluate((draw) => draw.getAll().features.map(({ id }) => id))).toEqual(['first', 'second', 'third']);
        expect(await draw.evaluate((draw) => draw.canUndo())).toBe(false);
      }
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('supports history, keyboard shortcuts and custom controls', async () => {
    const probe = await runtime.browser.newPage({ viewport: { width: 800, height: 600 } });
    try {
      const map = await runtime.openMap(probe, { type: 'none', center: [0, 0], zoom: 4 });
      const draw = await map.evaluateHandle(async (map) => map.addComponent({
        id: 'history-editor', type: 'draw',
        controls: ['point', 'undo', 'redo', {
          id: 'export', label: 'Export', icon: 'E',
          onClick: ({ map }) => { map.getContainer().dataset.exported = 'true'; },
        }],
      }));
      expect(await draw.evaluate((draw) => draw.canUndo())).toBe(false);
      await draw.evaluate((draw) => draw.add({ id: 'p1', geometry: { type: 'Point', coordinates: [0, 0] } }));
      await draw.evaluate((draw) => draw.add({ id: 'p2', geometry: { type: 'Point', coordinates: [1, 1] } }));
      expect(await draw.evaluate((draw) => draw.getAll().features.length)).toBe(2);
      expect(await draw.evaluate((draw) => draw.undo())).toBe(true);
      expect(await draw.evaluate((draw) => draw.getAll().features.length)).toBe(1);
      expect(await draw.evaluate((draw) => draw.redo())).toBe(true);
      expect(await draw.evaluate((draw) => draw.getAll().features.length)).toBe(2);

      await probe.locator('#map').focus();
      await probe.keyboard.press('Control+z');
      await expect.poll(() => draw.evaluate((draw) => draw.getAll().features.length)).toBe(1);
      await probe.keyboard.press('Control+Shift+z');
      await expect.poll(() => draw.evaluate((draw) => draw.getAll().features.length)).toBe(2);
      await draw.evaluate((draw) => draw.selectFeature('p1'));
      await probe.keyboard.press('Delete');
      await expect.poll(() => draw.evaluate((draw) => draw.getAll().features.map((feature) => feature.id))).toEqual(['p2']);
      await draw.evaluate((draw) => draw.undo());
      expect(await draw.evaluate((draw) => draw.getAll().features.map((feature) => feature.id).sort())).toEqual(['p1', 'p2']);

      await probe.getByRole('button', { name: 'Export' }).click();
      expect(await probe.locator('#map').getAttribute('data-exported')).toBe('true');
      await map.evaluate((map) => map.destroy());
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('snaps coordinates and shows configurable helper content', async () => {
    const probe = await runtime.browser.newPage({ viewport: { width: 800, height: 600 } });
    try {
      const map = await runtime.openMap(probe, { type: 'none', center: [0, 0], zoom: 4 });
      const draw = await map.evaluateHandle(async (map) => map.addComponent({
        id: 'snap-editor', type: 'draw',
        data: {
          type: 'FeatureCollection',
          features: [{
            type: 'Feature', id: 'snap-line', geometry: { type: 'LineString', coordinates: [[0, 0], [4, 0]] },
          }],
        },
        snapping: { toCoordinate: true, toLine: true, coordinateTolerance: 12, lineTolerance: 12 },
        helper: { draw: 'Start drawing', drawContinue: 'Add a vertex', drawFinish: 'Finish drawing' },
      }));
      const bounds = (await probe.locator('#map').boundingBox())!;
      const click = async (position: [number, number], clickCount = 1): Promise<void> => {
        const pixel = await map.evaluate((map, coordinates) => map.project(coordinates)!, position);
        await probe.mouse.click(bounds.x + pixel[0], bounds.y + pixel[1], { clickCount });
      };

      await draw.evaluate((draw) => draw.setMode('point', { continueDrawing: false }));
      await click([0.05, 0.02]);
      await expect.poll(() => draw.evaluate((draw) => draw.getAll().features.length)).toBe(2);
      expect(await draw.evaluate((draw) => draw.getAll().features.at(-1)?.geometry.coordinates)).toEqual([0, 0]);

      await draw.evaluate((draw) => draw.setMode('line'));
      await click([1, 0.02]);
      await click([2, 1], 2);
      await expect.poll(() => draw.evaluate((draw) => draw.getAll().features.length)).toBe(3);
      const firstVertex = await draw.evaluate((draw) => {
        const feature = draw.getAll().features.at(-1)!;
        return feature.geometry.type === 'LineString' ? feature.geometry.coordinates[0] : null;
      });
      expect(firstVertex?.[0]).toBeCloseTo(1, 1);
      expect(firstVertex?.[1]).toBeCloseTo(0, 6);

      await draw.evaluate((draw) => draw.setMode('point'));
      const pixel = await map.evaluate((map) => map.project([2, 2])!);
      await probe.mouse.move(bounds.x + pixel[0], bounds.y + pixel[1]);
      expect(await probe.locator('.l7-draw-helper').textContent()).toBe('Start drawing');
      await draw.evaluate((draw) => draw.setHelper('Custom hint'));
      expect(await probe.locator('.l7-draw-helper').textContent()).toBe('Custom hint');
      await map.evaluate(async (map) => {
        await map.updateComponent('snap-editor', {
          helper: false,
          styles: { normalColor: '#111111', activeColor: '#ff0000', measurementColor: '#222222' },
        });
      });
      expect(await probe.locator('.l7-draw-helper').isHidden()).toBe(true);
      await map.evaluate((map) => map.destroy());
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('selects, box-selects, moves and deletes multiple features as one history transaction', async () => {
    const probe = await runtime.browser.newPage({ viewport: { width: 800, height: 600 } });
    try {
      const map = await runtime.openMap(probe, { type: 'none', center: [0, 0], zoom: 4 });
      const draw = await map.evaluateHandle(async (map) => {
        const draw = await map.addComponent({
          id: 'multi-select-editor', type: 'draw', controls: false,
          data: {
            type: 'FeatureCollection',
            features: [
              { type: 'Feature', id: 'p1', geometry: { type: 'Point', coordinates: [-2, 0] } },
              { type: 'Feature', id: 'p2', geometry: { type: 'Point', coordinates: [2, 0] } },
              { type: 'Feature', id: 'p3', geometry: { type: 'Point', coordinates: [0, 2] } },
            ],
          },
        });
        draw.on('selectionchange', ({ features }) => {
          map.getContainer().dataset.selection = features?.map((feature) => String(feature.id)).join(',');
        });
        draw.on('dragend', ({ features }) => {
          map.getContainer().dataset.dragCount = String(features?.length ?? 0);
        });
        return draw;
      });
      const bounds = (await probe.locator('#map').boundingBox())!;
      const pixel = (position: [number, number]) => map.evaluate((map, coordinates) => map.project(coordinates)!, position);
      const click = async (position: [number, number], shiftKey = false) => {
        const point = await pixel(position);
        if (shiftKey) await probe.keyboard.down('Shift');
        await probe.mouse.click(bounds.x + point[0], bounds.y + point[1]);
        if (shiftKey) await probe.keyboard.up('Shift');
      };
      const coordinates = () => draw.evaluate((draw) => Object.fromEntries(
        draw.getAll().features.map((feature) => [feature.id, feature.geometry.coordinates]),
      ));

      await draw.evaluate((draw) => draw.selectFeatures(['p1', 'p2']));
      expect(await draw.evaluate((draw) => draw.getSelectedIds())).toEqual(['p1', 'p2']);
      expect(await draw.evaluate((draw) => draw.getSelected()?.id)).toBe('p2');
      expect(await draw.evaluate((draw) => draw.getSelectedFeatures().length)).toBe(2);
      expect(await probe.locator('#map').getAttribute('data-selection')).toBe('p1,p2');

      await draw.evaluate((draw) => draw.selectFeature('p1'));
      await click([2, 0], true);
      expect(await draw.evaluate((draw) => draw.getSelectedIds())).toEqual(['p1', 'p2']);
      await click([-2, 0], true);
      expect(await draw.evaluate((draw) => draw.getSelectedIds())).toEqual(['p2']);

      await draw.evaluate((draw) => draw.selectFeatures(['p1', 'p2']));
      const before = await coordinates();
      const start = await pixel([-2, 0]);
      await probe.mouse.move(bounds.x + start[0], bounds.y + start[1]);
      await probe.mouse.down();
      await probe.mouse.move(bounds.x + start[0] + 35, bounds.y + start[1] + 20, { steps: 5 });
      await probe.mouse.up();
      await expect.poll(() => probe.locator('#map').getAttribute('data-drag-count')).toBe('2');
      const moved = await coordinates();
      expect(moved.p1[0] - before.p1[0]).toBeCloseTo(moved.p2[0] - before.p2[0], 8);
      expect(moved.p1[1] - before.p1[1]).toBeCloseTo(moved.p2[1] - before.p2[1], 8);

      await draw.evaluate((draw) => draw.undo());
      expect(await coordinates()).toEqual(before);
      await draw.evaluate((draw) => draw.redo());
      expect(await coordinates()).toEqual(moved);

      await draw.evaluate((draw) => draw.deselectFeature());
      const first = await pixel(moved.p1);
      const second = await pixel(moved.p2);
      await probe.keyboard.down('Shift');
      await probe.mouse.move(bounds.x + first[0] - 15, bounds.y + first[1] - 15);
      await probe.mouse.down();
      await probe.mouse.move(bounds.x + second[0] + 15, bounds.y + second[1] + 15, { steps: 5 });
      await probe.mouse.up();
      await probe.keyboard.up('Shift');
      await expect.poll(() => draw.evaluate((draw) => draw.getSelectedIds().sort())).toEqual(['p1', 'p2']);

      await draw.evaluate((draw) => draw.deleteSelected());
      expect(await draw.evaluate((draw) => draw.getAll().features.map((feature) => feature.id))).toEqual(['p3']);
      expect(await draw.evaluate((draw) => draw.getSelectedIds())).toEqual([]);
      await draw.evaluate((draw) => draw.undo());
      expect(await draw.evaluate((draw) => draw.getAll().features.length)).toBe(3);
      await map.evaluate((map) => map.destroy());
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('supports midpoint, angle and custom snapping with visual guides and events', async () => {
    const probe = await runtime.browser.newPage({ viewport: { width: 800, height: 600 } });
    try {
      const map = await runtime.openMap(probe, { type: 'none', center: [0, 0], zoom: 4 });
      const draw = await map.evaluateHandle(async (map) => {
        const draw = await map.addComponent({
          id: 'advanced-snap-editor', type: 'draw', controls: false,
          data: {
            type: 'FeatureCollection',
            features: [{
              type: 'Feature', id: 'guide-line',
              geometry: { type: 'LineString', coordinates: [[0, 0], [4, 0]] },
            }],
          },
          snapping: {
            toCoordinate: false, toLine: false, toMidpoint: true,
            coordinateTolerance: 15, showGuides: true,
          },
        });
        draw.on('snap', () => {
          const container = map.getContainer();
          container.dataset.snapCount = String(Number(container.dataset.snapCount ?? 0) + 1);
        });
        draw.on('unsnap', () => {
          const container = map.getContainer();
          container.dataset.unsnapCount = String(Number(container.dataset.unsnapCount ?? 0) + 1);
        });
        return draw;
      });
      const bounds = (await probe.locator('#map').boundingBox())!;
      const pixel = (position: [number, number]) => map.evaluate((map, coordinates) => map.project(coordinates)!, position);
      const click = async (position: [number, number]) => {
        const point = await pixel(position);
        await probe.mouse.click(bounds.x + point[0], bounds.y + point[1]);
      };
      const move = async (position: [number, number]) => {
        const point = await pixel(position);
        await probe.mouse.move(bounds.x + point[0], bounds.y + point[1]);
      };

      await draw.evaluate((draw) => draw.setMode('line'));
      await click([1, 1]);
      await move([2.05, 0.05]);
      await expect.poll(() => map.evaluate((map) =>
        map.getLayer('advanced-snap-editor-handles')?.data?.featureIds?.includes('draw-snap-guide'),
      )).toBe(true);
      expect(await probe.locator('#map').getAttribute('data-snap-count')).toBe('1');
      await move([3, 3]);
      await expect.poll(() => map.evaluate((map) =>
        map.getLayer('advanced-snap-editor-handles')?.data?.featureIds?.includes('draw-snap-guide') ?? false,
      )).toBe(false);
      expect(await probe.locator('#map').getAttribute('data-unsnap-count')).toBe('1');
      await draw.evaluate((draw) => draw.abortDrawing());

      await map.evaluate(async (map) => {
        await map.updateComponent('advanced-snap-editor', {
          snapping: { toCoordinate: false, toLine: false, toDegree: { degree: 90 }, showGuides: true },
        });
      });
      await draw.evaluate((draw) => draw.setMode('line'));
      await click([0, 0]);
      await click([1, 0.1]);
      await draw.evaluate((draw) => draw.finishDrawing());
      const angleLine = await draw.evaluate((draw) => {
        const feature = draw.getAll().features.at(-1)!;
        return feature.geometry.type === 'LineString' ? feature.geometry.coordinates : [];
      });
      expect(Math.abs(angleLine[1][0] - angleLine[0][0])).toBeGreaterThan(0.9);
      expect(angleLine[1][1]).toBeCloseTo(angleLine[0][1], 8);

      await map.evaluate(async (map) => {
        await map.updateComponent('advanced-snap-editor', {
          snapping: { toCustom: (position) => [Math.round(position[0]), Math.round(position[1])] },
        });
      });
      await draw.evaluate((draw) => draw.setMode('point', { continueDrawing: false }));
      await click([1.2, 1.2]);
      expect(await draw.evaluate((draw) => draw.getAll().features.at(-1)?.geometry.coordinates)).toEqual([1, 1]);
      await map.evaluate((map) => map.destroy());
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('supports real touch drawing, editing and runtime touch opt-out', async () => {
    const probe = await runtime.browser.newPage({ hasTouch: true, viewport: { width: 800, height: 600 } });
    try {
      const map = await runtime.openMap(probe, { type: 'none', center: [0, 0], zoom: 4 });
      const initialTouchAction = await map.evaluate((map) => map.getContainer().style.touchAction);
      const draw = await map.evaluateHandle(async (map) => map.addComponent({
        id: 'touch-editor', type: 'draw', controls: false, touchBuffer: 25,
        data: {
          type: 'FeatureCollection',
          features: [{
            type: 'Feature', id: 'touch-point', geometry: { type: 'Point', coordinates: [-2, 0] },
          }],
        },
      }));
      const bounds = (await probe.locator('#map').boundingBox())!;
      const session = await probe.context().newCDPSession(probe);
      const pixel = (position: [number, number]) => map.evaluate((map, coordinates) => map.project(coordinates)!, position);
      const tap = async (position: [number, number]) => {
        const point = await pixel(position);
        await probe.touchscreen.tap(bounds.x + point[0], bounds.y + point[1]);
      };
      const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', points: number[][] = []) =>
        session.send('Input.dispatchTouchEvent', {
          type, touchPoints: points.map(([x, y], id) => ({ x, y, id })),
        });
      const drag = async (position: [number, number], offset: [number, number]) => {
        const point = await pixel(position);
        const x = bounds.x + point[0];
        const y = bounds.y + point[1];
        await touch('touchStart', [[x, y]]);
        for (let step = 1; step <= 5; step++) {
          await touch('touchMove', [[x + offset[0] * step / 5, y + offset[1] * step / 5]]);
        }
        await touch('touchEnd');
      };

      const beforeDrag = await draw.evaluate((draw) => draw.get('touch-point')?.geometry.coordinates);
      await drag([-2, 0], [35, 20]);
      await expect.poll(() => draw.evaluate((draw) => draw.get('touch-point')?.geometry.coordinates))
        .not.toEqual(beforeDrag);
      await expect.poll(() => map.evaluate((map) => map.getContainer().style.touchAction)).toBe(initialTouchAction);

      await draw.evaluate((draw) => draw.setMode('point', { continueDrawing: false }));
      expect(await map.evaluate((map) => map.getContainer().style.touchAction)).toBe('none');
      await tap([1, 1]);
      await expect.poll(() => draw.evaluate((draw) => draw.getAll().features.length)).toBe(2);
      expect(await map.evaluate((map) => map.getContainer().style.touchAction)).toBe(initialTouchAction);

      await draw.evaluate((draw) => draw.setMode('line'));
      await tap([0, 0]);
      await tap([2, 0]);
      // Keep both taps within the double-tap window by avoiding evaluate calls between them.
      const finish = await pixel([2, 2]);
      await probe.touchscreen.tap(bounds.x + finish[0], bounds.y + finish[1]);
      await probe.touchscreen.tap(bounds.x + finish[0], bounds.y + finish[1]);
      await expect.poll(() => draw.evaluate((draw) => draw.getAll().features.length)).toBe(3);
      expect(await draw.evaluate((draw) => {
        const feature = draw.getAll().features.at(-1)!;
        return feature.geometry.type === 'LineString' ? feature.geometry.coordinates.length : 0;
      })).toBe(3);

      await draw.evaluate((draw) => draw.setMode('rectangle'));
      await tap([-3, -2]);
      await tap([-1, -1]);
      await expect.poll(() => draw.evaluate((draw) => draw.getAll().features.length)).toBe(4);

      await draw.evaluate((draw) => draw.setMode('circle', { steps: 6 }));
      await tap([1, -2]);
      await tap([1, -1]);
      await expect.poll(() => draw.evaluate((draw) => draw.getAll().features.length)).toBe(5);
      expect(await draw.evaluate((draw) => {
        const feature = draw.getAll().features.at(-1)!;
        return feature.geometry.type === 'Polygon' ? feature.geometry.coordinates[0].length : 0;
      })).toBe(7);

      await draw.evaluate((draw) => draw.setMode('point', { continueDrawing: false }));
      await map.evaluate(async (map) => map.updateComponent('touch-editor', { touchEnabled: false }));
      expect(await map.evaluate((map) => map.getContainer().style.touchAction)).toBe(initialTouchAction);
      await tap([3, 3]);
      await probe.waitForTimeout(200);
      expect(await draw.evaluate((draw) => draw.getAll().features.length)).toBe(5);

      await map.evaluate(async (map) => map.updateComponent('touch-editor', { touchEnabled: true }));
      await draw.evaluate((draw) => draw.setMode('point', { continueDrawing: false }));
      await tap([-3, 3]);
      await expect.poll(() => draw.evaluate((draw) => draw.getAll().features.length)).toBe(6);
      await map.evaluate((map) => map.removeComponent('touch-editor'));
      expect(await map.evaluate((map) => map.getContainer().style.touchAction)).toBe(initialTouchAction);
      await map.evaluate((map) => map.destroy());
    } finally {
      await probe.close();
    }
  }, 45_000);

  test('keeps failed operations atomic and supports zero IDs and one Draw per map', async () => {
    const probe = await runtime.browser.newPage({ viewport: { width: 800, height: 600 } });
    try {
      const map = await runtime.openMap(probe, { type: 'none', center: [0, 0], zoom: 4 });
      const draw = await map.evaluateHandle(async (map) => map.addComponent({
        id: 'atomic-editor', type: 'draw', controls: false,
        data: {
          type: 'FeatureCollection',
          features: [{ type: 'Feature', id: 0, geometry: { type: 'Point', coordinates: [0, 0] } }],
        },
      }));
      await draw.evaluate((draw) => draw.selectFeature(0));
      expect(await draw.evaluate((draw) => draw.getSelected()?.id)).toBe(0);
      expect(await draw.evaluate((draw) => draw.getSelectedIds())).toEqual([0]);
      await expect.poll(() => map.evaluate((map) => map.getLayer('atomic-editor-handles')?.data?.length)).toBeGreaterThan(0);

      await draw.evaluate((draw) => draw.add({ id: 'p1', geometry: { type: 'Point', coordinates: [1, 1] } }));
      const duplicate = await draw.evaluate((draw) => {
        try {
          draw.add({ id: 'p1', geometry: { type: 'Point', coordinates: [2, 2] } });
          return '';
        } catch (error) {
          return (error as Error).message;
        }
      });
      expect(duplicate).toContain('Duplicate feature ID: p1');
      await draw.evaluate((draw) => draw.undo());
      expect(await draw.evaluate((draw) => draw.getAll().features.map((feature) => feature.id))).toEqual([0]);
      await draw.evaluate((draw) => draw.redo());
      expect(await draw.evaluate((draw) => draw.getAll().features.map((feature) => feature.id))).toEqual([0, 'p1']);

      const propertyResult = await draw.evaluate((draw) => {
        try {
          draw.setFeatureProperty('p1', 'invalid', () => true);
        } catch {
          // The failed value must not enter the store.
        }
        return {
          invalid: draw.get('p1')?.properties?.invalid,
          count: draw.getAll().features.length,
        };
      });
      expect(propertyResult).toEqual({ count: 2 });
      await expect(map.evaluate(async (map) => map.addComponent({ id: 'second-draw', type: 'draw' })))
        .rejects.toThrow('Only one Draw per map');
      await map.evaluate((map) => map.destroy());
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('rolls back cancelled and rejected drags without empty history entries', async () => {
    const probe = await runtime.browser.newPage({ viewport: { width: 800, height: 600 } });
    try {
      const map = await runtime.openMap(probe, { type: 'none', center: [0, 0], zoom: 4 });
      const bounds = (await probe.locator('#map').boundingBox())!;
      const startDrag = async (position: [number, number], offset: [number, number]) => {
        const start = await map.evaluate((map, coordinates) => map.project(coordinates)!, position);
        await probe.mouse.move(bounds.x + start[0], bounds.y + start[1]);
        await probe.mouse.down();
        await probe.mouse.move(bounds.x + start[0] + offset[0], bounds.y + start[1] + offset[1], { steps: 5 });
      };
      const draw = await map.evaluateHandle(async (map) => {
        const draw = await map.addComponent({
          id: 'rollback-editor', type: 'draw', controls: false,
          data: {
            type: 'FeatureCollection',
            features: [{
              type: 'Feature', id: 'line', geometry: { type: 'LineString', coordinates: [[-2, 0], [2, 0]] },
            }],
          },
          modeOptions: { line: { validate: (_feature, { phase }) => phase !== 'commit' } },
        });
        draw.selectFeature('line');
        return draw;
      });
      await startDrag([1, 0], [30, 20]);
      await probe.mouse.up();
      expect(await draw.evaluate((draw) => draw.get('line')?.geometry.coordinates)).toEqual([[-2, 0], [2, 0]]);
      expect(await draw.evaluate((draw) => draw.canUndo())).toBe(false);
      await map.evaluate((map) => map.removeComponent('rollback-editor'));

      const undoDraw = await map.evaluateHandle(async (map) => {
        const draw = await map.addComponent({ id: 'undo-drag-editor', type: 'draw', controls: false });
        draw.add({ id: 'line', geometry: { type: 'LineString', coordinates: [[-2, 0], [2, 0]] } });
        draw.selectFeature('line');
        return draw;
      });
      await startDrag([1, 0], [40, 20]);
      expect(await undoDraw.evaluate((draw) => draw.undo())).toBe(true);
      expect(await undoDraw.evaluate((draw) => draw.getAll().features.length)).toBe(0);
      expect(await undoDraw.evaluate((draw) => draw.redo())).toBe(true);
      expect(await undoDraw.evaluate((draw) => draw.get('line')?.geometry.coordinates)).toEqual([[-2, 0], [2, 0]]);
      await probe.mouse.up();

      await startDrag([1, 0], [40, 20]);
      await probe.locator('#map').evaluate((container) => {
        container.dispatchEvent(new PointerEvent('pointercancel', { pointerId: 1, pointerType: 'mouse', bubbles: true }));
      });
      await probe.mouse.up();
      expect(await undoDraw.evaluate((draw) => draw.get('line')?.geometry.coordinates)).toEqual([[-2, 0], [2, 0]]);
      expect(await undoDraw.evaluate((draw) => draw.undo())).toBe(true);
      expect(await undoDraw.evaluate((draw) => draw.getAll().features.length)).toBe(0);
      await map.evaluate((map) => map.destroy());
    } finally {
      await probe.close();
    }
  }, 45_000);

  test('avoids self snapping, clears guides and ignores polygon holes during hit testing', async () => {
    const probe = await runtime.browser.newPage({ viewport: { width: 800, height: 600 } });
    try {
      const map = await runtime.openMap(probe, { type: 'none', center: [5, 5], zoom: 4 });
      const bounds = (await probe.locator('#map').boundingBox())!;
      const click = async (position: [number, number]) => {
        const pixel = await map.evaluate((map, coordinates) => map.project(coordinates)!, position);
        await probe.mouse.click(bounds.x + pixel[0], bounds.y + pixel[1]);
      };
      const draw = await map.evaluateHandle(async (map) => {
        const draw = await map.addComponent({
          id: 'snap-cleanup-editor', type: 'draw', controls: false,
          data: {
            type: 'FeatureCollection',
            features: [{
              type: 'Feature', id: 'line', geometry: { type: 'LineString', coordinates: [[3, 6], [7, 6]] },
            }],
          },
          snapping: { toCoordinate: true, toLine: true, lineTolerance: 20, showGuides: true },
        });
        draw.selectFeature('line');
        draw.on('unsnap', () => {
          const container = map.getContainer();
          container.dataset.unsnapCount = String(Number(container.dataset.unsnapCount ?? 0) + 1);
        });
        return draw;
      });
      const start = await map.evaluate((map) => map.project([4, 6])!);
      await probe.mouse.move(bounds.x + start[0], bounds.y + start[1]);
      await probe.mouse.down();
      await probe.mouse.move(bounds.x + start[0], bounds.y + start[1] + 30, { steps: 5 });
      await probe.mouse.up();
      const movedY = await draw.evaluate((draw) => {
        const feature = draw.get('line')!;
        return feature.geometry.type === 'LineString' ? feature.geometry.coordinates[0][1] : 6;
      });
      expect(movedY).not.toBe(6);
      await map.evaluate(async (map) => {
        await map.updateComponent('snap-cleanup-editor', {
          snapping: { toCustom: () => [5, 5], showGuides: true },
        });
      });
      const next = await map.evaluate((map, y) => map.project([4, y])!, movedY);
      await probe.mouse.move(bounds.x + next[0], bounds.y + next[1]);
      await probe.mouse.down();
      await probe.mouse.move(bounds.x + next[0], bounds.y + next[1] + 20, { steps: 5 });
      await probe.mouse.up();
      await expect.poll(() => map.evaluate((map) =>
        map.getLayer('snap-cleanup-editor-handles')?.data?.featureIds?.includes('draw-snap-guide') ?? false,
      )).toBe(false);
      expect(await probe.locator('#map').getAttribute('data-unsnap-count')).toBe('1');
      await map.evaluate((map) => map.removeComponent('snap-cleanup-editor'));

      await map.evaluate(async (map) => map.addComponent({
        id: 'hole-editor', type: 'draw', controls: false,
        data: {
          type: 'FeatureCollection',
          features: [{
            type: 'Feature', id: 'polygon',
            geometry: {
              type: 'Polygon',
              coordinates: [
                [[0, 0], [10, 0], [10, 10], [0, 10], [0, 0]],
                [[4, 4], [6, 4], [6, 6], [4, 6], [4, 4]],
              ],
            },
          }],
        },
      }));
      await click([5, 5]);
      expect(await map.evaluate(async (map) => {
        const draw = await map.getComponent('hole-editor');
        return draw?.type === 'draw' ? draw.getSelectedIds() : [];
      })).toEqual([]);
      await click([2, 2]);
      expect(await map.evaluate(async (map) => {
        const draw = await map.getComponent('hole-editor');
        return draw?.type === 'draw' ? draw.getSelectedIds() : [];
      })).toEqual(['polygon']);
      await map.evaluate((map) => map.destroy());
    } finally {
      await probe.close();
    }
  }, 45_000);
});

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
