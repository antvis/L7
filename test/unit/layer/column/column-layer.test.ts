import { Model } from '@luma.gl/engine';
import { NullDevice } from '@luma.gl/core/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { GlobeViewport, CartesianViewport, WebMercatorViewport } from '../../../../src/engine';
import { ColumnLayer } from '../../../../src/layer/column';
import { tableFromGeoJSON } from '../../../../src/source';

const data = tableFromGeoJSON({
  type: 'FeatureCollection',
  features: [
    {
      geometry: { type: 'Point', coordinates: [116, 39] },
      properties: { height: 300, radius: 80 },
    },
  ],
});
const camera = { longitude: 116, latitude: 39, zoom: 0, bearing: 0, pitch: 0 };

describe('ColumnLayer', () => {
  it('支持高程和半径字段通道', () => {
    const layer = new ColumnLayer(data, {
      id: 'columns',
      pickable: true,
      elevation: { field: 'height' },
      radius: { field: 'radius' },
    });
    expect(layer.id).toBe('columns');
    expect(layer.pickable).toBe(true);
    expect(layer).toMatchObject({ elevations: Float32Array.of(300), radii: Float32Array.of(80) });
  });

  it('按投影换算拾取半径，保留远距离下的最小拾取范围', () => {
    const layer = new ColumnLayer(data, { radius: { field: 'radius' } });
    const cartesian = new CartesianViewport(camera, 400, 300, 1);
    const mercator = new WebMercatorViewport(camera, 400, 300);
    const zoomed = new WebMercatorViewport({ ...camera, zoom: 15 }, 400, 300);

    expect(layer.pick(cartesian.project([195, 39]), cartesian)).toBe(0);
    expect(layer.pick(cartesian.project([197, 39]), cartesian)).toBeNull();
    const [x, y] = mercator.project([116, 39]);
    expect(layer.pick([x + 2.5, y], mercator)).toBe(0);
    expect(layer.pick([x + 4, y], mercator)).toBeNull();
    const [zx, zy] = zoomed.project([116, 39]);
    expect(layer.pick([zx + 20, zy], zoomed)).toBe(0);
    expect(layer.pick([zx + 80, zy], zoomed)).toBeNull();
    const globe = new GlobeViewport({ ...camera, longitude: -64, latitude: -39 }, 400, 300, 1);
    expect(layer.pick(globe.project([116, 39]), globe)).toBeNull();
  });

  it('仅在构建成功后绘制，销毁后不再提交模型', () => {
    const device = new NullDevice({});
    const viewport = new CartesianViewport(camera, 400, 300, 1);
    const context = { device, viewport, invalidate: () => {} };
    const pass = device.beginRenderPass({});
    const draw = vi.spyOn(Model.prototype, 'draw');
    const layer = new ColumnLayer(data, { fill: '#ff0000' });
    const empty = new ColumnLayer(tableFromGeoJSON({ type: 'FeatureCollection', features: [] }));
    try {
      layer.draw(pass, viewport);
      empty.build(context);
      empty.draw(pass, viewport);
      expect(draw).not.toHaveBeenCalled();

      layer.build(context);
      layer.draw(pass, viewport);
      expect(draw).toHaveBeenCalledOnce();
      layer.destroy();
      layer.draw(pass, viewport);
      expect(draw).toHaveBeenCalledOnce();
    } finally {
      pass.end();
      layer.destroy();
      empty.destroy();
      device.destroy();
      draw.mockRestore();
    }
  });
});
