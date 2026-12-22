import { NullDevice } from '@luma.gl/core/test-utils';
import { Model } from '@luma.gl/engine';
import { describe, expect, it, vi } from 'vitest';
import { GlobeViewport, CartesianViewport, WebMercatorViewport } from '../../../../src/engine';
import { PointCloudLayer } from '../../../../src/layer/point-cloud';

describe('PointCloudLayer', () => {
  it.each([[undefined, 2], [1.5, 3]])('以米制 XYZ 坐标绘制半径为 %s 的点云', async (radius, diameter) => {
    const device = new NullDevice({});
    const layer = new PointCloudLayer({
      id: 'cloud',
      coordinates: [121.49, 31.24, 10],
      data: {
        positions: new Float32Array([0, 0, 0, 10, 20, 30]),
        colors: new Uint8Array([255, 0, 0, 0, 255, 0]),
      },
      radius,
    });
    const viewport = new WebMercatorViewport(
      { longitude: 121.49, latitude: 31.24, zoom: 14, bearing: 0, pitch: 45 },
      640,
      480,
    );
    const draw = vi.spyOn(Model.prototype, 'draw').mockImplementation(function (this: Model) {
      expect(this.props.vertexCount).toBe(2);
      expect(this.props.uniforms.u_anchor).toEqual([121.49, 31.24, 10]);
      expect(this.props.uniforms.u_point_size).toBe(diameter);
      return true;
    });
    try {
      await layer.build({ device, viewport, invalidate: vi.fn() });
      const renderPass = device.beginRenderPass({});
      layer.draw(renderPass, viewport);
      renderPass.end();
      expect(draw).toHaveBeenCalledOnce();
      expect(layer.pickable).toBe(false);
    } finally {
      draw.mockRestore();
      layer.destroy();
      device.destroy();
    }
  });
  it.each(['cartesian', 'globe', 'mercator'] as const)('picks the original point in the %s projection', async (projection) => {
    const device = new NullDevice({});
    const camera = { longitude: 0, latitude: 0, zoom: projection === 'cartesian' ? 0 : 17, bearing: 0, pitch: 0 };
    const viewport = projection === 'cartesian' ? new CartesianViewport(camera, 640, 480, 2)
      : projection === 'globe' ? new GlobeViewport(camera, 640, 480, 2)
      : new WebMercatorViewport(camera, 640, 480, 2);
    const layer = new PointCloudLayer({
      coordinates: [0, 0],
      data: { positions: [1000, 0, 0, 0, 0, 0] },
      lod: true,
      radius: 4,
      pickable: true,
    });
    try {
      await layer.build({ device, viewport, invalidate: vi.fn() });
      expect(layer.pick(viewport.project([0, 0]), viewport)).toBeNull();
      const pass = device.beginRenderPass({});
      layer.draw(pass, viewport);
      pass.end();
      const [x, y] = viewport.project([0, 0]);
      expect(layer.pick([x + 7, y], viewport)).toBe(1);
      expect(layer.pick([x + 9, y], viewport)).toBeNull();
      expect(layer.pick([0, 0], viewport)).toBeNull();
    } finally {
      layer.destroy();
      device.destroy();
    }
  });

});
