import { WebMercatorViewport } from '../../../../src/engine';
import { NullDevice } from '@luma.gl/core/test-utils';
import { Model } from '@luma.gl/engine';
import { describe, it, expect, vi } from 'vitest';
import { IconLayer } from '../../../../src/layer/icon/icon-layer';
import { tableFromGeoJSON } from '../../../../src/source/geojson';
import type { Viewport } from '../../../../src/engine/camera';
import { buildIconFrames } from '../../../../src/layer/utils/icon';
import { placeSymbolLayers } from '../../../../src/layer/utils/symbol-layout';

vi.mock('../../../../src/layer/utils', async (importOriginal) => ({
  ...await importOriginal<typeof import('../../../../src/layer/utils')>(),
  loadImage: async () => ({ width: 32, height: 16, data: new Uint8Array(32 * 16 * 4) }),
}));

const identityViewport: Viewport = {
  width: 1000,
  height: 1000,
  dpr: 1,
  project: (lngLat) => [lngLat[0], lngLat[1]],
  unproject: (pixel) => [pixel[0], pixel[1]],
};

const data = tableFromGeoJSON({
  type: 'FeatureCollection',
  features: [
    { type: 'Feature', geometry: { type: 'Point', coordinates: [100, 0] } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [110, 0] } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [120, 0] } },
  ],
});

const renderViewport = new WebMercatorViewport({ longitude: 0, latitude: 0, zoom: 3, bearing: 0, pitch: 0 }, 400, 300);

describe('IconLayer', () => {
  it('纹理与图标布局准备前不会拾取', () => {
    const layer = new IconLayer(data, { iconUrl: 'x', height: 12 });
    expect(layer.pick([100, 0], identityViewport)).toBeNull();
    expect(layer.pick([100, 10], identityViewport)).toBeNull();
  });

  it('visible: false 不参与渲染', () => {
    expect(new IconLayer(data, { iconUrl: 'x', visible: false }).visible).toBe(false);
  });

  it('sprite atlas 解析逐要素 UV、宽高比和锚点', () => {
    const frames = buildIconFrames(
      ['pin', 'car'],
      {
        pin: { x: 0, y: 0, width: 32, height: 64, anchorX: 16, anchorY: 64 },
        car: { x: 32, y: 0, width: 64, height: 32 },
      },
      96,
      64,
    );
    expect(frames.uvRects[0]).toBe(0);
    expect(frames.uvRects[1]).toBe(0);
    expect(frames.uvRects[2]).toBeCloseTo(1 / 3);
    expect(frames.uvRects[3]).toBe(1);
    expect(Array.from(frames.layouts.slice(0, 3))).toEqual([0.5, 0.5, 1]);
    expect(Array.from(frames.layouts.slice(3, 6))).toEqual([2, 0.5, 0.5]);
  });

  it('iconAtlasUrl 必须提供 iconMapping', () => {
    expect(() => new IconLayer(data, { iconAtlasUrl: 'x' })).toThrow('iconMapping');
  });

  it.each([
    [{}, 'iconUrl'],
    [{ iconAtlasUrl: 'x', iconMapping: {} }, 'iconMapping'],
    [{ iconUrl: 'x', iconKey: '' }, '非空字符串'],
  ] as const)('拒绝非法图标配置 %#', (options, message) => {
    expect(() => new IconLayer(data, options)).toThrow(message);
  });

  it('映射 sprite atlas，空数据不上传纹理', async () => {
    const device = new NullDevice({});
    const context = { device, viewport: renderViewport, invalidate: vi.fn() };
    const createTexture = vi.spyOn(device, 'createTexture');
    const draw = vi.spyOn(Model.prototype, 'draw');
    const pass = device.beginRenderPass({});
    const options = {
      iconAtlasUrl: 'atlas.png',
      iconMapping: { pin: { x: 0, y: 0, width: 8, height: 16 } },
      height: 16,
    };
    const empty = new IconLayer(tableFromGeoJSON({ type: 'FeatureCollection', features: [] }), options);
    const layer = new IconLayer(data, options);
    try {
      await empty.build(context);
      empty.draw(pass, renderViewport);
      expect(createTexture).not.toHaveBeenCalled();
      expect(draw).not.toHaveBeenCalled();

      await layer.build(context);
      layer.applyCollisionSymbols(new Map());
      layer.draw(pass, renderViewport);
      expect(draw).toHaveBeenCalledOnce();
      const model = draw.mock.contexts[0] as Model;
      expect(model.instanceCount).toBe(data.length);
      expect(model.vertexCount).toBe(6);
      expect(createTexture).toHaveBeenCalledOnce();
      expect(layer.pick([103, 0], identityViewport)).toBe(0);
      expect(layer.pick([105, 0], identityViewport)).toBeNull();
    } finally {
      draw.mockRestore();
      pass.end();
      empty.destroy();
      layer.destroy();
      device.destroy();
    }
  });

  it('以旋转、偏移后的真实边界避让，隐藏的图标不可拾取', async () => {
    const device = new NullDevice({});
    const layer = new IconLayer(data, {
      iconUrl: 'test.png', height: 16, rotation: 90, offset: [0, 30], anchor: [0, 0],
      collisionGroup: 'icons', collisionPriority: (_, index) => 3 - index,
    });

    try {
      await layer.build({ device, viewport: identityViewport, invalidate: () => {} });
      expect(layer.pick([101, 40], identityViewport)).toBe(1);
      placeSymbolLayers([layer], identityViewport);
      expect(layer.pick([95, 40], identityViewport)).toBe(0);
      expect(layer.pick([101, 40], identityViewport)).toBeNull();
      expect(layer.pick([116, 40], identityViewport)).toBe(2);
    } finally {
      layer.destroy();
      device.destroy();
    }
  });
});
