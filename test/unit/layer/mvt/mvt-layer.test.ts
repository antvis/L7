import type { RenderPass } from '@luma.gl/core';
import { NullDevice } from '@luma.gl/core/test-utils';
import { PbfWriter } from 'pbf';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { WebMercatorViewport } from '../../../../src/engine';
import type { LayerContext } from '../../../../src/layer';
import { MvtLayer } from '../../../../src/layer/mvt';
import { decodeMvtTile } from '../../../../src/layer/utils/mvt';

afterEach(() => vi.unstubAllGlobals());

function makeTile(): Uint8Array {
  const tile = new PbfWriter();
  tile.writeMessage(3, (_, layer) => {
    layer.writeStringField(1, 'districts');
    layer.writeVarintField(5, 512);
    layer.writeVarintField(15, 2);
    const features = [
      [1, 1, [17, 200, 200, 100, 0]], // MultiPoint: (100, 100), (150, 100)
      [2, 2, [9, 400, 400, 10, 100, 0]], // LineString: (200, 200) to (250, 200)
      [3, 3, [9, 600, 600, 26, 100, 0, 0, 100, 99, 0, 15]], // Polygon: (300, 300) to (350, 350)
    ] as const;
    for (const [id, type, geometry] of features) {
      layer.writeMessage(2, (_, feature) => {
        feature.writeVarintField(1, id);
        feature.writeVarintField(3, type);
        feature.writePackedVarint(4, [...geometry]);
      }, undefined);
    }
  }, undefined);
  return tile.finish();
}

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

  it('按 source layer 过滤，解码并归一化点线面', () => {
    const bytes = makeTile();
    const tileId = { x: 0, y: 0, z: 0 };
    expect(decodeMvtTile(bytes, tileId, ['missing'])).toEqual({ points: [], lines: [], polygons: [] });

    const groups = decodeMvtTile(bytes, tileId, ['missing', 'districts']);
    expect(groups.points.map(({ geometry }) => geometry.type)).toEqual(['Point', 'Point']);
    expect(groups.lines.map(({ geometry }) => geometry.type)).toEqual(['MultiLineString']);
    expect(groups.polygons.map(({ geometry }) => geometry.type)).toEqual(['MultiPolygon']);
    expect(groups.points[1].properties).toEqual({ id: 1, sourceLayer: 'districts' });
    expect(decodeMvtTile(bytes, tileId)).toEqual(groups);
  });

  it('加载瓦片后拾取三类要素并返回各自属性，销毁后清除拾取', async () => {
    const bytes = makeTile();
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
