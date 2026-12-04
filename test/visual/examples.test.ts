import { type AddressInfo } from 'node:net';
import { fileURLToPath } from 'node:url';
import { chromium, type Browser, type Page } from 'playwright';
import { PNG } from 'pngjs';
import { createServer, type ViteDevServer } from 'vite';
import { afterAll, beforeAll, describe, expect, test } from 'vitest';
import { visualCaseNames } from './fixture/cases';
import { setupScreenshotMatcher } from './utils';

setupScreenshotMatcher();

describe.sequential('visual regression', () => {
  let browser: Browser;
  let page: Page;
  let server: ViteDevServer;
  let baseUrl: string;

  beforeAll(async () => {
    const root = fileURLToPath(new URL('./fixture/', import.meta.url));
    server = await createServer({
      configFile: false,
      logLevel: 'error',
      optimizeDeps: { exclude: ['maplibre-gl'] },
      resolve: {
        alias: {
          '@antv/l7': fileURLToPath(new URL('../../src/index.ts', import.meta.url)),
        },
      },
      root,
      server: { host: '127.0.0.1', port: 0 },
    });
    await server.listen();
    const address = server.httpServer!.address() as AddressInfo;
    baseUrl = `http://127.0.0.1:${address.port}`;

    browser = await chromium.launch({
      args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
    });
    page = await browser.newPage({
      deviceScaleFactor: 1,
      viewport: { width: 800, height: 600 },
    });
  }, 30_000);

  afterAll(async () => {
    await page?.close();
    await browser?.close();
    await server?.close();
  });

  test.each(visualCaseNames)('renders the %s case', async (name) => {
    await page.goto(`${baseUrl}/?case=${name}`);
    const example = page.locator(
      'main [data-basemap-ready="true"][data-visual-ready="true"]',
    );
    await example.waitFor();
    const actual = await example.screenshot({ animations: 'disabled' });
    expect(actual).toMatchScreenshot(`${name}.png`, {
      maxDiffPixelRatio: 0.001,
    });
  }, 30_000);

  test.each(['simple', 'globe', 'none', 'default'] as const)('renders and resizes a %s map at DPR 2', async (type) => {
    const probe = await browser.newPage({ deviceScaleFactor: 2 });
    try {
      const url = `${baseUrl}/camera-test`;
      await probe.route(url, (route) => route.fulfill({
        contentType: 'text/html',
        body: '<div id="map" style="width: 400px; height: 300px"></div>',
      }));
      await probe.goto(url);
      const modulePath = fileURLToPath(new URL('../../src/index.ts', import.meta.url));
      const l7 = await probe.evaluateHandle<typeof import('../../src')>(
        `import(${JSON.stringify(`/@fs${encodeURI(modulePath)}`)})`,
      );
      const result = await probe.evaluate(async ({ type, l7 }) => {
        const { Map } = l7;
        const container = document.querySelector<HTMLDivElement>('#map')!;
        const center: [number, number] = type === 'simple' ? [500, 300] : [20, 10];
        const position: [number, number] = [center[0] + 20, center[1] + 10];
        const behind: [number, number] = [center[0] + 180, -center[1]];
        const map = new Map({ container, map: type === 'default' ? undefined : { type, center } });
        await map.ready;
        if (type === 'default') map.setCenter(center);
        const point = (coordinates: [number, number]) => ({
          type: 'FeatureCollection' as const,
          features: [{ geometry: { type: 'Point' as const, coordinates } }],
        });
        await map.addLayer({ id: 'front', type: 'point', data: point(center), getFillColor: '#ff0000', getRadius: 10, pickable: true });
        if (type === 'globe') {
          await map.addLayer({ id: 'back', type: 'point', data: point(behind), getFillColor: '#00ff00', getRadius: 10, pickable: true });
        }
        const frames = () => new Promise<void>((resolveFrame) => requestAnimationFrame(() => requestAnimationFrame(() => resolveFrame())));
        map.setCamera({ bearing: 27, pitch: 20, zoom: 0.5 });
        const roundTrip = map.unproject(map.project(position)!);
        const hidden = type === 'globe' ? map.project(behind) : null;
        map.fitBounds([
          [center[0] - 20, center[1] - 10], [center[0] + 20, center[1] + 10],
        ], { padding: 10 });
        const fitted = map.project(position)!;
        map.setCamera({ longitude: center[0], latitude: center[1], zoom: 0 });
        container.style.width = '500px';
        container.style.height = '360px';
        await frames();
        const canvas = container.querySelector('canvas')!;
        const afterResize = map.project(center)!;
        const pick = map.pick([afterResize[0] * 2, afterResize[1] * 2])?.layer.id;
        const offGlobe = type === 'globe' ? map.unproject([0, 0]) : null;
        if (type === 'none' || type === 'default') {
          container.addEventListener('pointerup', () => {
            container.dataset.panLongitude = String(map.getCenter()[0]);
          }, { once: true });
          container.addEventListener('wheel', () => {
            container.dataset.navigationZoom = String(map.getZoom());
          }, { once: true });
        }
        return {
          coordinates: position, roundTrip, hidden, fitted, afterResize, pick, offGlobe,
          size: [canvas.width, canvas.height],
        };
      }, { type, l7 });

      expect(result.roundTrip![0]).toBeCloseTo(result.coordinates[0]);
      expect(result.roundTrip![1]).toBeCloseTo(result.coordinates[1]);
      expect(result.hidden).toBeNull();
      expect(result.offGlobe).toBeNull();
      expect(result.fitted[0]).toBeLessThanOrEqual(390.5);
      expect(result.fitted[1]).toBeGreaterThanOrEqual(9.5);
      expect(result.size).toEqual([1000, 720]);
      expect(result.afterResize[0]).toBeCloseTo(250);
      expect(result.afterResize[1]).toBeCloseTo(180);
      expect(result.pick).toBe('front');

      const screenshot = PNG.sync.read(await probe.locator('canvas').screenshot({ scale: 'css' }));
      const center = (180 * screenshot.width + 250) * 4;
      expect(Array.from(screenshot.data.subarray(center, center + 3))).toEqual([255, 0, 0]);
      if (type === 'globe') {
        const surface = center + 50 * 4;
        expect(screenshot.data[surface + 2]).toBeGreaterThan(screenshot.data[surface]);
      }
      if (type === 'none' || type === 'default') {
        await probe.mouse.move(160, 120);
        await probe.mouse.down();
        await probe.mouse.move(220, 120, { steps: 3 });
        await probe.mouse.up();
        const container = probe.locator('#map');
        expect(Number(await container.getAttribute('data-pan-longitude') ?? 'NaN')).toBeLessThan(20);

        await probe.mouse.wheel(0, -120);
        await probe.waitForFunction(() => document.querySelector<HTMLElement>('#map')?.dataset.navigationZoom);
        expect(Number(await container.getAttribute('data-navigation-zoom'))).toBeGreaterThan(0);
      }
    } finally {
      await probe.close();
    }
  }, 30_000);
});
