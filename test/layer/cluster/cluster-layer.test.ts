import { describe, it, expect } from 'vitest';
import { ClusterLayer } from '../../../src/layer/cluster/cluster-layer';
import { tableFromGeoJSON } from '../../../src/source/geojson';
import type { Viewport } from '../../../src/engine/camera';

const identityViewport: Viewport = {
  width: 1000,
  height: 1000,
  dpr: 1,
  project: (lngLat) => [lngLat[0], lngLat[1]],
  unproject: (pixel) => [pixel[0], pixel[1]],
};

// 10 个点全部落在同一点附近 → zoom 0 下聚成单簇
const data = tableFromGeoJSON({
  type: 'FeatureCollection',
  features: Array.from({ length: 10 }, () => ({
    type: 'Feature',
    geometry: { type: 'Point', coordinates: [100, 0] },
  })),
});

describe('ClusterLayer（supercluster）', () => {
  it('同点聚成单簇：pointCount 统计正确', () => {
    const layer = new ClusterLayer(data);
    const props = layer.getFeatureProperties(0);
    expect(props?.pointCount).toBe(10);
    expect(props?.isCluster).toBe(true);
  });

  it('簇心可拾取', () => {
    const layer = new ClusterLayer(data, { getRadius: 10 });
    expect(layer.pick([100, 0], identityViewport)).toBe(0);
    expect(layer.pick([115, 0], identityViewport)).toBeNull();
  });

  it('尺寸/颜色 accessor 收到簇属性', () => {
    const seen = [];
    const layer = new ClusterLayer(data, {
      getRadius: (d) => {
        seen.push(d.properties.pointCount);
        return 10;
      },
    });
    expect(layer).toBeDefined();
    expect(seen).toEqual([10]);
  });

  it('visible: false 不参与渲染', () => {
    expect(new ClusterLayer(data, { visible: false }).visible).toBe(false);
  });

  it('聚类层级与最少点数必须是有效整数', () => {
    expect(() => new ClusterLayer(data, { maxZoom: 1.5 })).toThrow('整数');
    expect(() => new ClusterLayer(data, { minPoints: 1 })).toThrow('大于等于 2');
  });
});
