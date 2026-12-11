import { NullDevice } from '@luma.gl/core/test-utils';
import { Model } from '@luma.gl/engine';
import { describe, expect, it, vi } from 'vitest';
import { WebMercatorViewport } from '../../../../src/engine';
import { PointCloudLayer } from '../../../../src/layer/point-cloud';
import '../../../../src/loader/point-cloud';
import {
  buildPointCloudAttributes,
  buildPointCloudChunks,
  loadPointCloud,
  selectPointCloudLod,
} from '../../../../src/layer/utils';

describe('PointCloudLayer', () => {
  it('将逐点字节颜色转换为带透明度的 GPU 属性', () => {
    const attributes = buildPointCloudAttributes({
      positions: [0, 0, 0, 1, 2, 3],
      colors: [255, 0, 128, 0, 255, 64],
    }, '#ffffff', 0.5);
    expect(attributes.pointCount).toBe(2);
    expect(Array.from(attributes.colors)).toEqual([
      1, 0, expect.closeTo(128 / 255), 0.5,
      0, 1, expect.closeTo(64 / 255), 0.5,
    ]);
  });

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

  it('加载 ASCII PLY 点云', async () => {
    const ply = [
      'ply',
      'format ascii 1.0',
      'element vertex 2',
      'property float x',
      'property float y',
      'property float z',
      'property uchar red',
      'property uchar green',
      'property uchar blue',
      'end_header',
      '0 0 0 255 0 0',
      '1 2 3 0 255 0',
    ].join('\n');
    const data = await loadPointCloud(`data:text/plain,${encodeURIComponent(ply)}`);
    expect(Array.from(data.positions)).toEqual([-0.5, -1, 0, 0.5, 1, 3]);
    expect(Array.from(data.colors ?? [])).toEqual([255, 0, 0, 0, 255, 0]);
  });

  it('按固定空间块生成嵌套 LOD 点数', () => {
    const attributes = buildPointCloudAttributes({
      positions: Array.from({ length: 60 }, (_, index) => index * 20),
    }, '#ffffff', 1);
    const chunks = buildPointCloudChunks(attributes, true);
    expect(chunks.length).toBeGreaterThan(1);
    const counts = chunks[0].counts;
    expect(counts[0]).toBeLessThanOrEqual(counts[1]);
    expect(counts[1]).toBeLessThanOrEqual(counts[2]);
    expect(selectPointCloudLod(counts, 0.01, 0)).toBe(counts[0]);
    expect(selectPointCloudLod(counts, 0.05, 0)).toBe(counts[1]);
    expect(selectPointCloudLod(counts, 1, 0)).toBe(counts[2]);
  });
});
