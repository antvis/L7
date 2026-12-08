import type { RenderPass } from '@luma.gl/core';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { LayerContext } from '../../../../src/layer';
import { MvtLayer } from '../../../../src/layer/mvt';
import { decodeMvtTile } from '../../../../src/layer/utils/mvt';

afterEach(() => vi.unstubAllGlobals());

describe('MvtLayer', () => {
  it('空 PBF 解码为空分组', () => {
    expect(decodeMvtTile(new Uint8Array(), { z: 0, x: 0, y: 0 })).toEqual({
      points: [],
      lines: [],
      polygons: [],
    });
  });

  it('销毁后重建时重新请求相同瓦片', () => {
    const fetchTile = vi.fn<typeof fetch>(() => new Promise(() => {}));
    vi.stubGlobal('fetch', fetchTile);
    const layer = new MvtLayer({ data: 'https://tiles/{z}/{x}/{y}.pbf' });
    const viewport = { zoom: 0, width: 512, height: 512, unproject: () => [0, 0] } as LayerContext['viewport'];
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
});
