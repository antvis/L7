import { NullDevice } from '@luma.gl/core/test-utils';
import { WebMercatorViewport } from '../../../../src/engine';
import { describe, it, expect, vi } from 'vitest';
import { ClusterLayer } from '../../../../src/layer/cluster/cluster-layer';
import { tableFromGeoJSON } from '../../../../src/source/geojson';
import type { Viewport } from '../../../../src/engine/camera';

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
    const layer = new ClusterLayer(data, { radius: 10 });
    expect(layer.pick([100, 0], identityViewport)).toBe(0);
    expect(layer.pick([115, 0], identityViewport)).toBeNull();
  });

  it('uses clusterRadius for grouping, independently of the drawn radius', () => {
    const points = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [100, 120].map((longitude) => ({
        type: 'Feature',
        geometry: { type: 'Point', coordinates: [longitude, 0] },
      })),
    });
    const merged = new ClusterLayer(points, { clusterRadius: 40, radius: 5 });
    const separate = new ClusterLayer(points, { clusterRadius: 10, radius: 50 });
    expect(merged.getFeatureProperties(0)).toMatchObject({ isCluster: true, pointCount: 2 });
    expect(separate.getFeatureProperties(0)).toMatchObject({ isCluster: false });
    expect(separate.getFeatureProperties(1)).toMatchObject({ isCluster: false });
  });

  it('尺寸/颜色 accessor 收到簇属性', () => {
    const seen: unknown[] = [];
    const layer = new ClusterLayer(data, {
      radius: (d) => {
        seen.push(d.properties.pointCount);
        return 10;
      },
    });
    expect(layer).toBeDefined();
    expect(seen).toEqual([10]);
  });

  it('整数缩放级别改变时重新聚合，级别内复用缓冲', () => {
    const data = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [100, 101].map((longitude, index) => ({
        type: 'Feature',
        geometry: { type: 'Point', coordinates: [longitude, 0] },
        properties: { name: index === 0 ? 'west' : 'east' },
      })),
    });
    const camera = { longitude: 100, latitude: 0, zoom: 0, bearing: 0, pitch: 0 };
    const world = new WebMercatorViewport(camera, 400, 300);
    const near = new WebMercatorViewport({ ...camera, zoom: 8 }, 400, 300);
    const device = new NullDevice({});
    const layer = new ClusterLayer(data);
    const createBuffer = vi.spyOn(device, 'createBuffer');
    const pass = device.beginRenderPass({});
    try {
      layer.draw(pass, world);
      expect(createBuffer).not.toHaveBeenCalled();
      expect(layer.getFeatureProperties(0)).toMatchObject({ isCluster: true, pointCount: 2 });
      layer.build({ device, viewport: world, invalidate: vi.fn() });
      layer.draw(pass, world);
      expect(createBuffer).toHaveBeenCalledTimes(3);
      layer.draw(pass, near);
      expect(createBuffer).toHaveBeenCalledTimes(6);
      layer.draw(pass, new WebMercatorViewport({ ...camera, zoom: 8.5 }, 400, 300));
      expect(createBuffer).toHaveBeenCalledTimes(6);
      const index = layer.pick(near.project([100, 0]), near);
      expect(index).not.toBeNull();
      expect(layer.getFeatureProperties(index!)).toEqual({ isCluster: false, name: 'west' });
    } finally {
      pass.end();
      layer.destroy();
      device.destroy();
    }
  });

  it('超过 maxClusterZoom 后展开重合的点，缩小时恢复聚合', () => {
    const layer = new ClusterLayer(data, { maxClusterZoom: 1 });
    const viewport = (zoom: number) =>
      new WebMercatorViewport({ longitude: 100, latitude: 0, zoom, bearing: 0, pitch: 0 }, 400, 300);
    const device = new NullDevice({});
    const pass = device.beginRenderPass({});
    try {
      layer.build({ device, viewport: viewport(1), invalidate: vi.fn() });
      layer.draw(pass, viewport(1.9));
      expect(layer.getFeatureProperties(0)).toMatchObject({ isCluster: true, pointCount: 10 });

      layer.draw(pass, viewport(2));
      expect(layer.getFeatureProperties(0)).toEqual({ isCluster: false });
      expect(layer.getFeatureProperties(9)).toEqual({ isCluster: false });

      const createBuffer = vi.spyOn(device, 'createBuffer');
      layer.draw(pass, viewport(3));
      expect(createBuffer).not.toHaveBeenCalled();

      layer.draw(pass, viewport(1));
      expect(layer.getFeatureProperties(0)).toMatchObject({ isCluster: true, pointCount: 10 });
    } finally {
      pass.end();
      layer.destroy();
      device.destroy();
    }
  });

  it('returns independent cluster centers for labels at the requested zoom', () => {
    const layer = new ClusterLayer(data, { maxClusterZoom: 1 });
    const first = layer.getClusters(0.5);
    expect(first.features).toHaveLength(1);
    expect(first.features[0]).toMatchObject({
      geometry: { type: 'Point', coordinates: [expect.closeTo(100, 4), 0] },
      properties: { isCluster: true, pointCount: 10 },
    });
    const nextLevel = layer.getClusters(1);
    expect(nextLevel.features[0].properties).toMatchObject({ pointCount: 10 });
    expect(layer.getClusters(2)).toEqual({ type: 'FeatureCollection', features: [] });
    expect(layer.getFeatureProperties(0)).toMatchObject({ pointCount: 10 });
    first.features[0].properties!.pointCount = 99;
    expect(layer.getClusters(0).features[0].properties?.pointCount).toBe(10);
  });

  it.each([
    { stroke: undefined },
    { stroke: { field: 'edge', fallback: '#ffffff' } },
  ] as const)('resolves and rebuilds stroke buffers for both clusters and leaves ($stroke)', ({ stroke }) => {
    const points = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [100, 101].map((longitude) => ({
        geometry: { type: 'Point', coordinates: [longitude, 0] },
        properties: { edge: '#ff0000', name: 'airport' },
      })),
    });
    const strokeWidth = vi.fn(({ properties }) => properties.isCluster ? 12 : 2);
    const layer = new ClusterLayer(points, { maxClusterZoom: 1, radius: 5, stroke, strokeWidth });
    const camera = { longitude: 100, latitude: 0, zoom: 0, bearing: 0, pitch: 0 };
    const viewport = new WebMercatorViewport(camera, 400, 300);
    const expanded = new WebMercatorViewport({ ...camera, zoom: 2 }, 400, 300);
    const device = new NullDevice({});
    const pass = device.beginRenderPass({});
    const createBuffer = vi.spyOn(device, 'createBuffer');
    try {
      layer.build({ device, viewport, invalidate: vi.fn() });
      expect(createBuffer).toHaveBeenCalledTimes(5);
      expect(strokeWidth.mock.calls[0][0].properties).toMatchObject({ isCluster: true, pointCount: 2 });
      const [x, y] = viewport.project([100.5, 0]);
      expect(layer.pick([x + 10, y], viewport)).toBe(0);
      expect(layer.pick([x + 13, y], viewport)).toBeNull();

      layer.draw(pass, expanded);
      expect(createBuffer).toHaveBeenCalledTimes(10);
      expect(strokeWidth.mock.calls.slice(1).map(([datum]) => datum.properties)).toEqual([
        expect.objectContaining({ isCluster: false, name: 'airport' }),
        expect.objectContaining({ isCluster: false, name: 'airport' }),
      ]);
      expect(layer.getClusters(2).features).toEqual([]);
    } finally {
      pass.end();
      layer.destroy();
      device.destroy();
    }
  });

  it('does not allocate stroke buffers for an empty cluster layer', () => {
    const empty = tableFromGeoJSON({ type: 'FeatureCollection', features: [] });
    const layer = new ClusterLayer(empty, { strokeWidth: 2 });
    const device = new NullDevice({});
    const viewport = new WebMercatorViewport({ longitude: 0, latitude: 0, zoom: 0, bearing: 0, pitch: 0 }, 400, 300);
    const createBuffer = vi.spyOn(device, 'createBuffer');
    try {
      layer.build({ device, viewport, invalidate: vi.fn() });
      expect(createBuffer).not.toHaveBeenCalled();
      expect(layer.getClusters(0).features).toEqual([]);
    } finally {
      layer.destroy();
      device.destroy();
    }
  });

  it('visible: false 不参与渲染', () => {
    expect(new ClusterLayer(data, { visible: false }).visible).toBe(false);
  });
});
