import { setImmediate } from 'node:timers/promises';
import { NullDevice } from '@luma.gl/core/test-utils';
import type { Device, RenderPass } from '@luma.gl/core';
import { afterEach, describe, it, expect, vi } from 'vitest';
import { GlobeViewport, WebMercatorViewport } from '../../../../src/engine';
import { RasterTileLayer } from '../../../../src/layer/raster-tile/raster-tile-layer';
import { MockImage } from '../../fixtures';

afterEach(() => vi.unstubAllGlobals());

describe('RasterTileLayer', () => {
  it('空模板构造期报错', () => {
    expect(() => new RasterTileLayer({ data: [] })).toThrow();
  });

  it('visible: false 不参与渲染', () => {
    expect(
      new RasterTileLayer({ data: 'https://a/{z}/{x}/{y}', visible: false }).visible,
    ).toBe(false);
  });

  it('移出视口再返回时复用尚未完成的瓦片请求', () => {
    vi.stubGlobal('Image', MockImage);
    const layer = new RasterTileLayer({ data: 'https://a/{z}/{x}/{y}' });
    let longitude = 0;
    const viewport = {
      zoom: 3, width: 512, height: 512, unproject: () => [longitude, 0],
    } as unknown as WebMercatorViewport;
    const renderPass = {} as RenderPass;
    layer.build({ device: {} as Device, viewport, invalidate: vi.fn() });
    try {
      layer.draw(renderPass, viewport);
      const firstRequest = MockImage.latest;
      const url = firstRequest.src;

      longitude = 160;
      layer.draw(renderPass, viewport);
      const lastRequest = MockImage.latest;
      expect(lastRequest).not.toBe(firstRequest);
      expect(firstRequest.src).toBe(url);

      longitude = 0;
      layer.draw(renderPass, viewport);
      expect(MockImage.latest).toBe(lastRequest);
    } finally {
      layer.destroy();
    }
  });

  it('未加载的子瓦片共享父瓦片纹理，已加载的子瓦片使用自己的纹理', async () => {
    vi.stubGlobal('Image', MockImage);
    const layer = new RasterTileLayer({ data: 'https://a/{z}/{x}/{y}' });
    const device = new NullDevice({});
    const createTexture = vi.spyOn(device, 'createTexture');
    const camera = { longitude: 100, latitude: 35, zoom: 0, bearing: 0, pitch: 0 };
    const world = new WebMercatorViewport(camera, 128, 128);
    const zoomed = new WebMercatorViewport({ ...camera, zoom: 1 }, 128, 128);
    const pass = device.beginRenderPass({});
    try {
      layer.build({ device, viewport: world, invalidate: vi.fn() });
      layer.draw(pass, world);
      expect(MockImage.latest.src).toBe('https://a/0/0/0');
      MockImage.latest.onload?.();
      await setImmediate();
      layer.draw(pass, world);
      const parentTexture = createTexture.mock.results[0].value;

      layer.draw(pass, zoomed);
      expect(MockImage.latest.src).toMatch(/^https:\/\/a\/1\/[01]\/[01]$/);
      expect(createTexture).toHaveBeenCalledOnce();
      expect(parentTexture.destroyed).toBe(false);

      MockImage.latest.onload?.();
      await setImmediate();
      layer.draw(pass, zoomed);
      expect(createTexture).toHaveBeenCalledTimes(2);
      expect(parentTexture.destroyed).toBe(false);
      const childTexture = createTexture.mock.results[1].value;
      const away = new WebMercatorViewport({ ...camera, longitude: -90, latitude: -40, zoom: 3 }, 128, 128);
      layer.draw(pass, away);
      expect(childTexture.destroyed).toBe(true);
      layer.destroy();
      expect(parentTexture.destroyed).toBe(true);
      expect(childTexture.destroyed).toBe(true);
      expect(layer.pick()).toBeNull();
    } finally {
      pass.end();
      layer.destroy();
      device.destroy();
    }
  });

  it('retains the parent texture after the custom loader resolves missing children', async () => {
    const parent = { width: 1, height: 1, pixels: new Uint8Array([255, 0, 0, 255]) };
    const load = vi.fn(async ({ z }: { z: number }) => z === 0 ? parent : null);
    const layer = new RasterTileLayer({ data: load });
    const device = new NullDevice({});
    const textures = vi.spyOn(device, 'createTexture');
    const camera = { longitude: 100, latitude: 35, zoom: 0, bearing: 0, pitch: 0 };
    const world = new WebMercatorViewport(camera, 128, 128);
    const zoomed = new WebMercatorViewport({ ...camera, zoom: 1 }, 128, 128);
    const pass = device.beginRenderPass({});
    try {
      layer.build({ device, viewport: world, invalidate: vi.fn() });
      layer.draw(pass, world);
      await setImmediate();
      layer.draw(pass, world);
      expect(load).toHaveBeenCalledExactlyOnceWith({ z: 0, x: 0, y: 0 }, expect.any(AbortSignal));
      expect(textures).toHaveBeenCalledOnce();

      layer.draw(pass, zoomed);
      await setImmediate();
      expect(load.mock.calls.some(([tile]) => tile.z === 1)).toBe(true);
      const requests = load.mock.calls.length;
      layer.draw(pass, zoomed);
      expect(load).toHaveBeenCalledTimes(requests);
      expect(textures).toHaveBeenCalledOnce();
      expect(textures.mock.results[0].value.destroyed).toBe(false);
    } finally {
      pass.end();
      layer.destroy();
      device.destroy();
    }
  });

  it('warms offscreen flight tiles without aborting their custom loader requests', async () => {
    const load = vi.fn(async (_tile: { z: number }, _signal: AbortSignal) => null);
    const layer = new RasterTileLayer({ data: load });
    const device = new NullDevice({});
    const camera = { longitude: 100, latitude: 30, zoom: 0, bearing: 0, pitch: 0 };
    const world = new WebMercatorViewport(camera, 128, 128);
    const route = new WebMercatorViewport({ ...camera, zoom: 5 }, 128, 128);
    const destination = new WebMercatorViewport({ ...camera, zoom: 9 }, 128, 128);
    const pass = device.beginRenderPass({});
    try {
      layer.build({ device, viewport: world, invalidate: vi.fn() });
      layer.preload([world, route, destination]);
      layer.draw(pass, world);
      layer.draw(pass, world);
      expect(load.mock.calls.map(([tile]) => tile.z)).toEqual(expect.arrayContaining([0, 4, 9]));
      expect(load.mock.calls.every(([, signal]) => !signal.aborted)).toBe(true);
      expect(load).toHaveBeenCalledTimes(8);

      await setImmediate();
      const requests = load.mock.calls.length;
      layer.draw(pass, world);
      expect(load.mock.calls.length).toBeGreaterThan(requests);
    } finally {
      pass.end();
      layer.destroy();
      device.destroy();
    }
  });

  it('skips low zooms and resumes full-resolution requests after a prepared globe flight', async () => {
    const load = vi.fn(async (_tile: { z: number }) => null);
    const layer = new RasterTileLayer({ data: load, minTileZoom: 2 });
    const camera = { longitude: 100, latitude: 30, zoom: 0, bearing: 0, pitch: 0 };
    const world = new GlobeViewport(camera, 128, 128);
    const routeCamera = { ...camera, zoom: 6 };
    const flying = new GlobeViewport(routeCamera, 128, 128, 1, undefined, 0, true);
    const settled = new GlobeViewport(routeCamera, 128, 128);
    const destination = new WebMercatorViewport({ ...camera, zoom: 9 }, 128, 128);
    const pass = {} as RenderPass;
    try {
      layer.build({ device: {} as Device, viewport: world, invalidate: vi.fn() });
      layer.preload([world, flying, destination]);
      layer.draw(pass, world);
      await setImmediate();
      const preparedZooms = load.mock.calls.map(([tile]) => tile.z);
      expect(preparedZooms).toContain(9);
      const corridorZoom = Math.min(...preparedZooms);
      expect(corridorZoom).toBeGreaterThanOrEqual(2);
      expect(corridorZoom).toBeLessThan(9);

      layer.draw(pass, flying);
      await setImmediate();
      expect(load.mock.calls.map(([tile]) => tile.z)).not.toContain(corridorZoom + 1);

      layer.draw(pass, settled);
      expect(load.mock.calls.map(([tile]) => tile.z)).toContain(corridorZoom + 1);
    } finally {
      layer.destroy();
    }
  });

  it('retries a failed destination tile after the backoff while keeping the current view', async () => {
    vi.useFakeTimers({ toFake: ['Date', 'setTimeout', 'clearTimeout'] });
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const failure = new Error('Temporary tile error');
    let failed = false;
    const load = vi.fn(async ({ z }: { z: number }) => {
      if (z === 6 && !failed) {
        failed = true;
        throw failure;
      }
      return null;
    });
    const layer = new RasterTileLayer({ data: load });
    const camera = { longitude: 100, latitude: 30, zoom: 0, bearing: 0, pitch: 0 };
    const world = new WebMercatorViewport(camera, 128, 128);
    const destination = new WebMercatorViewport({ ...camera, zoom: 6 }, 128, 128);
    const invalidate = vi.fn();
    const pass = {} as RenderPass;
    try {
      layer.build({ device: {} as Device, viewport: world, invalidate });
      layer.preload([destination]);
      layer.draw(pass, world);
      await setImmediate();
      expect(warn).toHaveBeenCalledWith('[l7] Raster tile load failed:', expect.stringMatching(/^6\//), failure);
      const [tile] = load.mock.calls.find(([tile]) => tile.z === 6)!;
      const attempts = () => load.mock.calls.filter(([requested]) =>
        JSON.stringify(requested) === JSON.stringify(tile)).length;
      layer.draw(pass, world);
      expect(attempts()).toBe(1);
      layer.draw(pass, destination);
      expect(attempts()).toBe(1);

      invalidate.mockClear();
      vi.advanceTimersByTime(5000);
      expect(invalidate).toHaveBeenCalledOnce();
      layer.draw(pass, world);
      expect(attempts()).toBe(2);
    } finally {
      layer.destroy();
      warn.mockRestore();
      vi.useRealTimers();
    }
  });

  it('销毁时取消瓦片请求，重建后重新加载', async () => {
    vi.stubGlobal('Image', MockImage);
    const layer = new RasterTileLayer({ data: 'https://a/{z}/{x}/{y}' });
    const viewport = {
      zoom: 0,
      width: 512,
      height: 512,
      unproject: () => [0, 0],
    } as unknown as WebMercatorViewport;

    const context = { device: {} as Device, viewport, invalidate: vi.fn() };
    layer.build(context);
    layer.draw({} as RenderPass, viewport);
    expect(MockImage.latest.src).toBe('https://a/0/0/0');

    layer.destroy();
    await Promise.resolve();
    expect(MockImage.latest.src).toBe('');

    layer.build(context);
    layer.draw({} as RenderPass, viewport);
    expect(MockImage.latest.src).toBe('https://a/0/0/0');
    layer.destroy();
  });
});
