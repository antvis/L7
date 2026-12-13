import { NullDevice } from '@luma.gl/core/test-utils';
import { Model } from '@luma.gl/engine';
import { GlobeViewport, WebMercatorViewport } from '../../../../src/engine';
import { describe, it, expect, vi } from 'vitest';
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
    const layer = new GridLayer(data, { weight: 2 });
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
      fill: (d) => {
        seen.push((d.properties as { count: number }).count);
        return '#fff';
      },
    });
    expect(seen).toEqual([10]);
  });

  it('大格子随投影细分，球面拾取识别等价经度并排除球外像素', () => {
    const camera = { longitude: 100, latitude: 0, zoom: 0, bearing: 0, pitch: 0 };
    const planar = new WebMercatorViewport(camera, 400, 300);
    const globe = new GlobeViewport(camera, 400, 300, 1);
    const device = new NullDevice({});
    const layer = new GridLayer(data, { cellSizeMeters: 2_000_000 });
    const draw = vi.spyOn(Model.prototype, 'draw');
    const pass = device.beginRenderPass({});
    try {
      layer.draw(pass, planar);
      expect(draw).not.toHaveBeenCalled();
      layer.build({ device, viewport: planar, invalidate: vi.fn() });
      layer.draw(pass, planar);
      layer.draw(pass, globe);
      const [planarModel, globeModel] = draw.mock.contexts as Model[];
      expect(globeModel.vertexCount).toBeGreaterThan(planarModel.vertexCount);
      expect(layer.pick(globe.project([100, 0]), globe)).toBe(0);
      expect(layer.pick(globe.project([50, 0]), globe)).toBeNull();
      expect(layer.pick([0, 0], globe)).toBeNull();
      expect(layer.pick([200, 150], { ...identityViewport, projection: 'globe', unproject: () => [-260, 0] })).toBe(0);
    } finally {
      draw.mockRestore();
      pass.end();
      layer.destroy();
      device.destroy();
    }
  });

  it('空图层构建后不分配单元格缓冲', () => {
    const device = new NullDevice({});
    const viewport = new WebMercatorViewport({ longitude: 0, latitude: 0, zoom: 0, bearing: 0, pitch: 0 }, 400, 300);
    const createBuffer = vi.spyOn(device, 'createBuffer');
    const layer = new GridLayer(tableFromGeoJSON({ type: 'FeatureCollection', features: [] }));
    try {
      layer.build({ device, viewport, invalidate: vi.fn() });
      expect(createBuffer).not.toHaveBeenCalled();
    } finally {
      layer.destroy();
      device.destroy();
    }
  });

  it('visible: false 不参与渲染', () => {
    expect(new GridLayer(data, { visible: false }).visible).toBe(false);
  });
});
