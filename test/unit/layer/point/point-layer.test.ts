import { WebMercatorViewport } from '../../../../src/engine';
import { NullDevice } from '@luma.gl/core/test-utils';
import { Model } from '@luma.gl/engine';
import { describe, it, expect, vi } from 'vitest';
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

describe('PointLayer', () => {
  const data = tableFromGeoJSON({
    type: 'FeatureCollection',
    features: [{ type: 'Feature', geometry: { type: 'Point', coordinates: [10, 10] }, properties: { size: 3, width: 10 } }],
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

  it('picks the outer stroke but not the glow', () => {
    const layer = new PointLayer(data, {
      radius: 10,
      strokeWidth: { field: 'width' },
      glow: { radius: 12 },
    });
    expect(layer.pick([24, 10], identityViewport)).toBe(0);
    expect(layer.pick([26, 10], identityViewport)).toBeNull();
  });

  it('脉冲更新渲染半径与拾取范围，并在周期结束后重置', () => {
    const device = new NullDevice({});
    const pass = device.beginRenderPass({});
    const now = vi.spyOn(performance, 'now').mockReturnValue(0);
    const draw = vi.spyOn(Model.prototype, 'draw');
    const invalidate = vi.fn();
    const layer = new PointLayer(data, { radius: 3, pulse: { duration: 1000, radiusScale: 3 } });
    try {
      layer.build({ device, viewport: renderViewport, invalidate });
      now.mockReturnValue(500);
      layer.draw(pass, renderViewport);
      expect((draw.mock.contexts[0] as unknown as { props: { uniforms: Record<string, unknown> } }).props.uniforms).toMatchObject({
        u_pulse_scale: 2, u_pulse_opacity: 0.5,
      });
      expect(layer.pick([17, 10], identityViewport)).toBe(0);
      expect(invalidate).toHaveBeenCalledOnce();
      now.mockReturnValue(1000);
      layer.draw(pass, renderViewport);
      expect(layer.pick([17, 10], identityViewport)).toBeNull();
      layer.destroy();
      layer.draw(pass, renderViewport);
      expect(invalidate).toHaveBeenCalledTimes(2);
    } finally {
      now.mockRestore();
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

  it('按稳定 ID 高亮重叠点，隐藏后可以拾取下方的点', () => {
    const overlapping = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: ['lower', 'upper'].map((id) => ({
        id, geometry: { type: 'Point' as const, coordinates: [10, 10] },
      })),
    });
    const device = new NullDevice({});
    const layer = new PointLayer(overlapping, { strokeWidth: 1 });
    const invalidate = vi.fn();
    try {
      layer.build({ device, viewport: renderViewport, invalidate });
      expect(layer.pick([10, 10], identityViewport)).toBe(1);
      expect(layer.getFeatureId(1)).toBe('upper');
      expect(layer.hasStableFeatureId('upper')).toBe(true);
      expect(layer.hasStableFeatureId(1)).toBe(false);

      layer.setFeatureHighlights(new Map([['upper', { fill: '#fff', stroke: '#000' }]]));
      expect(invalidate).toHaveBeenCalledOnce();
      layer.setFeatureStates(new Map([['upper', { visible: false }]]));
      expect(layer.pick([10, 10], identityViewport)).toBe(0);
      layer.setFeatureStates(new Map([['upper', null]]));
      expect(layer.pick([10, 10], identityViewport)).toBe(1);
    } finally {
      layer.destroy();
      device.destroy();
    }
  });
});
