import { NullDevice } from '@luma.gl/core/test-utils';
import { Model } from '@luma.gl/engine';
import { describe, expect, it, vi } from 'vitest';
import { WebMercatorViewport } from '../../../../src/engine';
import { PointCloudLayer } from '../../../../src/layer/point-cloud';

describe('PointCloudLayer', () => {
  it('以米制 XYZ 坐标创建单 buffer 点云', async () => {
    const device = new NullDevice({});
    const layer = new PointCloudLayer({
      id: 'cloud',
      coordinates: [121.49, 31.24, 10],
      data: {
        positions: new Float32Array([0, 0, 0, 10, 20, 30]),
        colors: new Uint8Array([255, 0, 0, 0, 255, 0]),
      },
      pointDiameter: 3,
    });
    const viewport = new WebMercatorViewport(
      { longitude: 121.49, latitude: 31.24, zoom: 14, bearing: 0, pitch: 45 },
      640,
      480,
    );
    const draw = vi.spyOn(Model.prototype, 'draw').mockImplementation(function (this: Model) {
      expect(this.props.vertexCount).toBe(2);
      expect(this.props.uniforms.u_anchor).toEqual([121.49, 31.24, 10]);
      expect(this.props.uniforms.u_point_size).toBe(3);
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
});
