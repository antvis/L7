import { NullDevice } from '@luma.gl/core/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { GlobeViewport, WebMercatorViewport } from '../../../../src/engine';
import { TripsLayer } from '../../../../src/layer/trips';
import { tableFromGeoJSON } from '../../../../src/source';

const data = tableFromGeoJSON({
  type: 'FeatureCollection',
  features: [
    {
      geometry: {
        type: 'LineString',
        coordinates: [[116, 39], [117, 40], [118, 39]],
      },
      properties: { timestamps: [0, 5, 10] },
    },
  ],
});
const camera = { longitude: 117, latitude: 39, zoom: 5, bearing: 0, pitch: 0 };
const viewport = new WebMercatorViewport(camera, 640, 480);

describe('TripsLayer', () => {
  it('默认读取 timestamps，自动播放请求下一帧，固定时间后停止', () => {
    const device = new NullDevice({});
    const layer = new TripsLayer(data);
    const invalidate = vi.fn();
    const pass = device.beginRenderPass({});
    try {
      expect(layer.id).toBe('trips-layer');
      layer.build({ device, viewport, invalidate });
      layer.draw(pass, viewport);
      expect(invalidate).toHaveBeenCalledTimes(1);

      layer.setTime(5);
      expect(invalidate).toHaveBeenCalledTimes(2);
      layer.draw(pass, viewport);
      expect(invalidate).toHaveBeenCalledTimes(2);

      layer.setTime();
      expect(invalidate).toHaveBeenCalledTimes(3);
      const globe = new GlobeViewport(camera, 640, 480, 1);
      layer.draw(pass, globe);
      expect(invalidate).toHaveBeenCalledTimes(4);
      layer.setTime(5);
      layer.draw(pass, globe);
      expect(layer.pick(globe.project([117, 40]), globe)).toBe(0);
      expect(layer.pick(globe.project([118, 39]), globe)).toBeNull();
      expect(layer.pick(globe.project([117, 37]), globe)).toBeNull();
    } finally {
      pass.end();
      layer.destroy();
      device.destroy();
    }
  });

  it('拒绝时间数量与路径不匹配的数据和多路径要素', () => {
    const multi = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [{ geometry: { type: 'MultiLineString', coordinates: [[[0, 0], [1, 1]], [[1, 1], [2, 2]]] } }],
    });
    expect(() => new TripsLayer(data, { timestamps: [0, 1] })).toThrow('trips.timestamps must match the number of path points');
    expect(() => new TripsLayer(multi)).toThrow('TripsLayer only supports LineString geometry');
  });

  it('空轨迹既不构建缓冲，也不启动动画', () => {
    const device = new NullDevice({});
    const createBuffer = vi.spyOn(device, 'createBuffer');
    const layer = new TripsLayer(tableFromGeoJSON({ type: 'FeatureCollection', features: [] }));
    const invalidate = vi.fn();
    const pass = device.beginRenderPass({});
    try {
      layer.build({ device, viewport, invalidate });
      layer.draw(pass, viewport);
      expect(createBuffer).not.toHaveBeenCalled();
      expect(invalidate).not.toHaveBeenCalled();
      expect(layer.pick([0, 0], viewport)).toBeNull();
    } finally {
      pass.end();
      layer.destroy();
      device.destroy();
    }
  });

  it('球面构建保留单点路径并细分其余路径', () => {
    const device = new NullDevice({});
    const mixed = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [
        { geometry: { type: 'LineString', coordinates: [[116, 39]] }, properties: { timestamps: [0] } },
        {
          geometry: { type: 'LineString', coordinates: [[116, 39], [117, 40], [118, 39]] },
          properties: { timestamps: [0, 5, 10] },
        },
      ],
    });
    const layer = new TripsLayer(mixed, { currentTime: 5 });
    const globe = new GlobeViewport(camera, 640, 480, 1);
    const pass = device.beginRenderPass({});
    try {
      layer.build({ device, viewport: globe, invalidate: vi.fn() });
      layer.draw(pass, globe);
      expect(layer.pick(globe.project([117, 40]), globe)).toBe(1);
      expect(layer.pick(globe.project([116, 39]), globe)).toBeNull();
    } finally {
      pass.end();
      layer.destroy();
      device.destroy();
    }
  });

  it('拾取时跳过完全透明的要素', () => {
    const device = new NullDevice({});
    const duplicated = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [
        {
          geometry: { type: 'LineString', coordinates: [[116, 39], [117, 40], [118, 39]] },
          properties: { timestamps: [0, 5, 10] },
        },
        {
          geometry: { type: 'LineString', coordinates: [[116, 39], [117, 40], [118, 39]] },
          properties: { timestamps: [0, 5, 10] },
        },
      ],
    });
    const layer = new TripsLayer(duplicated, {
      currentTime: 5,
      stroke: ({ index }) => (index === 0 ? '#ff0000' : '#00000000'),
    });
    const pass = device.beginRenderPass({});
    try {
      layer.build({ device, viewport, invalidate: vi.fn() });
      layer.draw(pass, viewport);
      expect(layer.pick(viewport.project([117, 40]), viewport)).toBe(0);
    } finally {
      pass.end();
      layer.destroy();
      device.destroy();
    }
  });
});
