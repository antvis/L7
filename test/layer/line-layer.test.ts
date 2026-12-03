import { describe, it, expect } from 'vitest';
import { LineLayer, distToSegmentSq } from '../../src/layer/line-layer';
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

const lineString = tableFromGeoJSON({
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      geometry: {
        type: 'LineString',
        coordinates: [
          [10, 10],
          [90, 10],
        ],
      },
    },
  ],
});

const multiLineString = tableFromGeoJSON({
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      geometry: {
        type: 'MultiLineString',
        coordinates: [
          [
            [10, 80],
            [90, 80],
          ],
        ],
      },
    },
  ],
});

describe('distToSegmentSq', () => {
  it('点到水平线段距离', () => {
    expect(distToSegmentSq([50, 12], [10, 10], [90, 10])).toBe(4);
    expect(distToSegmentSq([5, 10], [10, 10], [90, 10])).toBe(25); // 端点外
  });

  it('零长度线段不产生 NaN', () => {
    expect(distToSegmentSq([12, 10], [10, 10], [10, 10])).toBe(4);
  });
});

describe('LineLayer', () => {
  it('LineString 可构造并拾取', () => {
    const layer = new LineLayer(lineString, { width: 4 });
    expect(layer.pick([50, 12], identityViewport)).toBe(0);
    expect(layer.pick([50, 8], identityViewport)).toBe(0);
  });

  it('MultiLineString 可构造并拾取', () => {
    const layer = new LineLayer(multiLineString, { width: 4 });
    expect(layer.pick([50, 78], identityViewport)).toBe(0);
  });

  it('超出容差未命中', () => {
    const layer = new LineLayer(lineString, { width: 4 });
    expect(layer.pick([50, 30], identityViewport)).toBeNull();
  });

  it('线宽参与容差：粗线更易命中', () => {
    const thin = new LineLayer(lineString, { width: 1 });
    const thick = new LineLayer(lineString, { width: 20 });
    expect(thin.pick([50, 15], identityViewport)).toBeNull();
    expect(thick.pick([50, 15], identityViewport)).toBe(0);
  });

  it('visible: false 不参与渲染', () => {
    const layer = new LineLayer(lineString, { visible: false });
    expect(layer.visible).toBe(false);
  });
});
