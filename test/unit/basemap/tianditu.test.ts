import { afterEach, expect, it, vi } from 'vitest';
import { resolveBasemap } from '../../../src/basemap';
import { TiandituCameraProvider, type TiandituInstance } from '../../../src/basemap/tianditu';
import { getBasemapContainer, isBasemapInstance } from '../../../src/utils/basemap';

afterEach(() => vi.unstubAllGlobals());

function tiandituLike() {
  const container = {} as HTMLElement;
  return {
    getContainer: () => container,
    getCode: () => 'EPSG:900913',
    getCenter: () => ({ lng: 116.391, lat: 39.916 }),
    getZoom: () => 14,
    centerAndZoom: vi.fn<TiandituInstance['centerAndZoom']>(),
    checkResize: vi.fn(),
    addEventListener: vi.fn<TiandituInstance['addEventListener']>(),
    removeEventListener: vi.fn<TiandituInstance['removeEventListener']>(),
  };
}

it('wraps Tianditu instances and factories, synchronizes camera changes and releases its subscriptions', async () => {
  const observe = vi.fn();
  const disconnect = vi.fn();
  const resizeObserver = vi.fn(function (callback: () => void) {
    return { observe, disconnect, callback };
  });
  vi.stubGlobal('ResizeObserver', resizeObserver);
  const basemap = tiandituLike();
  const container = basemap.getContainer();

  expect(isBasemapInstance(basemap)).toBe(true);
  expect(getBasemapContainer(basemap)).toBe(container);
  const direct = await resolveBasemap(container, basemap);
  expect(direct.provider).toBeInstanceOf(TiandituCameraProvider);
  expect(direct.overlayZIndex).toBeGreaterThan(400);
  direct.provider.destroy?.();

  const { instance, provider } = await resolveBasemap(container, async () => basemap);
  expect(instance).toBe(basemap);
  expect(observe).toHaveBeenLastCalledWith(container);
  resizeObserver.mock.calls.at(-1)![0]();
  expect(basemap.checkResize).toHaveBeenCalledOnce();

  const listener = vi.fn();
  provider.onCameraChange(listener);
  expect(basemap.addEventListener).toHaveBeenCalledWith('move', expect.any(Function));
  const move = basemap.addEventListener.mock.calls.filter(([event]) => event === 'move').at(-1)![1];
  move();
  expect(listener).toHaveBeenCalledWith({
    longitude: 116.391, latitude: 39.916, zoom: 13, bearing: 0, pitch: 0,
  });
  provider.setCameraState?.({ longitude: 120, zoom: 11 });
  provider.setCameraState?.({ latitude: 30 });
  provider.setCameraState?.({ pitch: 20, bearing: 10 });
  expect(basemap.centerAndZoom.mock.calls).toEqual([
    [{ lng: 120, lat: 39.916 }, 12],
    [{ lng: 116.391, lat: 30 }, 14],
  ]);

  provider.offCameraChange(listener);
  move();
  expect(listener).toHaveBeenCalledOnce();
  provider.destroy?.();
  expect(disconnect).toHaveBeenCalledTimes(2);
  expect(basemap.removeEventListener.mock.calls).toEqual(basemap.addEventListener.mock.calls);
});

it('rejects the SDK’s geographic projection rather than drawing misaligned overlays', async () => {
  const basemap = { ...tiandituLike(), getCode: () => 'EPSG:4326' };
  await expect(resolveBasemap(basemap.getContainer(), basemap)).rejects.toThrow('EPSG:900913');
  expect(basemap.addEventListener).not.toHaveBeenCalled();
});

it('recovers overlay transforms and camera notifications when a zoom returns to its starting level', () => {
  vi.stubGlobal('ResizeObserver', vi.fn(function () {
    return { observe: vi.fn(), disconnect: vi.fn() };
  }));
  let center = { lng: 116.391, lat: 39.916 };
  let zoom = 14;
  const basemap = {
    ...tiandituLike(),
    getCenter: () => center,
    getZoom: () => zoom,
  };
  const canvas = {
    clientWidth: 400,
    clientHeight: 300,
    style: { transformOrigin: '', transition: '', transform: '', translate: '' },
  } as unknown as HTMLCanvasElement;
  const provider = new TiandituCameraProvider(basemap);
  const listener = vi.fn();
  provider.onCameraChange(listener);
  provider.mountOverlay(canvas);

  const callFor = (name: string) =>
    basemap.addEventListener.mock.calls.find(([event]) => event === name)![1] as (event?: unknown) => void;
  const onGe = callFor('Ge');
  const onMove = callFor('move');
  const onZoomEnd = callFor('zoomend');

  // Ignore no-op Ge events when no zoom transition is active.
  onGe({ center, zoom: 14 });
  expect(canvas.style.transform).toBe('');

  // Start zooming from 14 -> 15, then pan inertia arrives before reversing back to 14.
  onGe({ center, zoom: 15 });
  expect(canvas.style.transform).toContain('scale(2)');
  expect(provider.getCameraState().zoom).toBe(13);

  center = { lng: 116.5, lat: 39.95 };
  onMove();
  expect(canvas.style.translate).not.toBe('');
  expect(listener).not.toHaveBeenCalled();

  onGe({ center, zoom: 14 });
  expect(canvas.style.transform).toContain('scale(1)');

  // Finishing at the original zoom must clear the CSS zoom state and resume camera updates.
  onZoomEnd();
  expect(canvas.style.transition).toBe('');
  expect(canvas.style.transform).toBe('');
  expect(canvas.style.translate).toBe('');
  expect(listener).toHaveBeenCalledTimes(1);

  // Subsequent normal zoom commits on move, and standalone zoomend still emits state.
  onGe({ center, zoom: 15 });
  zoom = 15;
  onMove();
  expect(canvas.style.transform).toBe('');
  expect(listener).toHaveBeenCalledTimes(2);
  expect(provider.getCameraState()).toEqual({
    longitude: 116.5, latitude: 39.95, zoom: 14, bearing: 0, pitch: 0,
  });

  center = { lng: 117, lat: 40 };
  onZoomEnd();
  expect(listener).toHaveBeenCalledTimes(3);
  expect(provider.getCameraState()).toEqual({
    longitude: 117, latitude: 40, zoom: 14, bearing: 0, pitch: 0,
  });

  provider.destroy();
  expect(basemap.removeEventListener.mock.calls).toEqual(basemap.addEventListener.mock.calls);
});
