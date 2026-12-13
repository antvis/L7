import { fileURLToPath } from 'node:url';
import { describe, expect, test } from 'vitest';
import { setupBrowserTests } from '../../visual/utils';

describe.sequential('Scale', () => {
  const runtime = setupBrowserTests();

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
        const map = new Map({ container: 'map', map: { type: 'cartesian', metersPerUnit: 1, center: [0, 0], zoom: 0 } });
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
});
