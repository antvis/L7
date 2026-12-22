import type { JSHandle, Page } from 'playwright';
import { afterAll, beforeAll } from 'vitest';
import type { StandaloneBasemap } from '../../../src';
import { startBrowser } from './browser';

export function setupBrowserTests() {
  const moduleUrl = `/@fs${new URL('../../../src/index.ts', import.meta.url).pathname}`;
  let runtime: Awaited<ReturnType<typeof startBrowser>>;
  let page: Page;

  beforeAll(async () => {
    runtime = await startBrowser();
    page = await runtime.browser.newPage({
      deviceScaleFactor: 1,
      viewport: { width: 800, height: 600 },
    });
  }, 30_000);

  afterAll(async () => {
    await runtime?.close();
  });

  async function openRuntimeMap(
    probe: Page,
    options?: StandaloneBasemap,
    tooltipField?: string,
  ): Promise<JSHandle<import('../../../src').Map>> {
    const url = `${runtime.baseUrl}/runtime-test`;
    await probe.route(url, (route) => route.fulfill({
      contentType: 'text/html',
      body: '<div id="map" style="width:400px;height:300px"></div>',
    }), { times: 1 });
    await probe.goto(url);
    const l7 = await probe.evaluateHandle<typeof import('../../../src')>(
      `import(${JSON.stringify(moduleUrl)})`,
    );
    return probe.evaluateHandle(async ({ l7: { Map }, options, tooltipField }) => {
      const map = new Map({
        container: 'map', map: options,
        tooltip: tooltipField ? ({ properties }) => String(properties?.[tooltipField] ?? '') : undefined,
      });
      await map.ready;
      return map;
    }, { l7, options, tooltipField });
  }

  return {
    moduleUrl,
    get browser() { return runtime.browser; },
    get baseUrl() { return runtime.baseUrl; },
    get page() { return page; },
    openMap: openRuntimeMap,
  };
}
