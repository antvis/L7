import { describe, it, expect } from 'vitest';
import { HexagonLayer } from '../../../../src/layer/hexagon/hexagon-layer';
import { tableFromGeoJSON } from '../../../../src/source/geojson';
import type { Viewport } from '../../../../src/engine/camera';

const identityViewport: Viewport = {
  width: 1000,
  height: 1000,
  dpr: 1,
  project: (lngLat) => [lngLat[0], lngLat[1]],
  unproject: (pixel) => [pixel[0], pixel[1]],
};

// 10 个点全部落在同一点附近 → 同一蜂窝
const data = tableFromGeoJSON({
  type: 'FeatureCollection',
  features: Array.from({ length: 10 }, () => ({
    type: 'Feature',
    geometry: { type: 'Point', coordinates: [100, 0] },
  })),
});

describe('HexagonLayer', () => {
  it('同蜂窝聚合：count / weightSum 统计正确', () => {
    const layer = new HexagonLayer(data, { getWeight: 2 });
    expect(layer.getFeatureProperties(0)).toEqual({ count: 10, weightSum: 20 });
  });

  it('蜂窝内命中、蜂窝外未命中', () => {
    const layer = new HexagonLayer(data, { radiusMeters: 50000 });
    expect(layer.pick([100, 0], identityViewport)).toBe(0);
    expect(layer.pick([103, 0], identityViewport)).toBeNull();
  });

  it('visible: false 不参与渲染', () => {
    expect(new HexagonLayer(data, { visible: false }).visible).toBe(false);
  });
});
