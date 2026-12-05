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

  test.each(['auto', 'unsupported', 'paint failure'])('keeps map components interactive with %s rendering', async (mode) => {
    const probe = await browser.newPage({ deviceScaleFactor: 2 });
    try {
      await probe.addInitScript((mode) => {
        if (mode === 'auto') return;
        Object.defineProperty(CanvasRenderingContext2D.prototype, 'drawElementImage', {
          configurable: true,
          value: mode === 'unsupported' ? undefined : () => { throw new Error('paint failed'); },
        });
      }, mode);
      const url = `${baseUrl}/component-test`;
      await probe.route(url, (route) => route.fulfill({
        contentType: 'text/html',
        body: '<body style="margin:0"><div id="map" style="width:420px;height:300px"></div></body>',
      }));
      await probe.goto(url);
      const modulePath = fileURLToPath(new URL('../../src/index.ts', import.meta.url));
      const l7 = await probe.evaluateHandle<typeof import('../../src')>(
        `import(${JSON.stringify(`/@fs${encodeURI(modulePath)}`)})`,
      );
      const map = await probe.evaluateHandle(async ({ Map, Marker, Popup, ZoomControl, FullscreenControl, ScaleControl }) => {
        const container = document.querySelector<HTMLElement>('#map')!;
        const map = new Map({ container, map: { type: 'simple', zoom: 0 } });
        const popup = new Popup();
        const element = document.createElement('button');
        element.textContent = 'Open marker';
        element.style.cssText = 'width:90px;height:30px;background:#2b5ba7;color:white;border:0';
        element.addEventListener('click', () => popup.setCoordinates([-60, 0]).setContent('<Marker>').addTo(map));
        map.addMarker(new Marker({ coordinates: [-60, 0], element, anchor: 'center' }));
        map.addControl(new ZoomControl());
        map.addControl(new FullscreenControl());
        map.addControl(new ScaleControl(), 'bottom-left');
        map.addControl({
          onAdd: () => document.createElement('div'),
          onRemove: () => { container.dataset.disposed = 'true'; },
        });
        container.addEventListener('click', () => {
          container.dataset.clicks = String(Number(container.dataset.clicks ?? 0) + 1);
        });
        await map.addLayer({
          id: 'point', type: 'point', getRadius: 12,
          data: { type: 'FeatureCollection', features: [{ geometry: { type: 'Point', coordinates: [60, 0] } }] },
          onClick: ({ coordinates }) => {
            if (coordinates) popup.setCoordinates(coordinates).setContent('Picked point').addTo(map);
          },
        });
        return map;
      }, l7);

      const container = probe.locator('#map');
      const marker = probe.getByRole('button', { name: 'Open marker' });
      const popup = probe.getByRole('dialog');
      const native = mode === 'auto' && await probe.evaluate(() =>
        'drawElementImage' in CanvasRenderingContext2D.prototype && 'requestPaint' in HTMLCanvasElement.prototype,
      );
      if (native) {
        await probe.waitForFunction(() => {
          const canvas = document.querySelector<HTMLCanvasElement>('.l7-ui-marker canvas');
          if (canvas?.width !== 212) return false;
          const pixel = canvas.getContext('2d')!.getImageData(24, 24, 1, 1).data;
          return pixel[0] === 43 && pixel[1] === 91 && pixel[2] === 167 && pixel[3] === 255;
        });
      } else {
        await probe.locator('.l7-ui-marker canvas').waitFor({ state: 'detached' });
      }
      await marker.click();
      expect(await popup.textContent()).toContain('<Marker>');
      await probe.getByRole('button', { name: '关闭弹窗' }).press('Escape');
      await popup.waitFor({ state: 'detached' });
      expect(await container.getAttribute('data-clicks')).toBeNull();

      await probe.mouse.click(270, 150);
      expect(await popup.textContent()).toContain('Picked point');
      expect(await container.getAttribute('data-clicks')).toBe('1');
      await probe.getByRole('button', { name: '关闭弹窗' }).click();
      const scale = probe.locator('.l7-scale');
      expect(await scale.textContent()).toBe('100 单位');
      const markerBeforeZoom = (await marker.boundingBox())!;
      await probe.getByRole('button', { name: '放大地图' }).click();
      expect(await scale.textContent()).toBe('50 单位');
      expect(await map.evaluate((map) => map.getZoom())).toBe(1);
      expect((await marker.boundingBox())!.x).toBeCloseTo(markerBeforeZoom.x - 60);
      const fullscreen = probe.getByRole('button', { name: '全屏地图' });
      if (await fullscreen.isEnabled()) {
        await fullscreen.click();
        await probe.getByRole('button', { name: '退出全屏' }).click();
        await fullscreen.waitFor();
      }
      await map.evaluate((map) => map.destroy());
      expect(await container.locator('.l7-ui').count()).toBe(0);
      expect(await container.getAttribute('data-disposed')).toBe('true');
    } finally {
      await probe.close();
    }
  }, 30_000);

  test.each(['maplibre', 'none'] as const)('exports %s and L7 layers at DPR 2', async (type) => {
    const probe = await browser.newPage({ deviceScaleFactor: 2 });
    try {
      const url = `${baseUrl}/export-test`;
      await probe.route(url, (route) => route.fulfill({
        contentType: 'text/html',
        body: '<div id="map" style="width:320px;height:240px"></div>',
      }));
      await probe.goto(url);
      const modulePath = fileURLToPath(new URL('../../src/index.ts', import.meta.url));
      const l7 = await probe.evaluateHandle<typeof import('../../src')>(
        `import(${JSON.stringify(`/@fs${encodeURI(modulePath)}`)})`,
      );
      const basemap = await probe.evaluateHandle<typeof import('./fixture/visual-basemap')>('import("/visual-basemap.ts")');
      const images = await probe.evaluate(async ({ l7, basemap, type }) => {
        const container = document.querySelector<HTMLElement>('#map')!;
        const map = new l7.Map({
          container,
          map: type === 'maplibre' ? (element) => basemap.createVisualBasemap(element, { center: [0, 0], zoom: 3 }) : { type: 'none' },
        });
        await map.addLayer({
          id: 'point', type: 'point', getRadius: 14, getFillColor: '#ff0000',
          data: { type: 'FeatureCollection', features: [{ geometry: { type: 'Point', coordinates: [0, 0] } }] },
        });
        const capture = async (type: 'image/png' | 'image/jpeg') => {
          const blob = await map.exportImage({ type, quality: 1 });
          const bitmap = await createImageBitmap(blob);
          const canvas = document.createElement('canvas');
          canvas.width = bitmap.width;
          canvas.height = bitmap.height;
          const ctx = canvas.getContext('2d')!;
          ctx.drawImage(bitmap, 0, 0);
          bitmap.close();
          return {
            type: blob.type,
            size: [canvas.width, canvas.height],
            point: Array.from(ctx.getImageData(320, 240, 1, 1).data),
            background: Array.from(ctx.getImageData(12, 12, 1, 1).data),
          };
        };
        return { png: await capture('image/png'), jpg: await capture('image/jpeg') };
      }, { l7, basemap, type });
      expect(images.png).toEqual({
        type: 'image/png', size: [640, 480], point: [255, 0, 0, 255],
        background: type === 'maplibre' ? [219, 234, 254, 255] : [0, 0, 0, 0],
      });
      expect(images.jpg.type).toBe('image/jpeg');
      expect(images.jpg.size).toEqual([640, 480]);
      expect(images.jpg.point[0]).toBeGreaterThan(250);
      if (type === 'none') expect(images.jpg.background).toEqual([255, 255, 255, 255]);
    } finally {
      await probe.close();
    }
  }, 30_000);
});
