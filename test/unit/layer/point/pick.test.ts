import { WebMercatorViewport } from '../../../../src/engine';
import { NullDevice } from '@luma.gl/core/test-utils';
import { Model } from '@luma.gl/engine';
import { describe, it, expect, vi } from 'vitest';
import { pickNearest } from '../../../../src/layer/point/pick';
import { PointLayer } from '../../../../src/layer/point';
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

const renderViewport = new WebMercatorViewport({ longitude: 0, latitude: 0, zoom: 3, bearing: 0, pitch: 0 }, 400, 300);

describe('pickNearest', () => {
  const positions = new Float32Array([10, 10, 50, 50, 90, 90]);

  it('命中最近点', () => {
    expect(pickNearest(positions, [51, 52], identityViewport, 5)).toBe(1);
    expect(pickNearest(positions, [8, 9], identityViewport, 5)).toBe(0);
  });

  it('超出半径未命中', () => {
    expect(pickNearest(positions, [70, 70], identityViewport, 5)).toBeNull();
  });

  it('空数据未命中', () => {
    expect(pickNearest(new Float32Array(0), [0, 0], identityViewport, 5)).toBeNull();
  });

  it('逐要素尺寸参与半径', () => {
    const sizes = new Float32Array([2, 20]);
    expect(pickNearest(positions, [52, 48], identityViewport, sizes)).toBe(1);
    expect(pickNearest(positions, [15, 5], identityViewport, sizes)).toBeNull();
  });
});

describe('PointLayer', () => {
  const data = tableFromGeoJSON({
    type: 'FeatureCollection',
    features: [{ type: 'Feature', geometry: { type: 'Point', coordinates: [10, 10] }, properties: { size: 3 } }],
  });

  it.each([
    { shape: 'circle', hit: null, stroke: false },
    { shape: 'square', hit: 0, stroke: true },
    { shape: 'diamond', hit: null, stroke: true },
  ] as const)('绘制并按 $shape 形状拾取', ({ shape, hit, stroke }) => {
    const device = new NullDevice({});
    const pass = device.beginRenderPass({});
    const draw = vi.spyOn(Model.prototype, 'draw');
    const layer = new PointLayer(data, {
      shape,
      radius: { field: 'size' },
      ...(stroke ? { strokeWidth: 1, stroke: '#ffffff' } : {}),
    });
    try {
      layer.draw(pass, renderViewport);
      expect(draw).not.toHaveBeenCalled();
      layer.build({ device, viewport: renderViewport, invalidate: vi.fn() });
      layer.draw(pass, renderViewport);
      expect(draw).toHaveBeenCalledOnce();
      expect((draw.mock.contexts[0] as Model).bufferLayout.some(({ name }) => name === 'a_stroke_width')).toBe(stroke);
      expect(layer.pick([14, 14], identityViewport)).toBe(hit);
      expect(layer.pick([10, 10], identityViewport)).toBe(0);
      layer.destroy();
      layer.draw(pass, renderViewport);
      expect(draw).toHaveBeenCalledOnce();
    } finally {
      draw.mockRestore();
      pass.end();
      layer.destroy();
      device.destroy();
    }
  });

  it('空图层不分配顶点缓冲', () => {
    const device = new NullDevice({});
    const createBuffer = vi.spyOn(device, 'createBuffer');
    const layer = new PointLayer(tableFromGeoJSON({ type: 'FeatureCollection', features: [] }));
    try {
      layer.build({ device, viewport: renderViewport, invalidate: vi.fn() });
      expect(createBuffer).not.toHaveBeenCalled();
    } finally {
      layer.destroy();
      device.destroy();
    }
  });
});
