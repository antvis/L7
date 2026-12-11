import { type AddressInfo } from 'node:net';
import { fileURLToPath } from 'node:url';
import { chromium, type Browser, type Page } from 'playwright';
import { PNG } from 'pngjs';
import { createServer, type ViteDevServer } from 'vite';
import { afterAll, beforeAll, describe, expect, test } from 'vitest';
import type { Geometry, LayerSpec } from '../../src';
import { visualCaseNames } from './fixture/cases';

function isMagenta(image: PNG, [x, y]: [number, number]): boolean {
  const i = (Math.round(y) * image.width + Math.round(x)) * 4;
  return image.data[i] > 245 && image.data[i + 1] < 10 && image.data[i + 2] > 245;
}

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

  async function openRuntimeMap(probe: Page, options?: import('../../src').MapOptions['map']) {
    const url = `${baseUrl}/runtime-test`;
    await probe.route(url, (route) => route.fulfill({
      contentType: 'text/html',
      body: '<div id="map" style="width:400px;height:300px"></div>',
    }), { times: 1 });
    await probe.goto(url);
    const modulePath = fileURLToPath(new URL('../../src/index.ts', import.meta.url));
    const l7 = await probe.evaluateHandle<typeof import('../../src')>(
      `import(${JSON.stringify(`/@fs${encodeURI(modulePath)}`)})`,
    );
    return probe.evaluateHandle(async ({ l7: { Map }, options }) => {
      const map = new Map({ container: 'map', map: options });
      await map.ready;
      return map;
    }, { l7, options });
  }

  test.each([
    { name: 'opaque', backgroundColor: '#20242b', screen: [32, 36, 43, 255], exported: [32, 36, 43, 255] },
    { name: 'translucent', backgroundColor: '#20406080', screen: [143, 159, 175, 255], exported: [32, 64, 96, 128] },
    { name: 'unset', backgroundColor: undefined, screen: [255, 255, 255, 255], exported: [0, 0, 0, 0] },
  ] as const)('renders and exports the $name none view background', async ({ backgroundColor, screen, exported }) => {
    const map = await openRuntimeMap(page, { type: 'none', backgroundColor });
    try {
      const bytes = await map.evaluate(async (map) => {
        map.getContainer().style.backgroundColor = '#fff';
        await map.addLayer({
          id: 'point', type: 'point', getRadius: 10, getFillColor: '#ff0000',
          data: { type: 'FeatureCollection', features: [{ geometry: { type: 'Point', coordinates: [0, 0] } }] },
        });
        const image = await map.exportImage();
        return Array.from(new Uint8Array(await image.arrayBuffer()));
      });
      const pixelAt = (image: PNG, x: number, y: number) => {
        const offset = (y * image.width + x) * 4;
        return [...image.data.subarray(offset, offset + 4)];
      };
      const screenshot = PNG.sync.read(await page.locator('#map').screenshot());
      const png = PNG.sync.read(Buffer.from(bytes));
      expect(pixelAt(screenshot, 4, 4)).toEqual(screen);
      expect(pixelAt(png, 4, 4)).toEqual(exported);
      expect(pixelAt(png, 200, 150)).toEqual([255, 0, 0, 255]);
    } finally {
      await map.evaluate((map) => map.destroy());
    }
  }, 30_000);

  test('picks actual symbol layouts and hides colliding icon and text pairs together', async () => {
    const probe = await browser.newPage({ deviceScaleFactor: 1 });
    try {
      const map = await openRuntimeMap(probe, { type: 'none' });
      const image = new PNG({ width: 60, height: 20 });
      image.data.fill(255);
      const atlas = `data:image/png;base64,${PNG.sync.write(image).toString('base64')}`;
      const result = await map.evaluate(async (map, iconAtlas) => {
        const point = (x: number, y: number, id = '') => ({
          id, geometry: { type: 'Point' as const, coordinates: map.unproject([x, y])! },
        });
        const collection = (features: ReturnType<typeof point>[]) => ({ type: 'FeatureCollection' as const, features });
        const icon = {
          type: 'icon' as const, iconAtlas, getSize: 20, pickable: true,
          iconMapping: { pin: { x: 0, y: 0, width: 60, height: 20, anchorX: 0, anchorY: 10 } },
        };
        await map.addLayer({ ...icon, id: 'wide-icon', data: collection([point(80, 60)]) });
        await map.addLayer({ id: 'long-label', type: 'text', data: collection([point(210, 70)]),
          getText: 'LONG LABEL', getSize: 20, pickable: true });
        await map.addLayer({ id: 'multiline-label', type: 'text', data: collection([point(210, 140)]),
          getText: 'ABCD\nEFGH', getSize: 20, pickable: true });
        await map.addLayer({ id: 'wrapped-label', type: 'text', data: collection([point(325, 78)]),
          getText: 'ABCD EFGH', getSize: 20, maxWidth: 65, pickable: true });
        await map.addLayer({ id: 'candidates', type: 'text', data: collection([point(260, 155, 'first'), point(256, 151, 'second')]),
          getText: 'NAME', getAnchor: [0, 0], anchorCandidates: [[1, 1]], getSize: 20, pickable: true,
          getColor: (_, index) => index ? '#ff0000' : '#333333' });
        const places = collection([point(95, 207, 'high'), point(105, 207, 'low')]);
        const getPriority = (_: unknown, index: number) => 1 - index;
        await map.addLayer({ ...icon, id: 'pins', data: places, collisionGroup: 'places', getPriority });
        await map.addLayer({ id: 'names', type: 'text', data: places, collisionGroup: 'places',
          getText: 'NAME', getAnchor: [0, 0], getOffset: [1, 15], getSize: 18, pickable: true, getPriority });
        await new Promise(requestAnimationFrame);
        await new Promise(requestAnimationFrame);
        const hit = (x: number, y: number) => map.pick([x, y]);
        return {
          icon: hit(110, 60)?.layer.id, empty: hit(72, 60),
          label: hit(245, 70)?.layer.id,
          firstLine: hit(210, 128)?.layer.id, secondLine: hit(210, 152)?.layer.id,
          wrapFirst: hit(325, 66)?.layer.id, wrapSecond: hit(325, 90)?.layer.id,
          firstCandidate: hit(275, 163)?.featureId, secondCandidate: hit(240, 143)?.featureId,
          groupIcon: hit(140, 207)?.featureId, groupText: hit(110, 230)?.featureId,
          hiddenIconExtent: hit(160, 207), hiddenTextExtent: hit(153, 230),
        };
      }, atlas);
      expect(result).toEqual({
        icon: 'wide-icon', empty: null, label: 'long-label',
        firstLine: 'multiline-label', secondLine: 'multiline-label',
        wrapFirst: 'wrapped-label', wrapSecond: 'wrapped-label', firstCandidate: 'first', secondCandidate: 'second',
        groupIcon: 'high', groupText: 'high', hiddenIconExtent: null, hiddenTextExtent: null,
      });
      const rendered = PNG.sync.read(await probe.locator('canvas').screenshot());
      let alternativePixels = 0;
      for (let y = 130; y < 151; y++) {
        for (let x = 215; x < 256; x++) {
          const index = (y * rendered.width + x) * 4;
          if (rendered.data[index] === 255 && rendered.data[index + 1] < 64) alternativePixels++;
        }
      }
      expect(alternativePixels).toBeGreaterThan(30);
    } finally {
      await probe.close();
    }
  });

  test('renders and picks line caps, joins and curved path labels', async () => {
    const probe = await browser.newPage({ deviceScaleFactor: 1 });
    try {
      const map = await openRuntimeMap(probe, { type: 'none' });
      const hits = await map.evaluate(async (map) => {
        const data = (points: [number, number][]) => ({ type: 'FeatureCollection' as const, features: [{
          id: 'route', geometry: { type: 'MultiLineString' as const, coordinates: [points.map((point) => map.unproject(point)!)] },
        }] });
        await map.addLayer({ id: 'square', type: 'line', lineCap: 'square', lineJoin: 'bevel', getWidth: 20,
          getColor: '#ff0000', pickable: true, data: data([[50, 100], [110, 100], [110, 40]]) });
        await map.addLayer({ id: 'round', type: 'line', lineCap: 'round', lineJoin: 'round', getWidth: 20,
          getColor: '#ff0000', pickable: true, data: data([[50, 200], [110, 200], [110, 140]]) });
        await map.addLayer({ id: 'route-label', type: 'text', placement: 'line', collision: true, getText: 'CURVED STREET',
          getSize: 20, getColor: '#008000', pickable: true, data: data([[365, 180], [275, 175], [185, 230]]) });
        await map.addLayer({ id: 'short-label', type: 'text', placement: 'line', getText: 'TOO LONG',
          getSize: 24, getColor: '#ff00ff', pickable: true, data: data([[290, 80], [300, 80]]) });
        await new Promise(requestAnimationFrame);
        await new Promise(requestAnimationFrame);
        const hit = (x: number, y: number) => map.pick([x, y])?.layer.id ?? null;
        let labels = 0;
        for (let y = 145; y < 223; y += 2) {
          for (let x = 205; x < 345; x += 2) if (hit(x, y) === 'route-label') labels++;
        }
        return { styled: [[42, 92], [116, 103], [117, 107], [42, 199], [42, 192], [116, 206], [295, 80]]
          .map(([x, y]) => hit(x, y)), labels };
      });
      expect(hits.styled).toEqual(['square', 'square', null, 'round', null, 'round', null]);
      expect(hits.labels).toBeGreaterThan(100);
      const image = PNG.sync.read(await probe.locator('canvas').screenshot());
      const pixel = (x: number, y: number) => [...image.data.subarray((y * image.width + x) * 4, (y * image.width + x) * 4 + 3)];
      const red = [255, 0, 0];
      expect(pixel(42, 92)).toEqual(red);
      expect(pixel(115, 103)).toEqual(red);
      expect(pixel(117, 107)).toEqual(pixel(20, 20));
      expect(pixel(42, 199)).toEqual(red);
      expect(pixel(42, 192)).toEqual(pixel(20, 20));
      expect(pixel(116, 206)).toEqual(red);
      let green = 0;
      for (let y = 145; y < 223; y++) {
        for (let x = 205; x < 345; x++) if (pixel(x, y).join(',') === '0,128,0') green++;
      }
      expect(green).toBeGreaterThan(150);
    } finally {
      await probe.close();
    }
  });

  test('renders point shapes, polygon outline and per-feature dash styles', async () => {
    const probe = await browser.newPage({ deviceScaleFactor: 1 });
    try {
      const map = await openRuntimeMap(probe, { type: 'none' });
      const pattern = new PNG({ width: 4, height: 1 });
      pattern.data.set([255, 0, 0, 255, 255, 0, 0, 255, 0, 0, 255, 255, 0, 0, 255, 255]);
      const fillPattern = `data:image/png;base64,${PNG.sync.write(pattern).toString('base64')}`;
      await map.evaluate(async (map, fillPattern) => {
        const point = (x: number, y: number) => map.unproject([x, y])!;
        await map.addLayer({ id: 'shapes', type: 'point', shape: 'square', getRadius: 14, getFillColor: '#ff0000',
          data: { type: 'FeatureCollection', features: [{ geometry: { type: 'Point', coordinates: point(60, 60) } }] } });
        await map.addLayer({ id: 'diamond', type: 'point', shape: 'diamond', getRadius: 14, getFillColor: '#ff0000',
          data: { type: 'FeatureCollection', features: [{ geometry: { type: 'Point', coordinates: point(110, 60) } }] } });
        await map.addLayer({ id: 'outline', type: 'polygon', getFillColor: '#0000ff', getStrokeColor: '#00ff00', getStrokeWidth: 6,
          data: { type: 'FeatureCollection', features: [{ id: 'area', geometry: { type: 'Polygon', coordinates: [
            [point(145, 40), point(225, 40), point(225, 110), point(145, 110), point(145, 40)],
          ] } }] } });
        await map.addLayer({ id: 'pattern', type: 'polygon', fillPattern, patternSize: [40, 12],
          data: { type: 'FeatureCollection', features: [{ geometry: { type: 'Polygon', coordinates: [
            [point(240, 40), point(360, 40), point(360, 110), point(240, 110), point(240, 40)],
          ] } }] } });
        await map.addLayer({ id: 'mixed-dash', type: 'line', getColor: '#ff00ff', getWidth: 6,
          getDashArray: (_, index) => index ? null : [8, 12], pickable: true,
          data: { type: 'FeatureCollection', features: [130, 155].map((y) => ({
            geometry: { type: 'LineString', coordinates: [point(70, y), point(230, y)] },
          })) } });
        await new Promise(requestAnimationFrame);
        await new Promise(requestAnimationFrame);
      }, fillPattern);
      const snapshot = async () => {
        const image = PNG.sync.read(await probe.locator('canvas').screenshot());
        return (x: number, y: number) => Array.from(image.data.subarray((y * image.width + x) * 4, (y * image.width + x) * 4 + 4));
      };
      const pixel = await snapshot();
      expect(pixel(71, 71)).toEqual([255, 0, 0, 255]);
      expect(pixel(121, 71)).toEqual(pixel(20, 20));
      expect(pixel(110, 60)).toEqual([255, 0, 0, 255]);
      expect(pixel(184, 40)).toEqual([0, 255, 0, 255]);
      expect(pixel(184, 70)).toEqual([0, 0, 255, 255]);
      expect(pixel(74, 130)).toEqual([255, 0, 255, 255]);
      expect(pixel(82, 130)).toEqual(pixel(20, 20));
      expect(pixel(82, 155)).toEqual([255, 0, 255, 255]);
      expect(pixel(250, 70)).toEqual([255, 0, 0, 255]);
      expect(pixel(270, 70)).toEqual([0, 0, 255, 255]);
      expect(pixel(290, 70)).toEqual(pixel(250, 70));
      await map.evaluate(async (map) => {
        map.setFeatureStates('outline', new Map([['area', { visible: false }]]));
        await new Promise(requestAnimationFrame);
        await new Promise(requestAnimationFrame);
      });
      expect((await snapshot())(184, 40)).toEqual(pixel(20, 20));
    } finally {
      await probe.close();
    }
  });

  test('updates feature styles and resolves text collisions in the runtime map', async () => {
    const probe = await browser.newPage({ deviceScaleFactor: 1 });
    try {
      const map = await openRuntimeMap(probe, { type: 'simple', center: [0, 0], zoom: 0 });
      const points = await map.evaluate(async (map) => {
        const ring: [number, number][] = [[-50, -10], [-10, -10], [-10, 10], [-50, 10], [-50, -10]];
        const path: [number, number][] = [[10, 20], [60, 20]];
        await map.addLayer({ id: 'areas', type: 'polygon', data: { type: 'FeatureCollection', features: [] }, getFillColor: '#ff0000', pickable: true });
        await map.setData('areas', { type: 'FeatureCollection', features: [
          { id: 'box', geometry: { type: 'Polygon', coordinates: [ring] } },
        ] });
        await map.addLayer({ id: 'lines', type: 'line', data: { type: 'FeatureCollection', features: [
          { id: 'a', geometry: { type: 'LineString', coordinates: path } },
          { id: 'a', geometry: { type: 'MultiLineString', coordinates: [[[10, 30], [60, 30]]] } },
        ] }, getWidth: 5, getColor: '#0000ff', pickable: true });
        await map.addLayer({ id: 'labels', type: 'text', collision: true, getPriority: { field: 'priority' }, getText: { field: 'label' },
          getSize: 24, pickable: true, data: { type: 'FeatureCollection', features: [
            { geometry: { type: 'Point', coordinates: [0, -50] }, properties: { priority: 1, label: 'LOW' } },
            { geometry: { type: 'Point', coordinates: [0, -50] }, properties: { priority: 2, label: 'HIGH' } },
          ] },
        });
        return { polygon: map.project([-30, 0])!, line: map.project([35, 20])!, secondLine: map.project([35, 30])!, text: map.project([0, -50])! };
      });
      const canvas = probe.locator('canvas');
      const snapshot = async () => PNG.sync.read(await canvas.screenshot());
      const color = (image: PNG, [x, y]: [number, number]) => {
        const offset = (Math.round(y) * image.width + Math.round(x)) * 4;
        return Array.from(image.data.subarray(offset, offset + 3));
      };
      const original = await snapshot();
      expect(color(original, points.polygon)).toEqual([255, 0, 0]);
      expect(color(original, points.line)).toEqual([0, 0, 255]);
      expect(color(original, points.secondLine)).toEqual([0, 0, 255]);
      expect(await map.evaluate((map, p) => map.pick(p)?.properties?.label, points.text)).toBe('HIGH');

      const sameLayers = await map.evaluate((map) => {
        const area = map.getLayer('areas');
        const line = map.getLayer('lines');
        map.setFeatureStates('areas', new Map([['box', { color: '#00ff00' }]]));
        map.setFeatureStates('lines', new Map([['a', { visible: false }]]));
        return map.getLayer('areas') === area && map.getLayer('lines') === line;
      });
      const changed = await snapshot();
      expect(sameLayers).toBe(true);
      expect(color(changed, points.polygon)).toEqual([0, 255, 0]);
      expect(color(changed, points.line)).toEqual(color(changed, [10, 10]));
      expect(color(changed, points.secondLine)).toEqual(color(changed, [10, 10]));
      expect(await map.evaluate((map, p) => map.pick(p), points.line)).toBeNull();
      expect(await map.evaluate((map, p) => map.pick(p)?.featureId, points.polygon)).toBe('box');

      await map.evaluate((map) => {
        map.setFeatureStates('areas', new Map([['box', null]]));
        map.setFeatureStates('lines', new Map([['a', null]]));
      });
      expect(color(await snapshot(), points.polygon)).toEqual([255, 0, 0]);
      expect(await map.evaluate((map, p) => map.pick(p)?.featureId, points.line)).toBe('a');
    } finally {
      await probe.close();
    }
  });

  test.each([1, 2])('renders continuous line dashes and joined corners at DPR %i', async (dpr) => {
    const probe = await browser.newPage({ deviceScaleFactor: dpr });
    try {
      const map = await openRuntimeMap(probe, { type: 'simple', center: [0, 0], zoom: 0 });
      await map.evaluate(async (map) => {
        const line = (coordinates: [number, number][]) => ({
          type: 'FeatureCollection' as const,
          features: [{ geometry: { type: 'LineString' as const, coordinates } }],
        });
        await map.addLayer({
          id: 'dash', type: 'line', data: line([[-60, 0], [-23, 0], [-23, -36]]),
          getWidth: 1.5, getColor: '#ff0000', getDashArray: [5, 5], pickable: true,
        });
        await map.addLayer({
          id: 'solid', type: 'line', data: line([[20, 50], [60, 50], [60, 20]]),
          getWidth: 20, getColor: '#00ff00', opacity: 0.5, pickable: true,
        });
      });
      const canvas = probe.locator('canvas');
      const screenshot = async () => PNG.sync.read(await canvas.screenshot({ scale: 'css' }));
      const colorAt = (image: PNG, x: number, y: number) =>
        [...image.data.subarray((y * image.width + x) * 4, (y * image.width + x) * 4 + 4)];
      const hit = (x: number, y: number) => map.evaluate(
        (map, pixel) => map.pick(pixel)?.layer.id ?? null, [x * dpr, y * dpr] as [number, number],
      );

      const original = await screenshot();
      const background = colorAt(original, 10, 10);
      expect(colorAt(original, 177, 151)[1]).toBeGreaterThan(230);
      expect(colorAt(original, 177, 155)[1]).toBeLessThan(200);
      expect(colorAt(original, 268, 91)).toEqual(colorAt(original, 240, 100));
      expect(colorAt(original, 268, 91)[0]).toBeLessThan(200);
      expect(colorAt(original, 216, 100)).toEqual(background);
      expect(await hit(177, 151)).toBeNull();
      expect(await hit(177, 155)).toBe('dash');
      expect(await hit(268, 91)).toBe('solid');

      await map.evaluate(async (map) => {
        map.setZoom(1);
        await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
      });
      const zoomed = await screenshot();
      expect(colorAt(zoomed, 154, 153)[1]).toBeGreaterThan(230);
      expect(colorAt(zoomed, 154, 157)[1]).toBeLessThan(200);
      expect(await hit(154, 153)).toBeNull();
      expect(await hit(154, 157)).toBe('dash');
    } finally {
      await probe.close();
    }
  }, 30_000);

  test.each(visualCaseNames)('renders the %s case', async (name) => {
    await page.goto(`${baseUrl}/?case=${name}`);
    const example = page.locator(
      'main [data-basemap-ready="true"][data-visual-ready="true"]',
    );
    await example.waitFor();
    if (process.env.CAPTURE_SCREENSHOTS === '1') {
      await example.screenshot({
        animations: 'disabled',
        path: `test-results/visual/screenshots/${name}.png`,
      });
    }
  }, 30_000);

  test.each(visualCaseNames.filter((name) => name !== 'column' && name !== 'terrain' && name !== 'model'))(
    'renders the %s case through a standalone projection round trip', async (name) => {
      const probe = await browser.newPage({ viewport: { width: 800, height: 600 } });
      try {
        const map = await openRuntimeMap(probe);
        const fixture = await probe.evaluateHandle<ReturnType<typeof import('./fixture/cases').createVisualCase>>(
          `import('/cases/index.ts').then(({ createVisualCase }) => createVisualCase(${JSON.stringify(name)}))`,
        );
        await map.evaluate((map, { camera }) => map.setCamera({
          longitude: camera.center[0], latitude: camera.center[1], zoom: camera.zoom,
          bearing: camera.bearing ?? 0, pitch: camera.pitch ?? 0,
        }), fixture);
        const canvas = probe.locator('canvas');
        const capture = async () => PNG.sync.read(await canvas.screenshot()).data;
        const projections = ['mercator', 'globe', 'mercator'] as const;
        const backgrounds: Buffer[] = [];
        for (const projection of projections.slice(0, 2)) {
          await map.evaluate((map, projection) => map.setProjection(projection), projection);
          backgrounds.push(await capture());
        }
        await map.evaluate(async (map, fixture) => {
          for (const layer of fixture.layers) await map.addLayer(layer);
          await fixture.afterAdd?.(map);
        }, fixture);
        for (const [index, projection] of projections.entries()) {
          await map.evaluate((map, projection) => map.setProjection(projection), projection);
          const background = backgrounds[index % 2];
          const actual = await capture();
          let changed = 0;
          for (let i = 0; i < actual.length; i += 4) {
            if (Math.abs(actual[i] - background[i]) +
                Math.abs(actual[i + 1] - background[i + 1]) +
                Math.abs(actual[i + 2] - background[i + 2]) > 20) changed++;
          }
          expect(changed, `${name} at ${projection}`).toBeGreaterThan(20);
        }
      } finally {
        await probe.close();
      }
    }, 30_000,
  );

  test.each([1, 2])('renders and picks styled points and labels at DPR %i', async (dpr) => {
    const probe = await browser.newPage({ deviceScaleFactor: dpr });
    try {
      const map = await openRuntimeMap(probe);
      const image = new PNG({ width: 30, height: 10 });
      image.data.fill(255);
      const iconUrl = `data:image/png;base64,${PNG.sync.write(image).toString('base64')}`;
      const result = await map.evaluate(async (map, iconUrl) => {
        const coordinates: [number, number] = [0, 0];
        map.setCenter(coordinates);
        const data = {
          type: 'FeatureCollection' as const,
          features: [{
            geometry: { type: 'Point' as const, coordinates },
            properties: { width: 4, rotation: 90 },
          }],
        };
        const layers: LayerSpec[] = [
          {
            id: 'point', type: 'point', data, getRadius: 10, getFillColor: '#ff0000',
            getStrokeWidth: { field: 'width' }, getStrokeColor: '#00ff00', pickable: true,
          },
          {
            id: 'icon', type: 'icon', data, iconUrl, getSize: 10, getColor: '#0000ff',
            getAnchor: [0, 0], getOffset: [-35, -35], getRotation: { field: 'rotation' }, pickable: true,
          },
          {
            id: 'text', type: 'text', data, getText: 'H', getSize: 24, getColor: '#ff00ff',
            getAnchor: [0, 0], getOffset: [25, -15], pickable: true,
          },
        ];
        const restored: LayerSpec[] = JSON.parse(JSON.stringify(layers));
        for (const layer of restored) await map.addLayer(layer);
        await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
        const [x, y] = map.project(coordinates)!;
        const pick = (dx: number, dy: number) =>
          map.pick([(x + dx) * devicePixelRatio, (y + dy) * devicePixelRatio])?.layer.id ?? null;
        return { x, y, picks: [pick(8, 0), pick(-40, -14), pick(32, -8), pick(-14, -30)] };
      }, iconUrl);
      expect(result.picks).toEqual(['point', 'icon', 'text', null]);

      const screenshot = PNG.sync.read(await probe.locator('canvas').screenshot({ scale: 'css' }));
      const rgb = (dx: number, dy: number) => {
        const offset = ((Math.round(result.y) + dy) * screenshot.width + Math.round(result.x) + dx) * 4;
        return Array.from(screenshot.data.subarray(offset, offset + 3));
      };
      expect(rgb(0, 0)).toEqual([255, 0, 0]);
      expect(rgb(8, 0)).toEqual([0, 255, 0]);
      expect(rgb(-40, -14)).toEqual([0, 0, 255]);
      const textPixels = Array.from({ length: 20 }, (_, y) =>
        Array.from({ length: 20 }, (_, x) => rgb(x + 25, y - 15)),
      ).flat();
      expect(textPixels.some(([red, green, blue]) => red > 200 && green < 25 && blue > 200)).toBe(true);
      const updated = await map.evaluate(async (map, { x, y }) => {
        await map.updateLayer('icon', { getOffset: [-65, -35] });
        const pick = (dx: number) =>
          map.pick([(x + dx) * devicePixelRatio, (y - 14) * devicePixelRatio])?.layer.id ?? null;
        const results = [pick(-40), pick(-70)];
        map.destroy();
        return results;
      }, result);
      expect(updated).toEqual([null, 'icon']);
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('switches globe and Mercator with the same raster and vector tiles', async () => {
    const probe = await browser.newPage({ deviceScaleFactor: 1 });
    try {
      const map = await openRuntimeMap(probe);
      const image = new PNG({ width: 16, height: 16 });
      for (let index = 0; index < image.data.length; index += 4) {
        image.data.set([27, 137, 70, 255], index);
      }
      const requests: string[] = [];
      await probe.route('**/tiles/0/0/0.*', (route) => {
        const url = new URL(route.request().url());
        requests.push(url.pathname);
        if (url.pathname.endsWith('.png')) {
          return route.fulfill({ contentType: 'image/png', body: PNG.sync.write(image) });
        }
        return route.fulfill({
          contentType: 'application/x-protobuf',
          path: fileURLToPath(new URL('../../site/public/example-data/world.pbf', import.meta.url)),
        });
      });
      const camera = await map.evaluate(async (map) => {
        map.setCamera({ longitude: 2.37, latitude: 48.86, zoom: -0.05, bearing: 17 });
        await map.addLayer({ id: 'raster', type: 'raster-tile', data: '/tiles/{z}/{x}/{y}.png', maxZoom: 0 });
        await map.addLayer({
          id: 'vector', type: 'mvt', data: '/tiles/{z}/{x}/{y}.pbf', maxZoom: 0,
          sourceLayer: ['cities', 'rivers', 'lakes'], getPointRadius: 3,
          getLineWidth: 3, getLineColor: '#ff00ff', getFillColor: '#ffff00', pickable: true,
        });
        return map.getCamera();
      });
      const features = () => map.evaluate((map) => {
        const samples: { coordinates: [number, number]; center: [number, number] }[] = [
          { coordinates: [2.373, 48.8647], center: [2.37, 48.86] },
          { coordinates: [51.943359375, 55.677584411089526], center: [51.94, 55.68] },
          { coordinates: [108.6, 53.6], center: [108.6, 53.6] },
        ];
        const names = samples.map(({ coordinates, center }) => {
          map.setCamera({ longitude: center[0], latitude: center[1], zoom: 2.5 });
          const pixel = map.project(coordinates);
          return pixel && map.pick(pixel)?.properties?.name;
        });
        map.setCamera({ longitude: 2.37, latitude: 48.86, zoom: -0.05 });
        return names;
      });
      await expect.poll(features).toEqual(['Paris', 'Kama', 'Baikal']);
      const layers = await map.evaluateHandle((map) => ['raster', 'vector'].map((id) => map.getLayer(id)));

      for (const projection of ['globe', 'mercator'] as const) {
        const state = await map.evaluate((map, { projection, layers }) => {
          map.setProjection(projection);
          return {
            projection: map.getProjection(),
            camera: map.getCamera(),
            sameLayers: ['raster', 'vector'].every((id, index) => map.getLayer(id) === layers[index]),
            antipode: map.project([-177.63, -48.86]),
          };
        }, { projection, layers });
        expect(state.projection).toBe(projection);
        expect(state.camera).toEqual(camera);
        expect(state.sameLayers).toBe(true);
        if (projection === 'globe') expect(state.antipode).toBeNull();
        else expect(state.antipode).not.toBeNull();
        await expect.poll(features).toEqual(['Paris', 'Kama', 'Baikal']);
        await expect.poll(async () => {
          const screenshot = PNG.sync.read(await probe.locator('canvas').screenshot());
          return [180, 190, 200, 210, 220].some((x) => {
            const offset = (165 * screenshot.width + x) * 4;
            return screenshot.data[offset] === 27 && screenshot.data[offset + 1] === 137 && screenshot.data[offset + 2] === 70;
          });
        }).toBe(true);
      }
      expect(requests.sort()).toEqual(['/tiles/0/0/0.pbf', '/tiles/0/0/0.png']);
      await map.evaluate((map) => map.destroy());
    } finally {
      await probe.close();
    }
  }, 30_000);

  test.each(['line', 'trips'] as const)('follows the globe surface for sparse %s paths when switching projection', async (type) => {
    const probe = await browser.newPage({ deviceScaleFactor: 1 });
    try {
      const map = await openRuntimeMap(probe, { type: 'globe', center: [0, 50], zoom: 0 });
      await map.evaluate(async (map, type) => {
        await map.addLayer({
          id: 'parallel', type, getColor: '#ff00ff', getWidth: 5, pickable: true,
          ...(type === 'trips' ? { currentTime: 50, trailLength: 40 } : {}),
          data: { type: 'FeatureCollection', features: [{
            geometry: { type: 'LineString', coordinates: [[-70, 50], [70, 50]] },
            properties: { timestamps: [0, 100] },
          }] },
        });
      }, type);
      for (const projection of ['globe', 'mercator', 'globe'] as const) {
        const { surface, chord, hit, chordHit } = await map.evaluate((map, projection) => {
          map.setProjection(projection);
          const surface = map.project([0, 50])!;
          const start = map.project([-70, 50])!;
          const end = map.project([70, 50])!;
          const chord: [number, number] = [(start[0] + end[0]) / 2, (start[1] + end[1]) / 2];
          return { surface, chord, hit: map.pick(surface)?.layer.id, chordHit: map.pick(chord)?.layer.id };
        }, projection);
        const image = PNG.sync.read(await probe.locator('canvas').screenshot());
        expect(isMagenta(image, surface)).toBe(true);
        expect(hit).toBe('parallel');
        expect(isMagenta(image, chord)).toBe(projection === 'mercator');
        expect(chordHit).toBe(projection === 'mercator' ? 'parallel' : undefined);
      }
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('renders a large globe grid cell within its geographic boundary', async () => {
    const probe = await browser.newPage();
    try {
      const map = await openRuntimeMap(probe, { type: 'globe', center: [45, 60], zoom: 0 });
      const pixels = await map.evaluate(async (map) => {
        await map.addLayer({
          id: 'grid', type: 'grid', cellSizeMeters: 40075016.686 / 4, getFillColor: '#ff00ff', pickable: true,
          data: { type: 'FeatureCollection', features: [{
            geometry: { type: 'Point', coordinates: [45, 50] },
          }] },
        });
        return ([65, 70]).map((latitude) => {
          const pixel = map.project([45, latitude])!;
          return { pixel, hit: map.pick(pixel)?.properties?.count ?? null };
        });
      });
      const image = PNG.sync.read(await probe.locator('canvas').screenshot());
      const samples = pixels.map(({ pixel, hit }) => ({ drawn: isMagenta(image, pixel), hit }));
      expect(samples).toEqual([{ drawn: true, hit: 1 }, { drawn: false, hit: null }]);
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('picks the part of a globe grid cell across the antimeridian', async () => {
    const probe = await browser.newPage();
    try {
      const map = await openRuntimeMap(probe, { type: 'globe', center: [180, 0], zoom: 1 });
      const { pixel, hit } = await map.evaluate(async (map) => {
        await map.addLayer({
          id: 'grid', type: 'grid', cellSizeMeters: 40075016.686 * 80 / 360,
          getFillColor: '#ff00ff', pickable: true,
          data: { type: 'FeatureCollection', features: [{
            geometry: { type: 'Point', coordinates: [172, 8] },
          }] },
        });
        const pixel = map.project([-172, 8])!;
        return { pixel, hit: map.pick(pixel)?.properties?.count };
      });
      expect(isMagenta(PNG.sync.read(await probe.locator('canvas').screenshot()), pixel)).toBe(true);
      expect(hit).toBe(1);
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('clips surface heat density at the globe silhouette', async () => {
    const probe = await browser.newPage();
    try {
      const map = await openRuntimeMap(probe, { type: 'globe', center: [0, 0], zoom: 0 });
      const canvas = probe.locator('canvas');
      const capture = async () => PNG.sync.read(await canvas.screenshot());
      const baseline = await capture();
      await map.evaluate(async (map) => {
        await map.addLayer({
          id: 'limb-heat', type: 'heatmap', radiusPixels: 30, intensity: 1,
          colorRange: ['#ff00ff', '#ff00ff'],
          data: { type: 'FeatureCollection', features: [{
            geometry: { type: 'Point', coordinates: [80, 0] },
          }] },
        });
      });
      const image = await capture();
      const outside = (150 * image.width + 345) * 4;
      expect(isMagenta(image, [330, 150])).toBe(true);
      expect(image.data.subarray(outside, outside + 4)).toEqual(baseline.data.subarray(outside, outside + 4));
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('clips and picks points through a globe mask with a hole across projection changes', async () => {
    const probe = await browser.newPage();
    try {
      const map = await openRuntimeMap(probe, { type: 'globe', center: [0, 0], zoom: 0 });
      const coordinates: [number, number][] = [[-12, 0], [0, 0], [28, 0]];
      await map.evaluate(async (map, coordinates) => {
        await map.addLayer({
          id: 'masked', type: 'point', getFillColor: '#ff00ff', getRadius: 5, pickable: true,
          data: { type: 'FeatureCollection', features: coordinates.map((coordinates) => ({
            geometry: { type: 'Point', coordinates },
          })) },
        });
        await map.addLayer({
          id: 'clip', type: 'mask', targetIds: ['masked'],
          data: { type: 'FeatureCollection', features: [{
            geometry: { type: 'Polygon', coordinates: [
              [[-22, -15], [22, -15], [22, 15], [-22, 15], [-22, -15]],
              [[-5, -5], [-5, 5], [5, 5], [5, -5], [-5, -5]],
            ] },
          }] },
        });
      }, coordinates);
      for (const projection of ['globe', 'mercator', 'globe'] as const) {
        const samples = await map.evaluate((map, { coordinates, projection }) => {
          map.setProjection(projection);
          return coordinates.map((coordinates) => {
            const pixel = map.project(coordinates)!;
            return { pixel, hit: map.pick(pixel)?.featureIndex ?? null };
          });
        }, { coordinates, projection });
        const image = PNG.sync.read(await probe.locator('canvas').screenshot());
        expect(samples.map(({ pixel, hit }) => ({ drawn: isMagenta(image, pixel), hit })))
          .toEqual([{ drawn: true, hit: 0 }, { drawn: false, hit: null }, { drawn: false, hit: null }]);
      }
      for (const clipMode of ['inside', 'outside'] as const) {
        const { pixel, hit } = await map.evaluate(async (map, clipMode) => {
          await map.updateLayer('clip', { clipMode, data: { type: 'FeatureCollection', features: [] } });
          const pixel = map.project([-12, 0])!;
          return { pixel, hit: map.pick(pixel)?.featureIndex ?? null };
        }, clipMode);
        const image = PNG.sync.read(await probe.locator('canvas').screenshot());
        expect(isMagenta(image, pixel)).toBe(clipMode === 'outside');
        expect(hit).toBe(clipMode === 'outside' ? 0 : null);
      }
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('renders wind on the visible globe hemisphere and in Mercator', async () => {
    const probe = await browser.newPage();
    try {
      const map = await openRuntimeMap(probe, { type: 'globe', center: [0, 0], zoom: 0 });
      const canvas = probe.locator('canvas');
      const countParticles = async () => {
        const { data } = PNG.sync.read(await canvas.screenshot());
        let colored = 0;
        for (let i = 0; i < data.length; i += 4) {
          if (data[i] > data[i + 1] + 30 && data[i + 2] > data[i + 1] + 30) colored++;
        }
        return colored;
      };
      await map.evaluate(async (map) => {
        await map.addLayer({
          id: 'wind', type: 'wind', getColor: '#ff00ff', getSize: 4, particleCount: 240,
          data: { type: 'FeatureCollection', features: [-18, 18].flatMap((longitude) =>
            [-18, 18].map((latitude) => ({
              geometry: { type: 'Point' as const, coordinates: [longitude, latitude] },
              properties: { u: 5, v: 1 },
            }))) },
        });
      });
      await expect.poll(countParticles).toBeGreaterThan(100);
      await map.evaluate((map) => map.setCenter([180, 0]));
      expect(await countParticles()).toBe(0);
      await map.evaluate((map) => {
        map.setCenter([0, 0]);
        map.setProjection('mercator');
      });
      await expect.poll(countParticles).toBeGreaterThan(100);
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('shows the correct parent raster region while detailed globe tiles load', async () => {
    const probe = await browser.newPage({ deviceScaleFactor: 1 });
    let releaseTiles!: () => void;
    const tileGate = new Promise<void>((resolve) => { releaseTiles = resolve; });
    try {
      const map = await openRuntimeMap(probe, { type: 'globe', center: [60, 30], zoom: 0 });
      const parent = new PNG({ width: 16, height: 16 });
      const detail = new PNG({ width: 16, height: 16 });
      for (let index = 0; index < parent.data.length; index += 4) {
        const topRight = index / 4 % 16 >= 8 && index / 4 < 128;
        parent.data.set(topRight ? [20, 180, 60, 255] : [160, 30, 30, 255], index);
        detail.data.set([25, 75, 205, 255], index);
      }
      const preview = PNG.sync.write(parent);
      const detailed = PNG.sync.write(detail);
      await probe.route('**/progressive/**/*.png', async (route) => {
        const coarse = new URL(route.request().url()).pathname === '/progressive/0/0/0.png';
        if (!coarse) await tileGate;
        await route.fulfill({ contentType: 'image/png', body: coarse ? preview : detailed });
      });
      await map.evaluate((map) => map.addLayer({
        id: 'progressive', type: 'raster-tile', data: '/progressive/{z}/{x}/{y}.png', maxZoom: 2,
      }).then(() => undefined));
      const centerColor = async () => {
        const image = PNG.sync.read(await probe.locator('canvas').screenshot());
        const offset = (150 * image.width + 200) * 4;
        return [...image.data.subarray(offset, offset + 3)];
      };
      await expect.poll(centerColor).toEqual([20, 180, 60]);
      releaseTiles();
      await expect.poll(centerColor).toEqual([25, 75, 205]);
    } finally {
      releaseTiles();
      await probe.close();
    }
  }, 30_000);

  test('applies the last globe drag position once per animation frame', async () => {
    const probe = await browser.newPage();
    try {
      const map = await openRuntimeMap(probe, { type: 'globe', center: [0, 0] });
      const input = await map.evaluateHandle(async (map) => {
        const container = map.getContainer();
        const { left, top } = container.getBoundingClientRect();
        const input = { pointerId: -1, x: left + 200, y: top + 150, draws: 0 };
        container.addEventListener('pointerdown', (event) => { input.pointerId = event.pointerId; }, { once: true });
        await map.addLayer({
          id: 'drag-draw-counter', visible: true, pickable: false,
          build() {}, draw() { input.draws++; }, pick: () => null, destroy() {},
        });
        return input;
      });
      const { x, y } = await input.jsonValue();
      await probe.mouse.move(x, y);
      await probe.mouse.down();
      const result = await map.evaluate(async (map, input) => {
        const container = map.getContainer();
        const expected = map.unproject([240, 150])!;
        const before = input.draws;
        for (let dx = 5; dx <= 40; dx += 5) {
          container.dispatchEvent(new PointerEvent('pointermove', {
            pointerId: input.pointerId, clientX: input.x + dx, clientY: input.y, buttons: 1,
          }));
        }
        container.dispatchEvent(new PointerEvent('lostpointercapture', { pointerId: input.pointerId }));
        const immediateDraws = input.draws - before;
        await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
        return { immediateDraws, draws: input.draws - before, center: map.getCenter(), expected };
      }, input);
      await probe.mouse.up();
      expect(result.immediateDraws).toBe(0);
      expect(result.draws).toBe(1);
      expect(result.center[0]).toBeCloseTo(-result.expected[0]);
      expect(result.center[1]).toBeCloseTo(-result.expected[1]);
    } finally {
      await probe.close();
    }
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

  test('resizes the canvas when only DPR changes', async () => {
    const probe = await browser.newPage({ deviceScaleFactor: 1, viewport: { width: 800, height: 600 } });
    try {
      await probe.addInitScript(() => {
        const matchMedia = window.matchMedia.bind(window);
        window.matchMedia = (query) => {
          const media = matchMedia(query);
          if (query.startsWith('(resolution:')) {
            const matched = media.matches;
            // CDP changes the resolution without dispatching a media-query change event.
            window.addEventListener('test:dprchange', () => {
              if (media.matches !== matched) {
                media.dispatchEvent(new MediaQueryListEvent('change', { media: query, matches: media.matches }));
              }
            }, { once: true });
          }
          return media;
        };
      });
      const map = await openRuntimeMap(probe);
      const canvas = probe.locator('#map canvas');
      const size = () => canvas.evaluate((element: HTMLCanvasElement) => [element.clientWidth, element.width]);
      expect(await size()).toEqual([400, 400]);
      const cdp = await probe.context().newCDPSession(probe);
      for (const deviceScaleFactor of [2, 1.25]) {
        await cdp.send('Emulation.setDeviceMetricsOverride', {
          width: 800, height: 600, mobile: false, deviceScaleFactor,
        });
        await probe.waitForFunction((dpr) => window.devicePixelRatio === dpr, deviceScaleFactor);
        await probe.evaluate(() => window.dispatchEvent(new Event('test:dprchange')));
        await expect.poll(size).toEqual([400, 400 * deviceScaleFactor]);
      }
      await map.evaluate((map) => map.destroy());
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('destroys the map while a layer is hovered', async () => {
    const map = await openRuntimeMap(page);
    const result = await map.evaluate(async (map) => {
      const hoverEvents: boolean[] = [];
      let layerDestroyed = false;
      await map.addLayer({
        id: 'hovered', visible: true, pickable: true,
        build() {}, draw() {}, pick: () => 0,
        onHover(info) {
          hoverEvents.push(Boolean(info));
          if (!info) map.getZoom();
        },
        destroy() { layerDestroyed = true; },
      });
      map.getContainer().dispatchEvent(new MouseEvent('mousemove', { clientX: 32, clientY: 32 }));
      map.destroy();
      return { hoverEvents, layerDestroyed };
    });
    expect(result).toEqual({ hoverEvents: [true], layerDestroyed: true });
    expect(await page.locator('#map canvas').count()).toBe(0);
  }, 30_000);

  test('notifies hover leave once before replacing a layer', async () => {
    const map = await openRuntimeMap(page);
    const result = await map.evaluate(async (map) => {
      let entered = false;
      const leaveBeforeReplacement: boolean[] = [];
      const previous = await map.addLayer({
        id: 'point', type: 'point', pickable: true,
        data: { type: 'FeatureCollection', features: [{ geometry: { type: 'Point', coordinates: [0, 0] } }] },
        onHover(info) {
          if (info) entered = true;
          else {
            leaveBeforeReplacement.push(map.getLayer('point') === previous);
            map.setZoom(4);
          }
        },
      });
      const container = map.getContainer();
      const { left, top, width, height } = container.getBoundingClientRect();
      container.dispatchEvent(new MouseEvent('mousemove', { clientX: left + width / 2, clientY: top + height / 2 }));
      const replacement = await map.updateLayer('point', { getRadius: 12 });
      const replaced = replacement !== previous && map.getLayer('point') === replacement;
      map.destroy();
      return { entered, leaveBeforeReplacement, replaced };
    });
    expect(result).toEqual({ entered: true, leaveBeforeReplacement: [true], replaced: true });
  }, 30_000);

  test.each(['point', 'line', 'polygon', 'column'] as const)('clears and restores %s through empty GeoJSON', async (type) => {
    const map = await openRuntimeMap(page, { type: 'simple' });
    try {
      const result = await map.evaluate(async (map, type) => {
        const geometries: Record<typeof type, Geometry> = {
          point: { type: 'Point', coordinates: [0, 0] },
          column: { type: 'Point', coordinates: [0, 0] },
          line: { type: 'LineString', coordinates: [[-20, 0], [20, 0]] },
          polygon: { type: 'Polygon', coordinates: [[[-12, -12], [12, -12], [12, 12], [-12, 12], [-12, -12]]] },
        };
        const data = {
          type: 'FeatureCollection' as const,
          features: [{ geometry: geometries[type], properties: { size: 10 } }],
        };
        const empty = { ...data, features: [] };
        const [x, y] = map.project([0, 0])!;
        const pixel = [x * devicePixelRatio, y * devicePixelRatio] as [number, number];
        const context = new OffscreenCanvas(1, 1).getContext('2d')!;
        const sample = async () => {
          const image = await createImageBitmap(await map.exportImage());
          context.clearRect(0, 0, 1, 1);
          context.drawImage(image, -pixel[0], -pixel[1]);
          image.close();
          return [context.getImageData(0, 0, 1, 1).data[3] > 0, map.pick(pixel)?.layer.id ?? null];
        };

        const config = { id: type, data: empty, pickable: true };
        await map.addLayer(type === 'point' ? {
          ...config, type, getRadius: { field: 'size', scale: { type: 'linear', range: [5, 15] } },
        } : { ...config, type });
        const initial = await sample();
        await map.setData(type, data);
        const filled = await sample();
        const cleared = await map.setData(type, empty);
        const sameId = map.getLayer(type) === cleared;
        const afterClear = await sample();
        await map.setData(type, data);
        return { initial, filled, sameId, afterClear, restored: await sample() };
      }, type);
      expect(result).toEqual({
        initial: [false, null], filled: [true, type], sameId: true,
        afterClear: [false, null], restored: [true, type],
      });
    } finally {
      await map.evaluate((map) => map.destroy());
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
    const url = `${baseUrl}/component-base-test`;
    await page.route(url, (route) => route.fulfill({
      contentType: 'text/html',
      body: '<div id="map" style="width:400px;height:300px"></div>',
    }));
    await page.goto(url);
    const modulePath = fileURLToPath(new URL('../../src/index.ts', import.meta.url));
    const l7 = await page.evaluateHandle<typeof import('../../src')>(
      `import(${JSON.stringify(`/@fs${encodeURI(modulePath)}`)})`,
    );
    const result = await page.evaluate(async ({ Map }) => {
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
    const probe = await browser.newPage({ deviceScaleFactor: 2 });
    try {
      const url = `${baseUrl}/scale-test`;
      await probe.route(url, (route) => route.fulfill({
        contentType: 'text/html',
        body: '<body style="margin:0"><div id="map" style="width:400px;height:300px"></div></body>',
      }));
      await probe.goto(url);
      const modulePath = fileURLToPath(new URL('../../src/index.ts', import.meta.url));
      const l7 = await probe.evaluateHandle<typeof import('../../src')>(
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
    const probe = await browser.newPage({ deviceScaleFactor: 2, viewport: { width: 800, height: 600 } });
    try {
      const url = `${baseUrl}/popup-test`;
      await probe.route(url, (route) => route.fulfill({
        contentType: 'text/html',
        body: '<body style="margin:0"><div id="map" style="width:400px;height:300px"></div></body>',
      }));
      await probe.goto(url);
      const modulePath = fileURLToPath(new URL('../../src/index.ts', import.meta.url));
      const l7 = await probe.evaluateHandle<typeof import('../../src')>(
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
    const url = `${baseUrl}/globe-popup-test`;
    await page.route(url, (route) => route.fulfill({
      contentType: 'text/html',
      body: '<div id="map" style="width:400px;height:300px"></div>',
    }));
    await page.goto(url);
    const modulePath = fileURLToPath(new URL('../../src/index.ts', import.meta.url));
    const l7 = await page.evaluateHandle<typeof import('../../src')>(
      `import(${JSON.stringify(`/@fs${encodeURI(modulePath)}`)})`,
    );
    const map = await page.evaluateHandle(async ({ Map }) => {
      const map = new Map({ container: 'map', map: { type: 'globe', center: [0, 0] } });
      await map.addComponent({ id: 'popup', type: 'popup', coordinates: [180, 0], content: 'back' });
      return map;
    }, l7);
    const popup = page.locator('.l7-popup');
    expect(await popup.isHidden()).toBe(true);
    await map.evaluate((map) => map.setCenter([180, 0]));
    expect(await popup.isVisible()).toBe(true);
    await map.evaluate(async (map) => { await map.updateComponent('popup', { visible: false }); });
    await map.evaluate((map) => { map.setCenter([0, 0]); map.setCenter([180, 0]); });
    expect(await popup.isHidden()).toBe(true);
    await map.evaluate((map) => map.destroy());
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
