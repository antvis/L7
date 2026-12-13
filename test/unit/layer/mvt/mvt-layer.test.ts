import type { RenderPass } from '@luma.gl/core';
import { NullDevice } from '@luma.gl/core/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { WebMercatorViewport } from '../../../../src/engine';
import type { LayerContext } from '../../../../src/layer';
import { MvtLayer } from '../../../../src/layer/mvt';
import { makeMvtTile } from '../../fixtures/utils';

afterEach(() => vi.unstubAllGlobals());

describe('MvtLayer', () => {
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

});
