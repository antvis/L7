import { expect, it } from 'vitest';
import { setupBrowserTests } from './utils/browser-tests';

const runtime = setupBrowserTests();

it('tracks the Tianditu CSS transition while the SDK camera is still at its previous zoom', async () => {
  const { page } = runtime;
  const url = `${runtime.baseUrl}/tianditu-test`;
  await page.route(url, (route) => route.fulfill({
    contentType: 'text/html',
    body: `<style>
      #map { position: relative; width: 400px; height: 300px; overflow: hidden; }
      #map-pane, .tdt-tile-container { position: absolute; transform-origin: 0 0; }
      .tdt-tile-container { transform: translate(0px, 0px) scale(1); }
      .tdt-zoom-anim .tdt-tile-container { transition: transform 250ms cubic-bezier(0, 0, 0.25, 1); }
    </style>
    <div id="map"><div id="map-pane"><div id="tile-pane"><div class="tdt-tile-container"></div></div></div></div>`,
  }), { times: 1 });
  await page.goto(url);
  const l7 = await page.evaluateHandle<typeof import('../../src')>(`import(${JSON.stringify(runtime.moduleUrl)})`);
  const result = await page.evaluate(async ({ Map }) => {
    const container = document.querySelector<HTMLElement>('#map')!;
    const mapPane = document.querySelector<HTMLElement>('#map-pane')!;
    const tilePane = document.querySelector<HTMLElement>('#tile-pane')!;
    const tile = tilePane.querySelector<HTMLElement>('.tdt-tile-container')!;
    type ZoomEvent = { center: { lng: number; lat: number }; zoom: number };
    const listeners = new globalThis.Map<string, (event: ZoomEvent) => void>();
    let zoom = 12;
    let center = { lng: 0, lat: 0 };
    const map = new Map({
      map: {
        getContainer: () => container,
        getCode: () => 'EPSG:900913',
        getCenter: () => center,
        getZoom: () => zoom,
        centerAndZoom: () => {},
        checkResize: () => {},
        addEventListener: (event: string, listener: (event: ZoomEvent) => void) => { listeners.set(event, listener); },
        removeEventListener: (event: string) => { listeners.delete(event); },
      },
    });

    try {
      await map.ready;
      const canvas = container.querySelector('canvas')!;
      const initialTileRect = tile.getBoundingClientRect();
      const initialCanvasRect = canvas.getBoundingClientRect();
      mapPane.classList.add('tdt-zoom-anim');
      // The zoom target is 32px east of the old center at SDK zoom 12.
      const target = { center: { lng: 32 * 360 / (256 * 2 ** 12), lat: 0 }, zoom: 13 };
      tile.style.transform = 'translate(-264px, -150px) scale(2)';
      listeners.get('Ge')?.(target);
      const [native] = tile.getAnimations();
      const [overlay] = canvas.getAnimations();
      if (!native || !overlay) throw new Error('Expected both zoom animations');
      await Promise.all([native.ready, overlay.ready]);
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

      // A final inertial pan can arrive before the SDK commits the new zoom.
      mapPane.style.transform = 'translateX(20px)';
      center = { lng: -20 * 360 / (256 * 2 ** 12), lat: 0 };
      listeners.get('move')?.(target);

      const tileRect = tile.getBoundingClientRect();
      const canvasRect = canvas.getBoundingClientRect();
      const tileScale = new DOMMatrixReadOnly(getComputedStyle(tile).transform).a;
      const canvasScale = canvasRect.width / initialCanvasRect.width;
      // Compare the original tile origin after applying both transforms.
      const expectedX = canvasRect.x + (initialTileRect.x - initialCanvasRect.x) * canvasScale;
      const expectedY = canvasRect.y + (initialTileRect.y - initialCanvasRect.y) * canvasScale;
      const drift = Math.hypot(expectedX - tileRect.x, expectedY - tileRect.y);

      mapPane.classList.remove('tdt-zoom-anim');
      center = target.center;
      zoom = target.zoom;
      listeners.get('move')?.(target);
      return { tileScale, canvasScale, drift, activeAnimations: canvas.getAnimations().length };
    } finally {
      map.destroy();
    }
  }, l7);

  expect(result.tileScale).toBeGreaterThan(1);
  expect(result.tileScale).toBeLessThan(2);
  expect(result.canvasScale).toBeCloseTo(result.tileScale, 4);
  expect(result.drift).toBeLessThan(0.1);
  expect(result.activeAnimations).toBe(0);
});
