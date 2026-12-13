import type { RenderPass } from '@luma.gl/core';
import { NullDevice } from '@luma.gl/core/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { WebMercatorViewport } from '../../../../src/engine';
import type { LayerContext } from '../../../../src/layer';
import { MvtLayer } from '../../../../src/layer/mvt';
import { makeMvtTile } from '../../fixtures/utils';

afterEach(() => vi.unstubAllGlobals());

describe('MvtLayer', () => {
  it('passes canonical XYZ and an abort signal to custom loaders, then caches a missing tile', async () => {
    const load = vi.fn<(tile: { z: number; x: number; y: number }, signal: AbortSignal) => Promise<null>>()
      .mockResolvedValueOnce(null)
      .mockImplementation(() => new Promise(() => {}));
    const layer = new MvtLayer({ data: load });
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

  it('加载瓦片后拾取三类要素并返回各自属性，销毁后清除拾取', async () => {
    const bytes = makeMvtTile();
    const fetchTile = vi.fn(async () => new Response(Uint8Array.from(bytes).buffer));
    vi.stubGlobal('fetch', fetchTile);
    const device = new NullDevice({});
    const camera = { longitude: 0, latitude: 0, zoom: 0, bearing: 0, pitch: 0 };
    const viewport = new WebMercatorViewport(camera, 512, 512);
    const invalidate = vi.fn();
    const layer = new MvtLayer({ data: 'https://tiles/{z}/{x}/{y}.pbf', sourceLayer: ['districts'], minTileZoom: 0, maxTileZoom: 0 });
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
});
