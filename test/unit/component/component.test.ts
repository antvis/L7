import { fileURLToPath } from 'node:url';
import { describe, expect, test } from 'vitest';
import { setupBrowserTests } from '../../visual/utils';

describe.sequential('components', () => {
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
      const modulePath = fileURLToPath(new URL('../../../src/index.ts', import.meta.url));
      const l7 = await probe.evaluateHandle<typeof import('../../../src')>(
        `import(${JSON.stringify(`/@fs${encodeURI(modulePath)}`)})`,
      );
      const map = await probe.evaluateHandle(async ({ Map }) => {
        const map = new Map({ container: 'map', map: { type: 'none', center: [3, 4], zoom: 3 } });
        const container = map.getContainer();
        container.addEventListener('click', () => { container.dataset.clicked = 'true'; });
        const icon = document.createElement('b');
        icon.textContent = 'Shanghai';
        await map.addComponent({
          id: 'tools', type: 'control',
          buttons: [
            ['zoom-in', 'zoom-out'],
            ['reset-view', {
              id: 'city', label: '定位到上海', icon,
              onClick(context) {
                container.dataset.callback = `${context.map === map}:${context.event.type}:${this.id}:${Object.keys(context).sort().join(',')}`;
                context.map.setCenter([121.47, 31.23]);
              },
            }],
          ],
        });
        return map;
      }, l7);
      const container = probe.locator('#map');
      const group = probe.getByRole('group', { name: '地图控件' });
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
      expect((await group.getByRole('button', { name: '放大地图' }).boundingBox())!.width).toBe(30);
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
      await group.getByRole('button', { name: '放大地图' }).click();
      expect(await map.evaluate((map) => map.getZoom())).toBe(4);
      await group.getByRole('button', { name: '缩小地图' }).click();
      expect(await map.evaluate((map) => map.getZoom())).toBe(3);
      await map.evaluate((map) => map.setCamera({ zoom: 5, bearing: 30, pitch: 20 }));
      await group.getByRole('button', { name: '重置视角' }).click();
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
      await group.getByRole('button', { name: '放大地图' }).click();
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

  test('shares component lifecycle and preserves identity on updates', async () => {
    const url = `${runtime.baseUrl}/component-base-test`;
    await runtime.page.route(url, (route) => route.fulfill({
      contentType: 'text/html',
      body: '<div id="map" style="width:400px;height:300px"></div>',
    }));
    await runtime.page.goto(url);
    const modulePath = fileURLToPath(new URL('../../../src/index.ts', import.meta.url));
    const l7 = await runtime.page.evaluateHandle<typeof import('../../../src')>(
      `import(${JSON.stringify(`/@fs${encodeURI(modulePath)}`)})`,
    );
    const result = await runtime.page.evaluate(async ({ Map }) => {
      const map = new Map({ container: 'map', map: { type: 'simple', center: [0, 0] } });
      const control = await map.addComponent({ id: 'control', type: 'control' });
      const popup = await map.addComponent({ id: 'popup', type: 'popup', coordinates: [0, 0], content: 'popup' });
      const scale = await map.addComponent({ id: 'scale', type: 'scale' });
      const components = [control, popup, scale];
      const base = Object.getPrototypeOf(Object.getPrototypeOf(control));
      const sharedBase = components.every((component) => Object.getPrototypeOf(Object.getPrototypeOf(component)) === base);
      for (const component of components) {
        await map.updateComponent(component.id, { id: 'other', type: 'other', visible: false } as never);
      }
      const identities = components.map(({ id, type, options }) => [id, type, options.id, options.type, options.visible]);
      const removed = components.map(({ id }) => map.removeComponent(id));
      const remainingHosts = document.querySelectorAll('.l7-control-host, .l7-popup, .l7-scale').length;
      map.destroy();
      return { sharedBase, identities, removed, remainingHosts };
    }, l7);
    expect(result.sharedBase).toBe(true);
    expect(result.identities).toEqual([
      ['control', 'control', 'control', 'control', false],
      ['popup', 'popup', 'popup', 'popup', false],
      ['scale', 'scale', 'scale', 'scale', false],
    ]);
    expect(result.removed).toEqual([true, true, true]);
    expect(result.remainingHosts).toBe(0);
  }, 30_000);

  test('renders and updates a scale component', async () => {
    const probe = await runtime.browser.newPage({ deviceScaleFactor: 2 });
    try {
      const url = `${runtime.baseUrl}/scale-test`;
      await probe.route(url, (route) => route.fulfill({
        contentType: 'text/html',
        body: '<body style="margin:0"><div id="map" style="width:400px;height:300px"></div></body>',
      }));
      await probe.goto(url);
      const modulePath = fileURLToPath(new URL('../../../src/index.ts', import.meta.url));
      const l7 = await probe.evaluateHandle<typeof import('../../../src')>(
        `import(${JSON.stringify(`/@fs${encodeURI(modulePath)}`)})`,
      );
      const map = await probe.evaluateHandle(async ({ Map }) => {
        const map = new Map({ container: 'map', map: { type: 'simple', center: [0, 0], zoom: 0 } });
        await map.addComponent({ id: 'scale', type: 'scale', offsetX: 10, offsetY: -10 });
        return map;
      }, l7);
      const scale = probe.locator('.l7-scale');
      const label = scale.locator('.l7-scale-label');
      const labelDirection = () => label.evaluate((element) => {
        const { writingMode, textOrientation, transform } = getComputedStyle(element);
        return [writingMode, textOrientation, transform];
      });
      expect(await scale.textContent()).toBe('100 m');
      expect(await labelDirection()).toEqual(['horizontal-tb', 'mixed', 'none']);
      const box = (await scale.boundingBox())!;
      expect(box.x).toBeCloseTo(10);
      expect(box.y + box.height).toBeCloseTo(290);
      expect(box.width).toBeCloseTo(100);
      await map.evaluate((map) => map.setZoom(1));
      expect(await scale.textContent()).toBe('50 m');
      await map.evaluate(async (map) => {
        await map.updateComponent('scale', { unit: 'imperial', maxWidth: 120, position: 'top-right', offsetX: -5, offsetY: 5 });
      });
      expect(await scale.textContent()).toBe('100 ft');
      const updatedBox = (await scale.boundingBox())!;
      expect(updatedBox.x + updatedBox.width).toBeCloseTo(395);
      expect(updatedBox.y).toBeCloseTo(5);
      expect(await scale.evaluate((element) => getComputedStyle(element).borderBottomWidth)).toBe('0px');
      expect(await labelDirection()).toEqual(['horizontal-tb', 'mixed', 'none']);
      await map.evaluate(async (map) => {
        await map.updateComponent('scale', { position: 'right-top' });
      });
      const rightBox = (await scale.boundingBox())!;
      expect(rightBox.x + rightBox.width).toBeCloseTo(395);
      expect(rightBox.y).toBeCloseTo(5);
      expect(rightBox.height).toBeCloseTo(updatedBox.width);
      expect(await scale.evaluate((element) => getComputedStyle(element, '::before').borderRightWidth)).toBe('1px');
      expect(await labelDirection()).toEqual(['vertical-rl', 'sideways', 'none']);
      await map.evaluate(async (map) => {
        await map.updateComponent('scale', { position: 'left-bottom', offsetX: 10, offsetY: -10 });
      });
      const leftBox = (await scale.boundingBox())!;
      expect(leftBox.x).toBeCloseTo(10);
      expect(leftBox.y + leftBox.height).toBeCloseTo(290);
      expect(leftBox.height).toBeCloseTo(rightBox.height);
      expect(await scale.textContent()).toBe('100 ft');
      expect(await scale.evaluate((element) => getComputedStyle(element, '::before').borderLeftWidth)).toBe('1px');
      expect(await labelDirection()).toEqual(['vertical-rl', 'sideways', 'matrix(-1, 0, 0, -1, 0, 0)']);
      await map.evaluate(async (map) => { await map.updateComponent('scale', { visible: false }); });
      expect(await scale.isVisible()).toBe(false);
      await map.evaluate(async (map) => { await map.updateComponent('scale', { visible: true }); });
      expect(await scale.isVisible()).toBe(true);
      await map.evaluate(async (map) => { await map.updateComponent('scale', { position: 'bottom-left' }); });
      expect((await scale.boundingBox())!.width).toBeCloseTo(updatedBox.width);
      expect(await scale.evaluate((element) => getComputedStyle(element).borderTopWidth)).toBe('0px');
      expect(await labelDirection()).toEqual(['horizontal-tb', 'mixed', 'none']);
      expect(await map.evaluate((map) => map.removeComponent('scale'))).toBe(true);
      expect(await scale.count()).toBe(0);
      await map.evaluate((map) => map.destroy());
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('positions and updates popup components', async () => {
    const probe = await runtime.browser.newPage({ deviceScaleFactor: 2, viewport: { width: 800, height: 600 } });
    try {
      const url = `${runtime.baseUrl}/popup-test`;
      await probe.route(url, (route) => route.fulfill({
        contentType: 'text/html',
        body: '<body style="margin:0"><div id="map" style="width:400px;height:300px"></div></body>',
      }));
      await probe.goto(url);
      const modulePath = fileURLToPath(new URL('../../../src/index.ts', import.meta.url));
      const l7 = await probe.evaluateHandle<typeof import('../../../src')>(
        `import(${JSON.stringify(`/@fs${encodeURI(modulePath)}`)})`,
      );
      const map = await probe.evaluateHandle(async ({ Map }) => {
        const map = new Map({ container: 'map', map: { type: 'simple', center: [0, 0], zoom: 0 } });
        const container = map.getContainer();
        container.addEventListener('click', () => { container.dataset.clicked = 'true'; });
        await map.addComponent({ id: 'tools', type: 'control' });
        await map.addComponent({
          id: 'popup', type: 'popup', coordinates: [0, 0], content: '<b>text</b>', offsetY: -10,
        });
        const button = document.createElement('button');
        button.textContent = 'custom';
        button.addEventListener('click', () => { container.dataset.custom = 'true'; });
        await map.addComponent({ id: 'other', type: 'popup', coordinates: [-100, 0], content: button, closeButton: false });
        return map;
      }, l7);
      const container = probe.locator('#map');
      const popups = container.locator('.l7-popup');
      const popup = popups.nth(0);
      const content = popup.locator('.l7-popup-content');
      expect(await content.textContent()).toBe('<b>text</b>');
      expect(await content.locator('b').count()).toBe(0);
      expect(await popup.evaluate((element) => [element.style.left, element.style.top])).toEqual(['200px', '140px']);
      expect(await popups.nth(1).getByRole('button', { name: '关闭弹窗' }).count()).toBe(0);
      await popups.nth(1).getByRole('button', { name: 'custom' }).click();
      expect(await container.getAttribute('data-custom')).toBe('true');
      expect(await container.getAttribute('data-clicked')).toBeNull();

      await map.evaluate((map) => map.setCenter([10, 0]));
      expect(await popup.evaluate((element) => [element.style.left, element.style.top])).toEqual(['190px', '140px']);
      await map.evaluate(async (map) => {
        await map.updateComponent('popup', { coordinates: [20, 10], content: 'updated', offsetX: 5, offsetY: 0 });
      });
      expect(await content.textContent()).toBe('updated');
      expect(await popup.evaluate((element) => [element.style.left, element.style.top])).toEqual(['215px', '140px']);
      await popup.getByRole('button', { name: '关闭弹窗' }).click();
      expect(await popup.isHidden()).toBe(true);
      expect(await map.evaluate((map) => map.getComponent('popup')?.options.visible)).toBe(false);
      await map.evaluate(async (map) => { await map.updateComponent('popup', { visible: true, closeButton: false }); });
      expect(await popup.isVisible()).toBe(true);
      expect(await popup.getByRole('button', { name: '关闭弹窗' }).count()).toBe(0);
      await container.evaluate((element) => { element.style.width = '500px'; });
      await probe.waitForFunction(() => document.querySelector<HTMLElement>('.l7-popup')?.style.left === '265px');
      expect(await map.evaluate((map) => map.removeComponent('popup'))).toBe(true);
      expect(await map.evaluate((map) => map.getComponent('popup'))).toBeUndefined();
      expect(await popups.count()).toBe(1);
      await map.evaluate((map) => map.destroy());
      expect(await container.locator('.l7-ui').count()).toBe(0);
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('hides popups behind the globe and restores them on camera changes', async () => {
    const url = `${runtime.baseUrl}/globe-popup-test`;
    await runtime.page.route(url, (route) => route.fulfill({
      contentType: 'text/html',
      body: '<div id="map" style="width:400px;height:300px"></div>',
    }));
    await runtime.page.goto(url);
    const modulePath = fileURLToPath(new URL('../../../src/index.ts', import.meta.url));
    const l7 = await runtime.page.evaluateHandle<typeof import('../../../src')>(
      `import(${JSON.stringify(`/@fs${encodeURI(modulePath)}`)})`,
    );
    const map = await runtime.page.evaluateHandle(async ({ Map }) => {
      const map = new Map({ container: 'map', map: { type: 'globe', center: [0, 0] } });
      await map.addComponent({ id: 'popup', type: 'popup', coordinates: [180, 0], content: 'back' });
      return map;
    }, l7);
    const popup = runtime.page.locator('.l7-popup');
    expect(await popup.isHidden()).toBe(true);
    await map.evaluate((map) => map.setCenter([180, 0]));
    expect(await popup.isVisible()).toBe(true);
    await map.evaluate(async (map) => { await map.updateComponent('popup', { visible: false }); });
    await map.evaluate((map) => { map.setCenter([0, 0]); map.setCenter([180, 0]); });
    expect(await popup.isHidden()).toBe(true);
    await map.evaluate((map) => map.destroy());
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
      const modulePath = fileURLToPath(new URL('../../../src/index.ts', import.meta.url));
      const l7 = await probe.evaluateHandle<typeof import('../../../src')>(
        `import(${JSON.stringify(`/@fs${encodeURI(modulePath)}`)})`,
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
      const group = probe.getByRole('group', { name: '地图控件' });
      for (const name of ['放大地图', '缩小地图', '重置视角']) {
        expect(await group.getByRole('button', { name }).isDisabled()).toBe(true);
      }
      expect(await group.getByRole('button', { name: 'custom', exact: true }).locator('.l7-control-reset-icon').count()).toBe(0);
      await group.getByRole('button', { name: 'custom', exact: true }).click();
      expect(await probe.locator('#map').getAttribute('data-custom')).toBe('clicked');
      await group.getByRole('button', { name: 'custom fullscreen' }).click();
      expect(await probe.locator('#map').getAttribute('data-custom-fullscreen')).toBe('clicked');
      await map.evaluate((map) => map.destroy());
    } finally {
      await probe.close();
    }
  }, 30_000);
});
