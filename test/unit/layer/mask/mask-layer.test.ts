import { Model } from '@luma.gl/engine';
import { NullDevice } from '@luma.gl/core/test-utils';
import { describe, it, expect, vi } from 'vitest';
import { GlobeViewport, WebMercatorViewport } from '../../../../src/engine';
import { MaskLayer } from '../../../../src/layer/mask/mask-layer';
import { tableFromGeoJSON } from '../../../../src/source/geojson';
import type { Viewport } from '../../../../src/engine/camera';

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
    {
      type: 'Feature',
      geometry: {
        type: 'Polygon',
        coordinates: [[[0, 0], [10, 0], [10, 10], [0, 10], [0, 0]]],
      },
    },
  ],
});

describe('MaskLayer', () => {
  it('可构造，取首要素外环', () => {
    const layer = new MaskLayer(data);
    expect(layer.visible).toBe(true);
    expect(layer.pick()).toBeNull(); // 全屏暗幕无要素拾取
  });

  it('非 Polygon 数据构造期报错', () => {
    const points = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [{ type: 'Feature', geometry: { type: 'Point', coordinates: [0, 0] } }],
    });
    expect(() => new MaskLayer(points)).toThrow();
  });

  it('visible: false 不参与渲染', () => {
    expect(new MaskLayer(data, { visible: false }).visible).toBe(false);
  });

  it('聚光遮罩接受超过 128 个顶点的外环', () => {
    const ring = Array.from({ length: 160 }, (_, index): [number, number] => {
      const angle = index * Math.PI * 2 / 160;
      return [Math.cos(angle), Math.sin(angle)];
    });
    ring.push(ring[0]);
    const complex = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [{ type: 'Feature', geometry: { type: 'Polygon', coordinates: [ring] } }],
    });
    expect(() => new MaskLayer(complex)).not.toThrow();
  });

  it('配置 targetLayerIds 后进入 inside 裁剪模式', () => {
    const layer = new MaskLayer(data, { targetLayerIds: ['regions'] });
    expect(layer.maskTargets).toEqual(['regions']);
    expect(layer.maskMode).toBe('inside');
    expect(layer.containsMaskPoint([5, 5], identityViewport)).toBe(true);
    expect(layer.containsMaskPoint([20, 20], identityViewport)).toBe(false);
  });

  it('支持 outside 裁剪并去重目标 id', () => {
    const layer = new MaskLayer(data, {
      targetLayerIds: ['regions', 'regions'],
      clipMode: 'outside',
    });
    expect(layer.maskTargets).toEqual(['regions']);
    expect(layer.maskMode).toBe('outside');
  });

  it.each([{ ids: [] }, { ids: ['regions', '  '] }])('拒绝空目标列表或空白目标 ID：$ids', ({ ids }) => {
    expect(() => new MaskLayer(data, { targetLayerIds: ids })).toThrow('mask.targetLayerIds must contain at least one ID and no blank IDs');
  });

  it('裁剪拾取排除孔洞和首要素之外的区域', () => {
    const clip = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [
        { geometry: { type: 'Polygon', coordinates: [
          [[0, 0], [10, 0], [10, 10], [0, 10], [0, 0]],
          [[4, 4], [6, 4], [6, 6], [4, 6], [4, 4]],
        ] } },
        { geometry: { type: 'Polygon', coordinates: [[[20, 20], [30, 20], [30, 30], [20, 30], [20, 20]]] } },
      ],
    });
    const layer = new MaskLayer(clip, { targetLayerIds: ['regions'] });
    expect(layer.containsMaskPoint([2, 2], identityViewport)).toBe(true);
    expect(layer.containsMaskPoint([5, 5], identityViewport)).toBe(false);
    expect(layer.containsMaskPoint([25, 25], identityViewport)).toBe(false);
  });

  it('聚光遮罩在平面与球面都先绘制模板，再绘制暗幕并清除模板', () => {
    const camera = { longitude: 5, latitude: 5, zoom: 2, bearing: 0, pitch: 0 };
    const viewport = new WebMercatorViewport(camera, 400, 300);
    const device = new NullDevice({});
    const pass = device.beginRenderPass({});
    const layer = new MaskLayer(data, { id: 'spotlight', overlayColor: '#ff000080', opacity: 0.5 });
    const draw = vi.spyOn(Model.prototype, 'draw');
    try {
      layer.build({ device, viewport, invalidate: () => {} });
      for (const view of [viewport, new GlobeViewport(camera, 400, 300, 1)]) {
        draw.mockClear();
        layer.draw(pass, view);
        expect((draw.mock.contexts as Model[]).map(({ id }) => id)).toEqual(['spotlight-stencil', 'spotlight', 'spotlight-stencil']);
      }
    } finally {
      pass.end();
      layer.destroy();
      device.destroy();
      draw.mockRestore();
    }
  });
});
