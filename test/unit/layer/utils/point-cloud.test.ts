import { describe, expect, it } from 'vitest';
import '../../../../src/loader/point-cloud';
import {
  buildPointCloudAttributes,
  buildPointCloudChunks,
  loadPointCloud,
  selectPointCloudLod,
} from '../../../../src/layer/utils/point-cloud';

describe('point cloud data', () => {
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
