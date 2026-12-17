import { fileURLToPath } from 'node:url';
import { describe, expect, test } from 'vitest';
import { setupBrowserTests } from '../../visual/utils';

describe.sequential('Popup', () => {
  const runtime = setupBrowserTests();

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
        const map = new Map({ container: 'map', map: { type: 'cartesian', center: [0, 0], zoom: 0 } });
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
});
