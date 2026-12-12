import { describe, it, expect } from 'vitest';
import { LineLayer } from '../../../../src/layer/line/line-layer';
import { tableFromGeoJSON } from '../../../../src/source/geojson';
import type { Viewport } from '../../../../src/engine/camera';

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

describe('LineLayer', () => {
  it('LineString 可构造并拾取', () => {
    const layer = new LineLayer(lineString, { strokeWidth: 4 });
    expect(layer.pick([50, 12], identityViewport)).toBe(0);
    expect(layer.pick([50, 8], identityViewport)).toBe(0);
  });

  it('MultiLineString 可构造并拾取', () => {
    const layer = new LineLayer(multiLineString, { strokeWidth: 4 });
    expect(layer.pick([50, 78], identityViewport)).toBe(0);
  });

  it('超出容差未命中', () => {
    const layer = new LineLayer(lineString, { strokeWidth: 4 });
    expect(layer.pick([50, 30], identityViewport)).toBeNull();
  });

  it('线宽参与容差：粗线更易命中', () => {
    const thin = new LineLayer(lineString, { strokeWidth: 1 });
    const thick = new LineLayer(lineString, { strokeWidth: 20 });
    expect(thin.pick([50, 15], identityViewport)).toBeNull();
    expect(thick.pick([50, 15], identityViewport)).toBe(0);
  });

  it('visible: false 不参与渲染', () => {
    const layer = new LineLayer(lineString, { visible: false });
    expect(layer.visible).toBe(false);
  });

  it('虚线在折点延续，并在 MultiLineString 的下一条路径重置', () => {
    const data = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [{
        geometry: {
          type: 'MultiLineString',
          coordinates: [
            [[10, 10], [27, 10], [27, 10], [27, 30]],
            [[40, 40], [60, 40]],
          ],
        },
      }],
    });
    const layer = new LineLayer(data, { strokeDasharray: [5, 5], strokeWidth: 1.5 });
    expect(layer.pick([27, 12], identityViewport)).toBeNull();
    expect(layer.pick([27, 15], identityViewport)).toBe(0);
    expect(layer.pick([42, 40], identityViewport)).toBe(0);
    expect(layer.pick([47, 40], identityViewport)).toBeNull();
  });

  it('要求虚线的线段与间隔长度均为正有限值', () => {
    expect(() => new LineLayer(lineString, { strokeDasharray: [0, 5] })).toThrow(RangeError);
    expect(() => new LineLayer(lineString, { strokeDasharray: [5, Infinity] })).toThrow(RangeError);
  });
});
