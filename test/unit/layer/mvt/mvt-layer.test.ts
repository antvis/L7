import type { RenderPass } from '@luma.gl/core';
import { Model } from '@luma.gl/engine';
import { NullDevice } from '@luma.gl/core/test-utils';
import { VectorTileFeature } from '@mapbox/vector-tile';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { WebMercatorViewport } from '../../../../src/engine';
import type { FeatureHighlight, LayerContext } from '../../../../src/layer';
import type { ColorValue } from '../../../../src/layer';
import { MvtLayer } from '../../../../src/layer/mvt';
import { PointLayer } from '../../../../src/layer/point';
import { PolygonLayer } from '../../../../src/layer/polygon';
import type { FeatureId, TileLoader } from '../../../../src/source';
import { makeMvtTile } from '../../fixtures/utils';

afterEach(() => vi.unstubAllGlobals());

describe('MvtLayer', () => {
  it.each([
    { style: 'constant', pointRadius: 3 },
    { style: 'data-driven', pointRadius: { field: 'size' } },
  ])('passes canonical XYZ and caches a missing tile with $style styling', async ({ pointRadius }) => {
    const load = vi.fn<(tile: { z: number; x: number; y: number }, signal: AbortSignal) => Promise<null>>()
      .mockResolvedValueOnce(null)
      .mockImplementation(() => new Promise(() => {}));
    const layer = new MvtLayer({ data: { tiles: load }, point: { radius: pointRadius } });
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
    const layer = new MvtLayer({ data: { tiles: 'https://tiles/{z}/{x}/{y}.pbf' } });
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

  it('shares a request and decode while keeping each layer filter and style independent', async () => {
    const bytes = makeMvtTile({ includeCodes: true });
    const load = vi.fn(async () => bytes);
    const data = { tiles: load };
    const first = new MvtLayer({
      id: 'casing', data, sourceLayer: 'districts', line: { strokeWidth: 7 },
      filter: (properties) => properties.code === undefined,
    });
    const second = new MvtLayer({ id: 'inner', data, sourceLayer: 'districts', line: { strokeWidth: 3 } });
    const error = new Error('filter failed');
    const bad = new MvtLayer({ id: 'bad', data, filter: () => { throw error; } });
    const device = new NullDevice({});
    const viewport = new WebMercatorViewport({ longitude: 0, latitude: 0, zoom: 0, bearing: 0, pitch: 0 }, 512, 512);
    const invalidations = [vi.fn(), vi.fn()];
    const decode = vi.spyOn(VectorTileFeature.prototype, 'toGeoJSON');
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const pass = device.beginRenderPass({});
    try {
      for (const [index, layer] of [first, second].entries()) {
        layer.build({ device, viewport, invalidate: invalidations[index] });
        layer.draw(pass, viewport);
      }
      await vi.waitFor(() => {
        for (const invalidate of invalidations) expect(invalidate).toHaveBeenCalledOnce();
      });
      bad.build({ device, viewport, invalidate: vi.fn() });
      bad.draw(pass, viewport);
      expect(warn).toHaveBeenCalledWith('[l7] MVT tile feature selection failed:', 'bad', '0/0/0', error);
      first.draw(pass, viewport);
      expect(decode).toHaveBeenCalledTimes(2);
      second.draw(pass, viewport);
      expect(load).toHaveBeenCalledOnce();
      expect(decode).toHaveBeenCalledTimes(3);
      expect(first.pick([225, 200], viewport)).not.toBeNull();
      expect(second.pick([225, 200], viewport)).not.toBeNull();
      expect(first.pick([325, 325], viewport)).toBeNull();
      expect(second.pick([325, 325], viewport)).not.toBeNull();

      first.destroy();
      second.draw(pass, viewport);
      expect(second.pick([325, 325], viewport)).not.toBeNull();
      expect(load).toHaveBeenCalledOnce();
    } finally {
      warn.mockRestore();
      decode.mockRestore();
      pass.end();
      bad.destroy();
      first.destroy();
      second.destroy();
      device.destroy();
    }
  });

  it('does not abort an in-flight tile until all interested layers release it', () => {
    const load = vi.fn<TileLoader<Uint8Array>>(() => new Promise(() => {}));
    const data = { tiles: load };
    const first = new MvtLayer({ data });
    const second = new MvtLayer({ data });
    const viewport = new WebMercatorViewport({ longitude: 0, latitude: 0, zoom: 0, bearing: 0, pitch: 0 }, 512, 512);
    const context = { device: {} as LayerContext['device'], viewport, invalidate: vi.fn() };
    try {
      for (const layer of [first, second]) {
        layer.build(context);
        layer.draw({} as RenderPass, viewport);
      }
      expect(load).toHaveBeenCalledOnce();
      const signal = load.mock.calls[0][1];
      first.releaseVisibleTiles();
      first.destroy();
      expect(signal.aborted).toBe(false);
      second.destroy();
      expect(signal.aborted).toBe(true);
    } finally {
      first.destroy();
      second.destroy();
    }
  });

  it.each([false, true])('draws reloaded tiles after hiding a layer with data-driven style %s', async (dataDriven) => {
    const load = vi.fn<TileLoader<Uint8Array>>().mockResolvedValueOnce(makeMvtTile()).mockResolvedValue(null);
    const data = { tiles: load, maxCacheSize: 0 };
    const first = new MvtLayer({ data, pickable: true, point: dataDriven ? { radius: () => 3 } : undefined });
    const second = new MvtLayer({ data, pickable: true });
    const device = new NullDevice({});
    const viewport = new WebMercatorViewport({ longitude: 0, latitude: 0, zoom: 0, bearing: 0, pitch: 0 }, 512, 512);
    const invalidate = vi.fn();
    const pass = device.beginRenderPass({});
    try {
      for (const layer of [first, second]) layer.build({ device, viewport, invalidate });
      first.draw(pass, viewport);
      await vi.waitFor(() => expect(invalidate).toHaveBeenCalledTimes(2));
      first.draw(pass, viewport);
      expect(first.pick([225, 200], viewport)).not.toBeNull();

      first.releaseVisibleTiles();
      second.draw(pass, viewport);
      await vi.waitFor(() => expect(invalidate).toHaveBeenCalledTimes(4));
      second.draw(pass, viewport);
      first.draw(pass, viewport);
      expect(load).toHaveBeenCalledTimes(2);
      expect(first.pick([225, 200], viewport)).toBeNull();
    } finally {
      pass.end();
      first.destroy();
      second.destroy();
      device.destroy();
    }
  });

  it.each([false, true])('loads, picks and destroys tile geometry with data-driven styling set to %s', async (dataDriven) => {
    const bytes = makeMvtTile();
    const fetchTile = vi.fn(async () => new Response(Uint8Array.from(bytes).buffer));
    vi.stubGlobal('fetch', fetchTile);
    const device = new NullDevice({});
    const camera = { longitude: 0, latitude: 0, zoom: 0, bearing: 0, pitch: 0 };
    const viewport = new WebMercatorViewport(camera, 512, 512);
    const invalidate = vi.fn();
    const style = vi.fn((): ColorValue => '#ff0000');
    const layer = new MvtLayer({
      data: { tiles: 'https://tiles/{z}/{x}/{y}.pbf', minTileZoom: 0, maxTileZoom: 1 },
      sourceLayer: ['districts'],
      point: dataDriven ? { fill: style } : undefined,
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
      const pointId = layer.getFeatureId(indexes[0]!);
      expect(pointId).toBe(JSON.stringify(['districts', 0, 0, 0, 1]));
      expect(layer.getFeatureId(layer.pick([150, 100], viewport)!)).toBe(pointId);

      expect(indexes.map((index) => layer.getFeatureProperties(index!))).toEqual(
        [1, 2, 3].map((id) => ({ id, sourceLayer: 'districts' })),
      );
      expect(layer.getFeatureProperties(4)).toBeNull();
      expect(fetchTile).toHaveBeenCalledOnce();

      layer.setFeatureStates(new Map([[pointId!, { visible: false, fill: '#00ff00' }]]));
      expect(layer.pick([100, 100], viewport)).toBeNull();
      expect(layer.pick([150, 100], viewport)).toBeNull();
      const zoomed = new WebMercatorViewport({ ...camera, zoom: 1 }, 512, 512);
      draw(zoomed);
      const tileCount = fetchTile.mock.calls.length;
      expect(tileCount).toBeGreaterThan(1);
      await vi.waitFor(() => expect(invalidate.mock.calls.length).toBeGreaterThanOrEqual(tileCount + 1));
      draw(zoomed);
      const zoomedPoint: [number, number] = [356, 356];
      const zoomedIndex = layer.pick(zoomedPoint, zoomed);
      expect(zoomedIndex).not.toBeNull();
      expect(layer.getFeatureId(zoomedIndex!)).not.toBe(pointId);
      layer.setFeatureStates(new Map([[pointId!, null]]));

      layer.setFeatureStates(new Map([[pointId!, { visible: false }]]));
      draw(viewport);
      expect(layer.pick([100, 100], viewport)).toBeNull();
      layer.setFeatureStates(new Map([[pointId!, null]]));
      expect(layer.getFeatureId(layer.pick([100, 100], viewport)!)).toBe(pointId);

      layer.destroy();
      expect(layer.pick([100, 100], viewport)).toBeNull();
    } finally {
      layer.destroy();
      device.destroy();
    }
  });
  it('applies saved highlights when a tile arrives and clears them by promoted ID', async () => {
    const id = JSON.stringify(['districts', 'area-code']);
    const bytes = makeMvtTile({ includeCodes: true });
    const layer = new MvtLayer({ data: { tiles: async () => bytes, promoteId: 'code' }, polygon: { strokeWidth: 2 } });
    const device = new NullDevice({});
    const viewport = new WebMercatorViewport({ longitude: 0, latitude: 0, zoom: 0, bearing: 0, pitch: 0 }, 512, 512);
    const invalidate = vi.fn();
    const highlights = vi.spyOn(PolygonLayer.prototype, 'setFeatureHighlights');
    const pass = device.beginRenderPass({});
    try {
      const fill: [number, number, number, number] = [1, 0, 0, 1];
      const stroke: [number, number, number, number] = [1, 1, 0, 1];
      layer.setFeatureHighlights(new Map<FeatureId, FeatureHighlight>([[id, { fill, stroke }], [0, { fill, stroke }]]));
      fill[0] = 0;
      stroke[0] = 0;

      layer.build({ device, viewport, invalidate });
      layer.draw(pass, viewport);
      await vi.waitFor(() => expect(invalidate).toHaveBeenCalledOnce());
      layer.draw(pass, viewport);
      const index = layer.pick([325, 325], viewport);
      expect(index).not.toBeNull();
      expect(layer.getFeatureId(index!)).toBe(id);
      expect(layer.getFeatureId(99)).toBeUndefined();
      expect(highlights).toHaveBeenCalledExactlyOnceWith(new Map([
        [id, { fill: [1, 0, 0, 1], stroke: [1, 1, 0, 1] }],
      ]));

      layer.setFeatureHighlights(new Map([[id, null]]));
      expect(highlights).toHaveBeenLastCalledWith(new Map([[id, null]]));
    } finally {
      highlights.mockRestore();
      pass.end();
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
    const layer = new MvtLayer({ data: { tiles: 'https://tiles/{z}/{x}/{y}.pbf' } });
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
    const layer = new MvtLayer({ id: 'districts', data: { tiles: 'https://tiles/{z}/{x}/{y}.pbf' } });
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
    const layer = new MvtLayer({ data: { tiles: 'https://tiles/{z}/{x}/{y}.pbf' } });
    const pass = device.beginRenderPass({});
    try {
      layer.build({ device, viewport, invalidate: vi.fn() });
      layer.draw(pass, viewport);
      await vi.waitFor(() => expect(warn).toHaveBeenCalledWith(
        '[l7] MVT tile load failed:', '0/0/0', expect.objectContaining({ message: '[l7] HTTP 503 Unavailable' }),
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

  it('does nothing when drawn before build', () => {
    const fetchTile = vi.fn();
    vi.stubGlobal('fetch', fetchTile);
    const viewport = new WebMercatorViewport({ longitude: 0, latitude: 0, zoom: 0, bearing: 0, pitch: 0 }, 512, 512);
    const layer = new MvtLayer({ data: { tiles: 'https://tiles/{z}/{x}/{y}.pbf' } });
    try {
      layer.draw({} as RenderPass, viewport);
      expect(fetchTile).not.toHaveBeenCalled();
    } finally {
      layer.destroy();
    }
  });

  it('keeps children for tiles that remain visible while other tiles arrive', async () => {
    const bytes = Uint8Array.from(makeMvtTile()).buffer;
    let release!: () => void;
    const gate = new Promise<void>((resolve) => { release = resolve; });
    let resolved = 0;
    const fetchTile = vi.fn(async () => {
      if (resolved === 0) {
        resolved += 1;
        return new Response(bytes);
      }
      await gate;
      resolved += 1;
      return new Response(bytes);
    });
    vi.stubGlobal('fetch', fetchTile);
    const device = new NullDevice({});
    const viewport = new WebMercatorViewport({ longitude: 0, latitude: 0, zoom: 2, bearing: 0, pitch: 0 }, 512, 512);
    const layer = new MvtLayer({ id: 'districts', data: { tiles: 'https://tiles/{z}/{x}/{y}.pbf' } });
    const invalidate = vi.fn();
    const drawModel = vi.spyOn(Model.prototype, 'draw');
    const pass = device.beginRenderPass({});
    const drawnTiles = () => {
      drawModel.mockClear();
      layer.draw(pass, viewport);
      return [...new Set((drawModel.mock.contexts as Model[]).map(({ id }) => id.split('-').slice(0, 2).join('-')))];
    };
    try {
      layer.build({ device, viewport, invalidate });
      layer.draw(pass, viewport);
      await vi.waitFor(() => expect(invalidate).toHaveBeenCalledOnce());
      const first = drawnTiles();
      expect(first).toHaveLength(1);
      expect(fetchTile.mock.calls.length).toBeGreaterThan(1);

      release();
      await vi.waitFor(() => expect(invalidate).toHaveBeenCalledTimes(fetchTile.mock.calls.length));
      const all = drawnTiles();
      expect(all.length).toBeGreaterThan(first.length);
      expect(all).toEqual(expect.arrayContaining(first));
    } finally {
      drawModel.mockRestore();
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
    const layer = new MvtLayer({ data: { tiles: 'https://tiles/{z}/{x}/{y}.pbf' }, sourceLayer: 'districts' });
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
