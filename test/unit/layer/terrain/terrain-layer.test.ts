import { NullDevice } from '@luma.gl/core/test-utils';
import { Model } from '@luma.gl/engine';
import { describe, expect, it, vi } from 'vitest';
import { TerrainLayer } from '../../../../src/layer/terrain';
import { WebMercatorViewport } from '../../../../src/engine';

const data = {
  bounds: [100, 20, 102, 22] as [number, number, number, number],
  width: 2,
  height: 2,
  elevations: [0, 10, 20, 30],
};

describe('TerrainLayer', () => {
  it('构建和绘制预解码 DEM 与贴地影像，销毁后停止绘制', async () => {
    const device = new NullDevice({});
    const view = new WebMercatorViewport({ longitude: 101, latitude: 21, zoom: 6, bearing: 0, pitch: 30 }, 400, 300);
    const layer = new TerrainLayer({
      data,
      elevationScale: 2,
      image: { width: 1, height: 1, pixels: [255, 0, 0, 255] },
    });
    const pass = device.beginRenderPass({});
    const texture = vi.spyOn(device, 'createTexture');
    const draw = vi.spyOn(Model.prototype, 'draw');
    try {
      expect(layer.id).toBe('terrain-layer');
      expect(layer.pickable).toBe(false);
      expect(layer.pick()).toBeNull();
      layer.draw(pass, view);
      expect(draw).not.toHaveBeenCalled();
      await layer.build({ device, viewport: view, invalidate: vi.fn() });
      expect(texture).toHaveBeenCalledWith(expect.objectContaining({ data: new Uint8Array([255, 0, 0, 255]) }));
      layer.draw(pass, view);
      expect(draw).toHaveBeenCalledOnce();
      expect((draw.mock.contexts[0] as unknown as { props: Record<string, unknown> }).props).toMatchObject({
        uniforms: { u_elevation_scale: 2, u_has_image: 1 },
      });
      layer.destroy();
      layer.draw(pass, view);
      expect(draw).toHaveBeenCalledOnce();
    } finally {
      draw.mockRestore();
      pass.end();
      layer.destroy();
      device.destroy();
    }
  });
});
