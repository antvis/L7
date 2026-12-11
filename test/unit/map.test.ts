import { describe, expect, test } from 'vitest';
import { setupBrowserTests } from '../visual/utils';

describe.sequential('map', () => {
  const runtime = setupBrowserTests();

  test('applies the last globe drag position once per animation frame', async () => {
    const probe = await runtime.browser.newPage();
    try {
      const map = await runtime.openMap(probe, { type: 'globe', center: [0, 0] });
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

  test('resizes the canvas when only DPR changes', async () => {
    const probe = await runtime.browser.newPage({ deviceScaleFactor: 1, viewport: { width: 800, height: 600 } });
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
      const map = await runtime.openMap(probe);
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
    const map = await runtime.openMap(runtime.page);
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
    expect(await runtime.page.locator('#map canvas').count()).toBe(0);
  }, 30_000);

  test('notifies hover leave once before replacing a layer', async () => {
    const map = await runtime.openMap(runtime.page);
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
});
