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

  // Start zooming from 14 -> 15, then pan inertia (+20px right) arrives before reversing back to 14.
  onGe({ center, zoom: 15 });
  expect(canvas.style.transform).toContain('scale(2)');
  expect(provider.getCameraState().zoom).toBe(13);

  center = { lng: center.lng - 20 * 360 / (256 * 2 ** 14), lat: center.lat };
  onMove();
  const [translateX, translateY] = canvas.style.translate.split(' ').map(Number.parseFloat);
  expect(translateX).toBeCloseTo(20, 4);
  expect(translateY).toBeCloseTo(0, 4);
  expect(listener).not.toHaveBeenCalled();

  // Reversing to zoom 14 at a shifted target still deducts the active CSS translate.
  const shiftedCenter = { lng: center.lng + 10 * 360 / (256 * 2 ** 14), lat: center.lat };
  onGe({ center: shiftedCenter, zoom: 14 });
  const match = /translate3d\(([-.\d]+)px, ([-.\d]+)px, 0\) scale\(([-.\d]+)\)/.exec(canvas.style.transform);
  expect(match).not.toBeNull();
  expect(Number(match![1]) + translateX).toBeCloseTo(10, 4);
  expect(Number(match![2]) + translateY).toBeCloseTo(0, 4);
  expect(Number(match![3])).toBeCloseTo(1, 6);

  // Returning to the panned center at zoom 14 restores 'none' so CSS transition reversing matches the basemap.
  onGe({ center, zoom: 14 });
  expect(canvas.style.transform).toBe('none');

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
    longitude: center.lng, latitude: center.lat, zoom: 14, bearing: 0, pitch: 0,
  });

  center = { lng: 117, lat: 40 };
  onZoomEnd();
  expect(listener).toHaveBeenCalledTimes(3);
  expect(provider.getCameraState()).toEqual({
    longitude: 117, latitude: 40, zoom: 14, bearing: 0, pitch: 0,
  });

  // Destroying mid-zoom must clear all active zoom CSS properties.
  onGe({ center, zoom: 16 });
  center = { lng: 117.01, lat: 40.01 };
  onMove();
  expect(canvas.style.transition).not.toBe('');
  expect(canvas.style.transform).not.toBe('');
  expect(canvas.style.translate).not.toBe('');
  provider.destroy();
  expect(canvas.style.transition).toBe('');
  expect(canvas.style.transform).toBe('');
  expect(canvas.style.translate).toBe('');
  expect(basemap.removeEventListener.mock.calls).toEqual(basemap.addEventListener.mock.calls);
});
