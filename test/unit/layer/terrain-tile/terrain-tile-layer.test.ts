import { setImmediate } from 'node:timers/promises';
import { NullDevice } from '@luma.gl/core/test-utils';
import { Model } from '@luma.gl/engine';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { GlobeViewport, CartesianViewport, WebMercatorViewport } from '../../../../src/engine';
import { TerrainTileLayer } from '../../../../src/layer/terrain-tile';
import { loadImage } from '../../../../src/layer/utils';
import { ResourceTracker } from '../../../../src/layer/utils/resource-tracker';
import { createTerrainModel } from '../../../../src/layer/utils/terrain-model';

vi.mock('../../../../src/layer/utils', async (importOriginal) => ({
  ...await importOriginal<typeof import('../../../../src/layer/utils')>(),
  loadImage: vi.fn(),
}));

vi.mock('../../../../src/layer/utils/terrain-model', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../../../src/layer/utils/terrain-model')>();
  return { ...actual, createTerrainModel: vi.fn(actual.createTerrainModel) };
});

describe('TerrainTileLayer', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
    vi.resetAllMocks();
  });

  it.each([
    { projection: 'Mercator', withImagery: false, centerOnTerrain: false },
    { projection: 'Mercator', withImagery: true, centerOnTerrain: true },
    { projection: 'Globe', withImagery: true, centerOnTerrain: false },
  ])('loads, draws and queries a Terrarium tile in $projection (imagery: $withImagery, centered: $centerOnTerrain)', async ({
    projection, withImagery, centerOnTerrain,
  }) => {
    const device = new NullDevice({});
    const layer = new TerrainTileLayer({
      data: '/dem/{z}/{x}/{y}.png',
      image: withImagery ? '/imagery/{z}/{y}/{x}.png' : undefined,
      centerOnTerrain,
      elevationScale: 2,
      maxTileZoom: 0,
    });
    const camera = { longitude: 7, latitude: 46, zoom: 1, bearing: 0, pitch: 30 };
    const globe = new GlobeViewport(camera, 400, 300, 2);
    const mercator = new WebMercatorViewport(camera, 400, 300, 2);
    const view = projection === 'Globe' ? globe : mercator;
    const dem = { width: 2, height: 2, naturalWidth: 2, naturalHeight: 2 } as HTMLImageElement;
    const pixels = new Uint8ClampedArray([128, 42, 0, 255, 128, 42, 0, 255, 128, 42, 0, 255, 128, 42, 0, 255]);
    const canvasContext = {
      canvas: { width: 0, height: 0 },
      clearRect: vi.fn(),
      drawImage: vi.fn(),
      getImageData: vi.fn(() => ({ width: 2, height: 2, data: pixels })),
    };
    vi.mocked(loadImage).mockResolvedValue(dem);
    vi.stubGlobal('document', { createElement: () => ({ getContext: () => canvasContext }) });
    const requestFrame = vi.fn<typeof requestAnimationFrame>().mockReturnValue(1);
    vi.stubGlobal('requestAnimationFrame', requestFrame);
    vi.stubGlobal('cancelAnimationFrame', vi.fn());
    const invalidate = vi.fn();
    const pass = device.beginRenderPass({});
    try {
      layer.draw(pass, view);
      expect(loadImage).not.toHaveBeenCalled();
      layer.build({ device, viewport: view, invalidate });
      layer.draw(pass, view);
      expect(layer.queryElevation([7, 46])).toBeNull();
      expect(layer.projectOnTerrain([7, 46])).toBeNull();
      await setImmediate();
      expect(vi.mocked(loadImage).mock.calls.map(([url]) => url)).toEqual(
        withImagery ? ['/dem/0/0/0.png', '/imagery/0/0/0.png'] : ['/dem/0/0/0.png'],
      );
      expect(canvasContext.drawImage).toHaveBeenCalledWith(dem, 0, 0);
      expect(invalidate).toHaveBeenCalled();
      layer.draw(pass, view);
      expect(requestFrame).toHaveBeenCalledOnce();
      requestFrame.mock.calls[0][0](0);
      layer.draw(pass, view);
      expect(layer.queryElevation([7, 46])).toBeCloseTo(42);
      expect(layer.queryElevation([367, 46])).toBeCloseTo(42);
      const raised = view.project([7, 46], centerOnTerrain ? 3 : 87).map((pixel) => pixel / view.dpr);
      expect(layer.projectOnTerrain([7, 46], 3)).toEqual(view === mercator ? raised : null);
      invalidate.mockClear();
      layer.setElevationScale(0);
      layer.draw(pass, view);
      layer.setElevationScale(0);
      expect(invalidate).toHaveBeenCalledOnce();
      expect(layer.queryElevation([7, 46])).toBeCloseTo(42);
      const flat = mercator.project([7, 46]).map((pixel) => pixel / mercator.dpr);
      expect(layer.projectOnTerrain([7, 46])).toEqual(view === mercator ? flat : null);
      expect(layer.pick()).toBeNull();

      const requests = vi.mocked(loadImage).mock.calls.length;
      layer.draw(pass, projection === 'Globe' ? mercator : globe);
      expect(loadImage).toHaveBeenCalledTimes(requests);
      expect(layer.projectOnTerrain([7, 46])).toEqual(view === globe ? flat : null);
      layer.draw(pass, view);
      expect(layer.queryElevation([7, 46])).toBeCloseTo(42);
    } finally {
      pass.end();
      layer.destroy();
      device.destroy();
    }
    expect(layer.queryElevation([7, 46])).toBeNull();
    expect(layer.projectOnTerrain([7, 46])).toBeNull();
  });

  it('draws loaded ancestors as depth-free underlays while finer tiles load', async () => {
    const device = new NullDevice({});
    const pass = device.beginRenderPass({});
    const view = new WebMercatorViewport({ longitude: 7, latitude: 46, zoom: 1, bearing: 0, pitch: 0 }, 400, 300, 1);
    const layer = new TerrainTileLayer({ data: '/dem/{z}/{x}/{y}.png', maxTileZoom: 2 });
    const dem = { width: 2, height: 2, naturalWidth: 2, naturalHeight: 2 } as HTMLImageElement;
    const pixels = new Uint8ClampedArray([128, 42, 0, 255, 128, 42, 0, 255, 128, 42, 0, 255, 128, 42, 0, 255]);
    const canvasContext = {
      canvas: { width: 0, height: 0 },
      clearRect: vi.fn(),
      drawImage: vi.fn(),
      getImageData: vi.fn(() => ({ width: 2, height: 2, data: pixels })),
    };
    let detailLoads = 0;
    vi.mocked(loadImage).mockImplementation((url) => {
      if (Number(url.split('/')[2]) === 2 && detailLoads++ > 0) return new Promise(() => {});
      return Promise.resolve(dem);
    });
    vi.stubGlobal('document', { createElement: () => ({ getContext: () => canvasContext }) });
    const requestFrame = vi.fn<typeof requestAnimationFrame>().mockReturnValue(1);
    vi.stubGlobal('requestAnimationFrame', requestFrame);
    vi.stubGlobal('cancelAnimationFrame', vi.fn());
    try {
      layer.build({ device, viewport: view, invalidate: vi.fn() });
      layer.draw(pass, view);
      await setImmediate();
      for (let frame = 0; frame < 2; frame++) {
        layer.draw(pass, view);
        requestFrame.mock.calls.at(-1)?.[0](0);
      }
      const draw = vi.spyOn(Model.prototype, 'draw');
      try {
        layer.draw(pass, view);
        expect(draw.mock.calls.some(([, options]) =>
          options?.pipelineParameters?.depthWriteEnabled === false)).toBe(true);
      } finally {
        draw.mockRestore();
      }
    } finally {
      layer.destroy();
      pass.end();
      device.destroy();
    }
  });

  it('aborts both requests when a terrain tile is removed mid-load', async () => {
    const device = new NullDevice({});
    const pass = device.beginRenderPass({});
    const view = new WebMercatorViewport({ longitude: 7, latitude: 46, zoom: 1, bearing: 0, pitch: 0 }, 400, 300);
    const layer = new TerrainTileLayer({ data: '/dem/{z}/{x}/{y}', image: '/image/{z}/{x}/{y}', maxTileZoom: 0 });
    const aborted = vi.fn();
    const invalidate = vi.fn();
    vi.mocked(loadImage).mockImplementation((url, signal) => new Promise((_, reject) => {
      signal!.addEventListener('abort', () => {
        aborted(url);
        reject(signal!.reason);
      }, { once: true });
    }));
    try {
      layer.build({ device, viewport: view, invalidate });
      layer.draw(pass, view);
      expect(loadImage).toHaveBeenCalledTimes(2);
      layer.destroy();
      await setImmediate();
      expect(aborted.mock.calls).toEqual([['/dem/0/0/0'], ['/image/0/0/0']]);
      expect(invalidate).not.toHaveBeenCalled();
    } finally {
      layer.destroy();
      pass.end();
      device.destroy();
    }
  });

  it('requests coarse terrain along a flight and adds detailed tiles after landing', () => {
    const device = new NullDevice({});
    const pass = device.beginRenderPass({});
    const camera = { longitude: 7, latitude: 46, zoom: 7, bearing: 0, pitch: 0 };
    const flat = new WebMercatorViewport(camera, 400, 300, 1);
    const flying = new GlobeViewport(camera, 400, 300, 1, flat, 0.25, true);
    const layer = new TerrainTileLayer({ data: '/dem/{z}/{x}/{y}.png' });
    vi.mocked(loadImage).mockImplementation(() => new Promise(() => {}));
    const requestedLevels = () => vi.mocked(loadImage).mock.calls.map(([url]) => Number(url.split('/')[2]));
    try {
      layer.build({ device, viewport: flying, invalidate: vi.fn() });
      layer.draw(pass, flying);
      const coarse = Math.max(...requestedLevels());
      expect(requestedLevels()[0]).toBe(0);
      expect(coarse).toBeGreaterThan(0);

      layer.draw(pass, flat);
      expect(Math.max(...requestedLevels())).toBeGreaterThan(coarse);
    } finally {
      layer.destroy();
      pass.end();
      device.destroy();
    }
  });

  it('clears pending retries when tiles leave the view and on destroy', async () => {
    vi.useFakeTimers();
    const device = new NullDevice({});
    const pass = device.beginRenderPass({});
    const camera = { longitude: 7, latitude: 46, bearing: 0, pitch: 0 };
    const near = new WebMercatorViewport({ ...camera, zoom: 2 }, 400, 300);
    const far = new WebMercatorViewport({ ...camera, longitude: -100, zoom: 2 }, 400, 300);
    const layer = new TerrainTileLayer({ data: '/dem/{z}/{x}/{y}.png' });
    const invalidate = vi.fn();
    vi.mocked(loadImage).mockRejectedValue(new Error('DEM unavailable'));
    try {
      layer.build({ device, viewport: near, invalidate });
      layer.draw(pass, near);
      await vi.advanceTimersByTimeAsync(0);
      expect(loadImage).toHaveBeenCalled();

      // 切换视口：仍被请求的祖先瓦片保留重试，离开视野的瓦片清理重试。
      vi.mocked(loadImage).mockClear();
      layer.draw(pass, far);
      await vi.advanceTimersByTimeAsync(0);
      const retriedUrls = vi.mocked(loadImage).mock.calls.map(([url]) => url);
      expect(retriedUrls).not.toContain('/dem/0/0/0.png');
      expect(retriedUrls.length).toBeGreaterThan(0);

      invalidate.mockClear();
      layer.destroy();
      await vi.advanceTimersByTimeAsync(5000);
      expect(invalidate).not.toHaveBeenCalled();
    } finally {
      layer.destroy();
      pass.end();
      device.destroy();
    }
  });

  it('releases resources and rethrows when terrain model creation fails', async () => {
    const device = new NullDevice({});
    const pass = device.beginRenderPass({});
    const view = new WebMercatorViewport({ longitude: 7, latitude: 46, zoom: 1, bearing: 0, pitch: 0 }, 400, 300);
    const layer = new TerrainTileLayer({ data: '/dem/{z}/{x}/{y}.png', maxTileZoom: 0 });
    const dem = { width: 2, height: 2, naturalWidth: 2, naturalHeight: 2 } as HTMLImageElement;
    const pixels = new Uint8ClampedArray([128, 42, 0, 255, 128, 42, 0, 255, 128, 42, 0, 255, 128, 42, 0, 255]);
    const canvasContext = {
      canvas: { width: 0, height: 0 },
      clearRect: vi.fn(),
      drawImage: vi.fn(),
      getImageData: vi.fn(() => ({ width: 2, height: 2, data: pixels })),
    };
    vi.mocked(loadImage).mockResolvedValue(dem);
    vi.stubGlobal('document', { createElement: () => ({ getContext: () => canvasContext }) });
    const requestFrame = vi.fn<typeof requestAnimationFrame>().mockReturnValue(1);
    vi.stubGlobal('requestAnimationFrame', requestFrame);
    vi.stubGlobal('cancelAnimationFrame', vi.fn());
    vi.mocked(createTerrainModel).mockImplementationOnce(() => {
      throw new Error('model failed');
    });
    const destroyResources = vi.spyOn(ResourceTracker.prototype, 'destroy');
    try {
      layer.build({ device, viewport: view, invalidate: vi.fn() });
      layer.draw(pass, view);
      await setImmediate();
      layer.draw(pass, view);
      expect(requestFrame).toHaveBeenCalledOnce();
      expect(() => requestFrame.mock.calls[0][0](0)).toThrow('model failed');
      expect(destroyResources).toHaveBeenCalled();
      expect(layer.queryElevation([7, 46])).toBeNull();
    } finally {
      destroyResources.mockRestore();
      pass.end();
      layer.destroy();
      device.destroy();
    }
  });

  it('evicts offscreen terrain models once the model limit is exceeded', async () => {
    const device = new NullDevice({});
    const pass = device.beginRenderPass({});
    const layer = new TerrainTileLayer({ data: '/dem/{z}/{x}/{y}.png', maxTileZoom: 8 });
    const dem = { width: 2, height: 2, naturalWidth: 2, naturalHeight: 2 } as HTMLImageElement;
    const pixels = new Uint8ClampedArray([128, 42, 0, 255, 128, 42, 0, 255, 128, 42, 0, 255, 128, 42, 0, 255]);
    const canvasContext = {
      canvas: { width: 0, height: 0 },
      clearRect: vi.fn(),
      drawImage: vi.fn(),
      getImageData: vi.fn(() => ({ width: 2, height: 2, data: pixels })),
    };
    vi.mocked(loadImage).mockResolvedValue(dem);
    vi.stubGlobal('document', { createElement: () => ({ getContext: () => canvasContext }) });
    const requestFrame = vi.fn<typeof requestAnimationFrame>().mockReturnValue(1);
    vi.stubGlobal('requestAnimationFrame', requestFrame);
    vi.stubGlobal('cancelAnimationFrame', vi.fn());
    const destroyResources = vi.spyOn(ResourceTracker.prototype, 'destroy');
    const invalidate = vi.fn();
    try {
      const flush = async (view: WebMercatorViewport) => {
        layer.draw(pass, view);
        for (let frame = 0; frame < 40; frame++) {
          await setImmediate();
          requestFrame.mockClear();
          layer.draw(pass, view);
          const calls = requestFrame.mock.calls;
          if (calls.length === 0) return;
          calls[calls.length - 1][0](0);
        }
      };
      // 在同一 z2 区域内逐格平移，模型累积超过 MAX_MODELS 后驱逐旧瓦片；
      // 根瓦片始终留在请求集合中，驱逐循环会跳过受保护模型。
      layer.build({ device, viewport: new WebMercatorViewport(
        { longitude: -170, latitude: 40, zoom: 8, bearing: 0, pitch: 0 }, 400, 300,
      ), invalidate });
      for (let step = 0; step < 80 && destroyResources.mock.calls.length === 0; step++) {
        await flush(new WebMercatorViewport(
          { longitude: -170 + step, latitude: 40, zoom: 8, bearing: 0, pitch: 0 }, 400, 300,
        ));
      }
      expect(destroyResources).toHaveBeenCalled();
    } finally {
      destroyResources.mockRestore();
      pass.end();
      layer.destroy();
      device.destroy();
    }
  });

  it('waits before retrying a failed tile and cancels the retry on destroy', async () => {
    vi.useFakeTimers();
    const device = new NullDevice({});
    const pass = device.beginRenderPass({});
    const view = new WebMercatorViewport({ longitude: 7, latitude: 46, zoom: 1, bearing: 0, pitch: 0 }, 400, 300);
    const layer = new TerrainTileLayer({ data: '/dem/{z}/{x}/{y}.png', maxTileZoom: 0 });
    const invalidate = vi.fn();
    vi.mocked(loadImage).mockRejectedValue(new Error('DEM unavailable'));
    try {
      layer.build({ device, viewport: view, invalidate });
      layer.draw(pass, view);
      await vi.advanceTimersByTimeAsync(4999);
      layer.draw(pass, view);
      expect(loadImage).toHaveBeenCalledOnce();
      invalidate.mockClear();
      await vi.advanceTimersByTimeAsync(1);
      expect(invalidate).toHaveBeenCalledOnce();
      layer.draw(pass, view);
      expect(loadImage).toHaveBeenCalledTimes(2);
      await vi.advanceTimersByTimeAsync(0);
      invalidate.mockClear();
      const cartesian = new CartesianViewport({
        longitude: 7, latitude: 46, zoom: 1, bearing: 0, pitch: 0,
      }, 400, 300, 1);
      layer.draw(pass, cartesian);
      await vi.advanceTimersByTimeAsync(5000);
      expect(invalidate).not.toHaveBeenCalled();
    } finally {
      layer.destroy();
      pass.end();
      device.destroy();
    }
    await vi.advanceTimersByTimeAsync(5000);
    expect(invalidate).not.toHaveBeenCalled();
  });
});
