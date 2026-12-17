import { fileURLToPath } from 'node:url';
import { describe, expect, test } from 'vitest';
import { setupBrowserTests } from '../../visual/utils';

describe.sequential('BaseComponent', () => {
  const runtime = setupBrowserTests();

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
      const map = new Map({ container: 'map', map: { type: 'cartesian', center: [0, 0] } });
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
});
