import { describe, it, expect } from 'vitest';
import { GridLayer } from '../../../../src/layer/grid/grid-layer';
import { tableFromGeoJSON } from '../../../../src/source/geojson';
import type { Viewport } from '../../../../src/engine/camera';

const identityViewport: Viewport = {
  width: 1000,
  height: 1000,
  dpr: 1,
  project: (lngLat) => [lngLat[0], lngLat[1]],
  unproject: (pixel) => [pixel[0], pixel[1]],
};

// 10 个点全部落在同一点附近 → 同一格子
const data = tableFromGeoJSON({
  type: 'FeatureCollection',
  features: Array.from({ length: 10 }, () => ({
    type: 'Feature',
    geometry: { type: 'Point', coordinates: [100, 0] },
  })),
});

describe('GridLayer', () => {
  it('同格点聚合：count / weightSum 统计正确', () => {
    const layer = new GridLayer(data, { getWeight: 2 });
    expect(layer.getFeatureProperties(0)).toEqual({ count: 10, weightSum: 20 });
  });

  it('格子内命中、格子外未命中', () => {
    const layer = new GridLayer(data, { cellSizeMeters: 50000 });
    expect(layer.pick([100, 0], identityViewport)).toBe(0);
    expect(layer.pick([102, 0], identityViewport)).toBeNull();
  });

  it('颜色 accessor 收到单元格统计', () => {
    const seen: number[] = [];
    new GridLayer(data, {
      getFillColor: (d) => {
        seen.push((d.properties as { count: number }).count);
        return '#fff';
      },
    });
    expect(seen).toEqual([10]);
  });

  it('visible: false 不参与渲染', () => {
    expect(new GridLayer(data, { visible: false }).visible).toBe(false);
  });
});
