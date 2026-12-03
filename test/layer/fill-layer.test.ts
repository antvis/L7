import { describe, it, expect } from 'vitest';
import { FillLayer, triangulate } from '../../src/layer/fill-layer';
import { tableFromGeoJSON } from '../../src/source/geojson';
import type { Viewport } from '../../src/engine/camera';

// 单位视口：经纬度数值即像素值
const identityViewport: Viewport = {
  width: 100,
  height: 100,
  dpr: 1,
  project: (lngLat) => [lngLat[0], lngLat[1]],
  unproject: (pixel) => [pixel[0], pixel[1]],
};

const square = (x: number, y: number, w: number): number[][] => [
  [x, y],
  [x + w, y],
  [x + w, y + w],
  [x, y + w],
  [x, y],
];

describe('triangulate', () => {
  it('矩形 → 2 个三角形', () => {
    const tris = triangulate([square(0, 0, 10)]);
    expect(tris.length).toBe(2);
    expect(tris[0].length).toBe(3);
  });

  it('带洞多边形顶点数不变', () => {
    const tris = triangulate([square(0, 0, 10), square(2, 2, 4)]);
    // 洞不产生填充三角形的面积覆盖洞内区域（earcut 保证拓扑正确）
    expect(tris.length).toBeGreaterThanOrEqual(2);
    for (const tri of tris) {
      for (const [x] of tri) expect(x).toBeGreaterThanOrEqual(0);
    }
  });
});

describe('FillLayer', () => {
  const data = tableFromGeoJSON({
    type: 'FeatureCollection',
    features: [
      { type: 'Feature', geometry: { type: 'Polygon', coordinates: [square(0, 0, 10)] } },
      { type: 'Feature', geometry: { type: 'Polygon', coordinates: [square(50, 50, 10)] } },
    ],
  });

  it('点在多边形内命中', () => {
    const layer = new FillLayer(data);
    expect(layer.pick([5, 5], identityViewport)).toBe(0);
    expect(layer.pick([55, 55], identityViewport)).toBe(1);
  });

  it('点在多边形外未命中', () => {
    const layer = new FillLayer(data);
    expect(layer.pick([20, 5], identityViewport)).toBeNull();
  });

  it('洞内不命中（偶奇规则）', () => {
    const withHole = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [
        { type: 'Feature', geometry: { type: 'Polygon', coordinates: [square(0, 0, 10), square(2, 2, 4)] } },
      ],
    });
    const layer = new FillLayer(withHole);
    expect(layer.pick([5, 1], identityViewport)).toBe(0); // 环带
    expect(layer.pick([4, 4], identityViewport)).toBeNull(); // 洞内
  });

  it('MultiPolygon 可构造并拾取', () => {
    const multi = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          geometry: { type: 'MultiPolygon', coordinates: [[square(0, 0, 10)], [square(50, 50, 10)]] },
        },
      ],
    });
    const layer = new FillLayer(multi);
    expect(layer.pick([5, 5], identityViewport)).toBe(0);
    expect(layer.pick([55, 55], identityViewport)).toBe(0);
  });
});
