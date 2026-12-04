import { describe, it, expect } from 'vitest';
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
    expect(layer.pick([5, 5], identityViewport)).toBeNull(); // 全屏暗幕无要素拾取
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

  it('复杂外环不会被静默截断', () => {
    const ring = Array.from({ length: 129 }, (_, index) => [index, index % 2] as [number, number]);
    ring.push(ring[0]);
    const complex = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [{ type: 'Feature', geometry: { type: 'Polygon', coordinates: [ring] } }],
    });
    expect(() => new MaskLayer(complex)).toThrow('最多支持');
  });
});
