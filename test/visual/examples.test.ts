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

  test('renders and updates HTML controls', async () => {
    const probe = await browser.newPage({ deviceScaleFactor: 2 });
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
      const url = `${baseUrl}/control-test`;
      await probe.route(url, (route) => route.fulfill({
        contentType: 'text/html',
        body: '<body style="margin:0"><div id="map" style="width:420px;height:300px"></div></body>',
      }));
      await probe.goto(url);
      const modulePath = fileURLToPath(new URL('../../src/index.ts', import.meta.url));
      const l7 = await probe.evaluateHandle<typeof import('../../src')>(
        `import(${JSON.stringify(`/@fs${encodeURI(modulePath)}`)})`,
      );
      const map = await probe.evaluateHandle(async ({ Map }) => {
        const map = new Map({ container: 'map', map: { type: 'none', center: [3, 4], zoom: 3 } });
        const container = map.getContainer();
        container.addEventListener('click', () => { container.dataset.clicked = 'true'; });
        const icon = document.createElement('b');
        icon.textContent = '⌖';
        await map.addComponent({
          id: 'tools', type: 'control',
          buttons: [
            ['fullscreen', 'zoom-in', 'zoom-out'],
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
        .toEqual(['fullscreen', 'zoom-in', 'zoom-out', 'reset-view', 'city']);
      expect(await group.locator('[data-action="reset-view"] .l7-control-reset-icon').count()).toBe(1);
      const groups = group.locator('.l7-control-group');
      expect(await groups.count()).toBe(2);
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

      await group.getByRole('button', { name: '定位到上海' }).click();
      expect(await map.evaluate((map) => map.getCenter())).toEqual([121.47, 31.23]);
      expect(await container.getAttribute('data-callback')).toBe('true:click:city:event,map');
      await group.getByRole('button', { name: '放大地图' }).click();
      expect(await map.evaluate((map) => map.getZoom())).toBe(4);
      await group.getByRole('button', { name: '缩小地图' }).click();
      expect(await map.evaluate((map) => map.getZoom())).toBe(3);
      await group.getByRole('button', { name: '重置视角' }).click();
      expect(await map.evaluate((map) => map.getCenter())).toEqual([3, 4]);
      const fullscreen = group.getByRole('button', { name: '全屏地图' });
      if (await fullscreen.isEnabled()) {
        await fullscreen.click();
        await group.getByRole('button', { name: '退出全屏' }).click();
        await fullscreen.waitFor();
        await fullscreen.evaluate(async (button) => {
          const container = document.querySelector<HTMLElement>('#map')!;
          container.requestFullscreen = () => Promise.reject(new Error('fullscreen denied'));
          button.setAttribute('aria-pressed', 'true');
          button.click();
          await new Promise((resolve) => setTimeout(resolve, 0));
        });
        expect(await fullscreen.getAttribute('aria-pressed')).toBe('false');
      }
      expect(await container.getAttribute('data-clicked')).toBeNull();

      await map.evaluate(async (map) => { await map.updateComponent('tools', { visible: false }); });
      await group.waitFor({ state: 'hidden' });
      const oldFullscreenState = await map.evaluate(async (map) => {
        const oldButton = document.querySelector<HTMLButtonElement>('[data-action="zoom-in"]')!;
        const oldFullscreen = document.querySelector<HTMLButtonElement>('[data-action="fullscreen"]')!;
        await map.updateComponent('tools', { visible: true, buttons: undefined });
        oldButton.click();
        oldFullscreen.setAttribute('aria-pressed', 'detached');
        document.dispatchEvent(new Event('fullscreenchange'));
        return oldFullscreen.getAttribute('aria-pressed');
      });
      expect(oldFullscreenState).toBe('detached');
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

  test('disables camera buttons for a read-only provider', async () => {
    const probe = await browser.newPage();
    try {
      const url = `${baseUrl}/readonly-control-test`;
      await probe.route(url, (route) => route.fulfill({
        contentType: 'text/html',
        body: '<div id="map" style="width:420px;height:300px"></div>',
      }));
      await probe.goto(url);
      const modulePath = fileURLToPath(new URL('../../src/index.ts', import.meta.url));
      const l7 = await probe.evaluateHandle<typeof import('../../src')>(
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
          buttons: ['zoom-in', 'zoom-out', 'reset-view', 'fullscreen', {
            id: 'reset-view', label: 'custom', icon: 'C',
            onClick: ({ map }) => { map.getContainer().dataset.custom = 'clicked'; },
          }],
        });
        return map;
      }, l7);
      const group = probe.getByRole('group', { name: '地图控件' });
      for (const name of ['放大地图', '缩小地图', '重置视角']) {
        expect(await group.getByRole('button', { name }).isDisabled()).toBe(true);
      }
      expect(await group.getByRole('button', { name: '全屏地图' }).isEnabled())
        .toBe(await probe.evaluate(() => document.fullscreenEnabled));
      expect(await group.getByRole('button', { name: 'custom' }).locator('.l7-control-reset-icon').count()).toBe(0);
      await group.getByRole('button', { name: 'custom' }).click();
      expect(await probe.locator('#map').getAttribute('data-custom')).toBe('clicked');
      await map.evaluate((map) => map.destroy());
    } finally {
      await probe.close();
    }
  }, 30_000);
});
