import { describe, it, expect } from 'vitest';
import { LineLayer } from '../../../src/layer/line/line-layer';
import { tableFromGeoJSON } from '../../../src/source/geojson';
import type { Viewport } from '../../../src/engine/camera';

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
    const layer = new LineLayer(lineString, { getWidth: 4 });
    expect(layer.pick([50, 12], identityViewport)).toBe(0);
    expect(layer.pick([50, 8], identityViewport)).toBe(0);
  });

  it('MultiLineString 可构造并拾取', () => {
    const layer = new LineLayer(multiLineString, { getWidth: 4 });
    expect(layer.pick([50, 78], identityViewport)).toBe(0);
  });

  it('超出容差未命中', () => {
    const layer = new LineLayer(lineString, { getWidth: 4 });
    expect(layer.pick([50, 30], identityViewport)).toBeNull();
  });

  it('线宽参与容差：粗线更易命中', () => {
    const thin = new LineLayer(lineString, { getWidth: 1 });
    const thick = new LineLayer(lineString, { getWidth: 20 });
    expect(thin.pick([50, 15], identityViewport)).toBeNull();
    expect(thick.pick([50, 15], identityViewport)).toBe(0);
  });

  it('visible: false 不参与渲染', () => {
    const layer = new LineLayer(lineString, { visible: false });
    expect(layer.visible).toBe(false);
  });

  it('arc 形态沿曲线拾取', () => {
    const layer = new LineLayer(lineString, { getWidth: 4, curve: 'great-circle' });
    // 大圆在北半球向上弯：曲线中段上方仍命中，下方远离不命中
    expect(layer.pick([50, 10], identityViewport)).toBe(0);
    expect(layer.pick([50, 1], identityViewport)).toBeNull();
  });
});
