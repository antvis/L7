import { describe, expect, test } from 'vitest';
import { setupBrowserTests } from '../../visual/utils';
import type { CustomControlButton } from '../../../src';

describe.sequential('Control', () => {
  const runtime = setupBrowserTests();

  test('renders and updates HTML controls', async () => {
    const probe = await runtime.browser.newPage({ deviceScaleFactor: 2 });
    try {
      await probe.addInitScript(() => {
        Object.defineProperty(CanvasRenderingContext2D.prototype, 'drawElementImage', {
          configurable: true,
          value: () => { throw new Error('unexpected canvas painting'); },
        });
        Object.defineProperty(HTMLCanvasElement.prototype, 'requestPaint', {
          configurable: true,
          value: () => { throw new Error('unexpected canvas painting'); },
        });
      });
      const url = `${runtime.baseUrl}/control-test`;
      await probe.route(url, (route) => route.fulfill({
        contentType: 'text/html',
        body: '<body style="margin:0"><div id="map" style="width:420px;height:300px"></div></body>',
      }));
      await probe.goto(url);
      const l7 = await probe.evaluateHandle<typeof import('../../../src')>(
        `import(${JSON.stringify(runtime.moduleUrl)})`,
      );
      const map = await probe.evaluateHandle(async ({ Map }) => {
        const map = new Map({ container: 'map', map: { type: 'none', center: [3, 4], zoom: 3 } });
        const container = map.getContainer();
        container.addEventListener('click', () => { container.dataset.clicked = 'true'; });
        const icon = document.createElement('b');
        icon.textContent = 'Shanghai';
        const city = {
          id: 'city', label: '定位到上海', icon,
          onClick(context) {
            container.dataset.callback = `${context.map === map}:${context.event.type}:${this.id}:${Object.keys(context).sort().join(',')}`;
            context.map.setCenter([121.47, 31.23]);
          },
        } satisfies CustomControlButton;
        await map.addComponent({
          id: 'tools', type: 'control',
          buttons: [
            ['zoom-in', 'zoom-out'],
            ['reset-view', city],
          ],
        });
        return map;
      }, l7);
      const container = probe.locator('#map');
      const group = probe.getByRole('group', { name: 'Map controls' });
      expect(await group.evaluate((toolbar) => toolbar.parentElement?.className)).toBe('l7-control-host');
      expect(await container.locator('.l7-control-host canvas').count()).toBe(0);
      expect(await group.locator('button').evaluateAll((buttons) => buttons.map((button) => button.dataset.action)))
        .toEqual(['zoom-in', 'zoom-out', 'reset-view', 'city']);
      expect(await group.locator('[data-action="reset-view"] .l7-control-reset-icon').count()).toBe(1);
      const groups = group.locator('.l7-control-group');
      expect(await groups.count()).toBe(2);
      const cityButton = group.getByRole('button', { name: '定位到上海' });
      expect(await cityButton.evaluate((button) => getComputedStyle(button).fontSize)).toBe('13px');
      const buttonBox = (await cityButton.boundingBox())!;
      const iconBox = (await cityButton.locator('b').boundingBox())!;
      expect(iconBox.x).toBeGreaterThan(buttonBox.x);
      expect(iconBox.x + iconBox.width).toBeLessThan(buttonBox.x + buttonBox.width);
      expect((await group.getByRole('button', { name: 'Zoom in' }).boundingBox())!.width).toBe(30);
      const anchors = [
        ['top-left', 0, 0], ['top', 0.5, 0], ['top-right', 1, 0],
        ['bottom-left', 0, 1], ['bottom', 0.5, 1], ['bottom-right', 1, 1],
        ['left-top', 0, 0], ['left', 0, 0.5], ['left-bottom', 0, 1],
        ['right-top', 1, 0], ['right', 1, 0.5], ['right-bottom', 1, 1],
      ] as const;
      for (const [position, x, y] of anchors) {
        const offsetX = x === 1 ? -12 : 12;
        const offsetY = y === 1 ? -16 : 16;
        await map.evaluate(async (map, patch) => { await map.updateComponent('tools', patch); }, { position, offsetX, offsetY });
        const box = (await group.boundingBox())!;
        expect(box.x + x * box.width).toBeCloseTo(420 * x + offsetX);
        expect(box.y + y * box.height).toBeCloseTo(300 * y + offsetY);
        const first = (await groups.nth(0).boundingBox())!;
        const second = (await groups.nth(1).boundingBox())!;
        if (position.startsWith('top') || position.startsWith('bottom')) {
          expect(second.x - first.x - first.width).toBeCloseTo(6);
          expect(second.y).toBeCloseTo(first.y);
        } else {
          expect(second.y - first.y - first.height).toBeCloseTo(6);
          expect(second.x).toBeCloseTo(first.x);
        }
      }

      await cityButton.click();
      expect(await map.evaluate((map) => map.getCenter())).toEqual([121.47, 31.23]);
      expect(await container.getAttribute('data-callback')).toBe('true:click:city:event,map');
      await group.getByRole('button', { name: 'Zoom in' }).click();
      expect(await map.evaluate((map) => map.getZoom())).toBe(4);
      await group.getByRole('button', { name: 'Zoom out' }).click();
      expect(await map.evaluate((map) => map.getZoom())).toBe(3);
      await map.evaluate((map) => map.setCamera({ zoom: 5, bearing: 30, pitch: 20 }));
      await group.getByRole('button', { name: 'Reset view' }).click();
      expect(await map.evaluate((map) => map.getCenter())).toEqual([3, 4]);
      expect(await map.evaluate((map) => map.getCamera()))
        .toEqual({ longitude: 3, latitude: 4, zoom: 3, bearing: 0, pitch: 0 });
      expect(await container.getAttribute('data-clicked')).toBeNull();

      await map.evaluate(async (map) => { await map.updateComponent('tools', { visible: false }); });
      await group.waitFor({ state: 'hidden' });
      await map.evaluate(async (map) => {
        const oldButton = document.querySelector<HTMLButtonElement>('[data-action="zoom-in"]')!;
        await map.updateComponent('tools', { visible: true, buttons: undefined });
        oldButton.click();
      });
      expect(await map.evaluate((map) => map.getZoom())).toBe(3);
      expect(await groups.count()).toBe(1);
      expect(await group.getByRole('button').count()).toBe(2);
      await group.getByRole('button', { name: 'Zoom in' }).click();
      expect(await map.evaluate((map) => map.getZoom())).toBe(4);
      expect(await map.evaluate((map) => map.getComponent('tools')?.options.visible)).toBe(true);
      expect(await map.evaluate((map) => map.removeComponent('tools'))).toBe(true);
      expect(await map.evaluate((map) => map.getComponent('tools'))).toBeUndefined();
      await map.evaluate((map) => map.destroy());
      expect(await container.locator('.l7-ui').count()).toBe(0);
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('disables camera buttons for a read-only provider', async () => {
    const probe = await runtime.browser.newPage();
    try {
      const url = `${runtime.baseUrl}/readonly-control-test`;
      await probe.route(url, (route) => route.fulfill({
        contentType: 'text/html',
        body: '<div id="map" style="width:420px;height:300px"></div>',
      }));
      await probe.goto(url);
      const l7 = await probe.evaluateHandle<typeof import('../../../src')>(
        `import(${JSON.stringify(runtime.moduleUrl)})`,
      );
      const map = await probe.evaluateHandle(async ({ Map }) => {
        const map = new Map({
          container: 'map',
          map: {
            getCameraState: () => ({ longitude: 0, latitude: 0, zoom: 3, bearing: 0, pitch: 0 }),
            onCameraChange: () => {},
            offCameraChange: () => {},
          },
        });
        await map.addComponent({
          id: 'tools', type: 'control',
          buttons: ['zoom-in', 'zoom-out', 'reset-view', {
            id: 'reset-view', label: 'custom', icon: 'C',
            onClick: ({ map }) => { map.getContainer().dataset.custom = 'clicked'; },
          }, {
            id: 'fullscreen', label: 'custom fullscreen', icon: 'F',
            onClick: ({ map }) => { map.getContainer().dataset.customFullscreen = 'clicked'; },
          }],
        });
        return map;
      }, l7);
      const group = probe.getByRole('group', { name: 'Map controls' });
      for (const name of ['Zoom in', 'Zoom out', 'Reset view']) {
        expect(await group.getByRole('button', { name }).isDisabled()).toBe(true);
      }
      expect(await group.getByRole('button', { name: 'custom', exact: true }).locator('.l7-control-reset-icon').count()).toBe(0);
      await group.getByRole('button', { name: 'custom', exact: true }).click();
      expect(await probe.locator('#map').getAttribute('data-custom')).toBe('clicked');
      await group.getByRole('button', { name: 'custom fullscreen' }).click();
      expect(await probe.locator('#map').getAttribute('data-custom-fullscreen')).toBe('clicked');
      const zoomIn = group.getByRole('button', { name: 'Zoom in' });
      for (const writable of [true, false]) {
        await map.evaluate((map, writable) => {
          map.canSetCamera = () => writable;
          map.getContainer().style.width = writable ? '430px' : '420px';
        }, writable);
        await expect.poll(() => zoomIn.isDisabled()).toBe(!writable);
        expect(await group.getByRole('button', { name: 'custom', exact: true }).isEnabled()).toBe(true);
      }
      await map.evaluate((map) => map.destroy());
    } finally {
      await probe.close();
    }
  }, 30_000);
});
