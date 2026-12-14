import type { RenderPass } from '@luma.gl/core';
import { Model } from '@luma.gl/engine';
import { NullDevice } from '@luma.gl/core/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CartesianViewport, WebMercatorViewport } from '../../../../src/engine';
import type { LayerContext } from '../../../../src/layer';
import { MvtLayer } from '../../../../src/layer/mvt';
import { PointLayer } from '../../../../src/layer/point';
import { PolygonLayer } from '../../../../src/layer/polygon';
import { makeMvtTile } from '../../fixtures/utils';

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe('MvtLayer', () => {
  it.each([
    { style: 'constant', pointRadius: 3 },
    { style: 'data-driven', pointRadius: { field: 'size' } },
  ])('passes canonical XYZ and caches a missing tile with $style styling', async ({ pointRadius }) => {
    const load = vi.fn<(tile: { z: number; x: number; y: number }, signal: AbortSignal) => Promise<null>>()
      .mockResolvedValueOnce(null)
      .mockImplementation(() => new Promise(() => {}));
    const layer = new MvtLayer({ data: load, pointRadius });
    const viewport = new WebMercatorViewport({ longitude: 0, latitude: 0, zoom: 0, bearing: 0, pitch: 0 }, 512, 512);
    const invalidate = vi.fn();
    const context = { device: {} as LayerContext['device'], viewport, invalidate };
    const pass = {} as RenderPass;
    try {
      layer.build(context);
      layer.draw(pass, viewport);
      await vi.waitFor(() => expect(invalidate).toHaveBeenCalledOnce());
      layer.draw(pass, viewport);
      expect(load).toHaveBeenCalledExactlyOnceWith({ z: 0, x: 0, y: 0 }, expect.any(AbortSignal));
      expect(layer.pick([256, 256], viewport)).toBeNull();

      layer.destroy();
      layer.build(context);
      layer.draw(pass, viewport);
      const [, pendingSignal] = load.mock.calls[1];
      layer.destroy();
      expect(pendingSignal.aborted).toBe(true);
    } finally {
      layer.destroy();
    }
  });

  it('销毁后重建时重新请求相同瓦片', () => {
    const fetchTile = vi.fn<typeof fetch>(() => new Promise(() => {}));
    vi.stubGlobal('fetch', fetchTile);
    const layer = new MvtLayer({ data: 'https://tiles/{z}/{x}/{y}.pbf' });
    const viewport = new WebMercatorViewport({ longitude: 0, latitude: 0, zoom: 0, bearing: 0, pitch: 0 }, 512, 512);
    const context = { device: {} as LayerContext['device'], viewport, invalidate: vi.fn() };
    const renderPass = {} as RenderPass;
    const tileUrl = 'https://tiles/0/0/0.pbf';

    layer.build(context);
    layer.draw(renderPass, viewport);
    expect(fetchTile).toHaveBeenCalledTimes(1);
    layer.destroy();
    expect(fetchTile.mock.calls[0][1]?.signal?.aborted).toBe(true);

    layer.build(context);
    layer.draw(renderPass, viewport);
    expect(fetchTile.mock.calls.map(([url]) => url)).toEqual([tileUrl, tileUrl]);
    layer.destroy();
  });

  it.each([false, true])('loads, picks and destroys tile geometry with data-driven styling set to %s', async (dataDriven) => {
    const bytes = makeMvtTile();
    const fetchTile = vi.fn(async () => new Response(Uint8Array.from(bytes).buffer));
    vi.stubGlobal('fetch', fetchTile);
    const device = new NullDevice({});
    const camera = { longitude: 0, latitude: 0, zoom: 0, bearing: 0, pitch: 0 };
    const viewport = new WebMercatorViewport(camera, 512, 512);
    const invalidate = vi.fn();
    const style = vi.fn(() => '#ff0000');
    const layer = new MvtLayer({
      data: 'https://tiles/{z}/{x}/{y}.pbf',
      sourceLayer: ['districts'],
      minTileZoom: 0,
      maxTileZoom: 0,
      pointFill: dataDriven ? style : undefined,
    });
    const draw = (view: WebMercatorViewport) => {
      const pass = device.beginRenderPass({});
      layer.draw(pass, view);
      pass.end();
    };
    try {
      layer.build({ device, viewport, invalidate });
      draw(viewport);
      expect(layer.pick([100, 100], viewport)).toBeNull();
      await vi.waitFor(() => expect(invalidate).toHaveBeenCalledOnce());
      draw(viewport);

      const positions: [number, number][] = [[100, 100], [225, 200], [325, 325]];
      const indexes = positions.map((position) => layer.pick(position, viewport));
      expect(indexes).toEqual([2, 1, 0]);
      expect(style).toHaveBeenCalledTimes(dataDriven ? 2 : 0);
      expect(indexes.map((index) => layer.getFeatureProperties(index!))).toEqual(
        [1, 2, 3].map((id) => ({ id, sourceLayer: 'districts' })),
      );
      expect(layer.getFeatureProperties(4)).toBeNull();
      expect(fetchTile).toHaveBeenCalledOnce();
      layer.destroy();
      expect(layer.pick([100, 100], viewport)).toBeNull();
    } finally {
      layer.destroy();
      device.destroy();
    }
  });
  it('retains the loaded ancestor while zoomed-in tiles are pending', async () => {
    const bytes = Uint8Array.from(makeMvtTile()).buffer;
    vi.stubGlobal('fetch', vi.fn((url: string) => url.includes('/0/0/0.pbf')
      ? Promise.resolve(new Response(bytes))
      : new Promise(() => {})));
    const device = new NullDevice({});
    const coordinate: [number, number] = [-109.6875, 73.22669969306126];
    const camera = { longitude: coordinate[0], latitude: coordinate[1], bearing: 0, pitch: 0 };
    const initial = new WebMercatorViewport({ ...camera, zoom: 0 }, 512, 512);
    const zoomed = new WebMercatorViewport({ ...camera, zoom: 1 }, 512, 512);
    const invalidate = vi.fn();
    const layer = new MvtLayer({ data: 'https://tiles/{z}/{x}/{y}.pbf' });
    const draw = (viewport: WebMercatorViewport) => {
      const pass = device.beginRenderPass({});
      layer.draw(pass, viewport);
      pass.end();
    };
    try {
      layer.build({ device, viewport: initial, invalidate });
      draw(initial);
      await vi.waitFor(() => expect(invalidate).toHaveBeenCalledOnce());
      draw(initial);
      expect(layer.pick(initial.project(coordinate), initial)).not.toBeNull();
      const createBuffer = vi.spyOn(device, 'createBuffer');
      draw(zoomed);
      const index = layer.pick(zoomed.project(coordinate), zoomed);
      expect(index).not.toBeNull();
      expect(layer.getFeatureProperties(index!)).toMatchObject({ id: 1 });
      expect(createBuffer).not.toHaveBeenCalled();
    } finally {
      layer.destroy();
      device.destroy();
    }
  });

  it('retains drawn children during zoom-out until the requested parent is ready', async () => {
    const bytes = Uint8Array.from(makeMvtTile()).buffer;
    const parentUrl = 'https://tiles/0/0/0.pbf';
    const childUrl = 'https://tiles/1/0/0.pbf';
    let loadParent!: (response: Response) => void;
    const parent = new Promise<Response>((resolve) => { loadParent = resolve; });
    vi.stubGlobal('fetch', vi.fn((url: string) => {
      if (url === parentUrl) return parent;
      if (url === childUrl) return Promise.resolve(new Response(bytes));
      return new Promise(() => {});
    }));
    const camera = { longitude: -140, latitude: 79, bearing: 0, pitch: 0 };
    const childView = new WebMercatorViewport({ ...camera, zoom: 1 }, 512, 512);
    const parentView = new WebMercatorViewport({ ...camera, zoom: 0 }, 512, 512);
    const device = new NullDevice({});
    const layer = new MvtLayer({ id: 'districts', data: 'https://tiles/{z}/{x}/{y}.pbf' });
    const invalidate = vi.fn();
    const drawModel = vi.spyOn(Model.prototype, 'draw');
    const pass = device.beginRenderPass({});
    const drawTiles = (viewport: WebMercatorViewport) => {
      drawModel.mockClear();
      layer.draw(pass, viewport);
      return [...new Set((drawModel.mock.contexts as Model[]).map(({ id }) => id.split('-').slice(0, 2).join('-')))];
    };
    try {
      layer.build({ device, viewport: childView, invalidate });
      expect(drawTiles(childView)).toEqual([]);
      await vi.waitFor(() => expect(invalidate).toHaveBeenCalledOnce());
      expect(drawTiles(childView)).toEqual(['districts-1/0/0']);

      expect(drawTiles(parentView)).toEqual(['districts-1/0/0']);
      loadParent(new Response(bytes));
      await vi.waitFor(() => expect(invalidate).toHaveBeenCalledTimes(2));
      expect(drawTiles(parentView)).toEqual(['districts-0/0/0']);
      expect(drawTiles(childView)).toEqual(['districts-0/0/0']);
    } finally {
      drawModel.mockRestore();
      pass.end();
      layer.destroy();
      device.destroy();
    }
  });

  it('reports an HTTP failure for the requested tile without drawing geometry', async () => {
    const fetchTile = vi.fn(async () => new Response(null, { status: 503, statusText: 'Unavailable' }));
    vi.stubGlobal('fetch', fetchTile);
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const device = new NullDevice({});
    const viewport = new WebMercatorViewport({ longitude: 0, latitude: 0, zoom: 0, bearing: 0, pitch: 0 }, 512, 512);
    const layer = new MvtLayer({ data: 'https://tiles/{z}/{x}/{y}.pbf' });
    const pass = device.beginRenderPass({});
    try {
      layer.build({ device, viewport, invalidate: vi.fn() });
      layer.draw(pass, viewport);
      await vi.waitFor(() => expect(warn).toHaveBeenCalledWith(
        '[l7] MVT 瓦片加载失败:', '0/0/0', expect.objectContaining({ message: '503 Unavailable' }),
      ));
      expect(fetchTile).toHaveBeenCalledWith('https://tiles/0/0/0.pbf', { signal: expect.any(AbortSignal) });
      expect(layer.pick([256, 256], viewport)).toBeNull();
    } finally {
      warn.mockRestore();
      pass.end();
      layer.destroy();
      device.destroy();
    }
  });

  it('waits before retrying a failed tile and cancels retries when out of view or destroyed', async () => {
    vi.useFakeTimers();
    const fetchTile = vi.fn(async () => new Response(null, { status: 503, statusText: 'Unavailable' }));
    vi.stubGlobal('fetch', fetchTile);
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const device = new NullDevice({});
    const camera = { longitude: 0, latitude: 0, zoom: 0, bearing: 0, pitch: 0 };
    const activeView = new WebMercatorViewport(camera, 512, 512);
    const inactiveView = new CartesianViewport(camera, 512, 512);
    const invalidate = vi.fn();
    const layer = new MvtLayer({ data: 'https://tiles/{z}/{x}/{y}.pbf', maxTileZoom: 0 });
    const pass = device.beginRenderPass({});
    try {
      layer.build({ device, viewport: activeView, invalidate });
      layer.draw(pass, activeView);
      await vi.advanceTimersByTimeAsync(0);
      expect(fetchTile).toHaveBeenCalledOnce();

      await vi.advanceTimersByTimeAsync(4999);
      layer.draw(pass, activeView);
      layer.draw(pass, activeView);
      expect(fetchTile).toHaveBeenCalledOnce();

      invalidate.mockClear();
      await vi.advanceTimersByTimeAsync(1);
      expect(invalidate).toHaveBeenCalledOnce();

      layer.draw(pass, activeView);
      await vi.advanceTimersByTimeAsync(0);
      expect(fetchTile).toHaveBeenCalledTimes(2);

      // Leaving the visible tile range clears the scheduled retry timer.
      invalidate.mockClear();
      layer.draw(pass, inactiveView);
      await vi.advanceTimersByTimeAsync(5000);
      expect(invalidate).not.toHaveBeenCalled();

      // Re-entering retries immediately, and destroy cancels the new retry timer.
      layer.draw(pass, activeView);
      await vi.advanceTimersByTimeAsync(0);
      expect(fetchTile).toHaveBeenCalledTimes(3);
      invalidate.mockClear();
      layer.destroy();
      await vi.advanceTimersByTimeAsync(5000);
      expect(invalidate).not.toHaveBeenCalled();
    } finally {
      warn.mockRestore();
      pass.end();
      layer.destroy();
      device.destroy();
    }
  });

  it('releases tile geometry if building a subsequent child fails', async () => {
    const bytes = Uint8Array.from(makeMvtTile()).buffer;
    vi.stubGlobal('fetch', vi.fn(async () => new Response(bytes)));
    const device = new NullDevice({});
    const viewport = new WebMercatorViewport({ longitude: 0, latitude: 0, zoom: 0, bearing: 0, pitch: 0 }, 512, 512);
    const invalidate = vi.fn();
    const layer = new MvtLayer({ data: 'https://tiles/{z}/{x}/{y}.pbf', sourceLayer: 'districts' });
    const pointBuild = vi.spyOn(PointLayer.prototype, 'build').mockImplementationOnce(() => {
      throw new Error('point build failed');
    });
    const polygonDestroy = vi.spyOn(PolygonLayer.prototype, 'destroy');
    const pass = device.beginRenderPass({});
    try {
      layer.build({ device, viewport, invalidate });
      layer.draw(pass, viewport);
      await vi.waitFor(() => expect(invalidate).toHaveBeenCalledOnce());
      expect(() => layer.draw(pass, viewport)).toThrow('point build failed');
      expect(polygonDestroy).toHaveBeenCalled();

      layer.draw(pass, viewport);
      expect(layer.pick([100, 100], viewport)).not.toBeNull();
    } finally {
      pointBuild.mockRestore();
      polygonDestroy.mockRestore();
      pass.end();
      layer.destroy();
      device.destroy();
    }
  });
});
