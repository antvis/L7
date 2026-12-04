import { describe, it, expect } from 'vitest';
import { IconLayer } from '../../../../src/layer/icon/icon-layer';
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
    { type: 'Feature', geometry: { type: 'Point', coordinates: [100, 0] } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [110, 0] } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [120, 0] } },
  ],
});

describe('IconLayer', () => {
  it('保留逐要素属性，不在 CPU 展开六份顶点', () => {
    const layer = new IconLayer(data, { iconUrl: 'x' });
    expect(layer.positions.length).toBe(3 * 2);
    expect(layer.sizes.length).toBe(3);
    expect(layer.colors.length).toBe(3 * 4);
  });

  it('图标范围内命中、范围外未命中', () => {
    const layer = new IconLayer(data, { iconUrl: 'x', getSize: 12 });
    expect(layer.pick([100, 0], identityViewport)).toBe(0);
    expect(layer.pick([100, 10], identityViewport)).toBeNull();
  });

  it('visible: false 不参与渲染', () => {
    expect(new IconLayer(data, { iconUrl: 'x', visible: false }).visible).toBe(false);
  });
});
