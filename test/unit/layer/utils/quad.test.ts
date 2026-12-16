import { describe, it, expect } from 'vitest';
import { boundsToCoordinates, buildImageQuad } from '../../../../src/layer/utils/quad';

describe('buildImageQuad', () => {
  it('两个三角形共 6 顶点', () => {
    const { positions, uvs } = buildImageQuad([
      [0, 10],
      [10, 10],
      [10, 0],
      [0, 0],
    ]);
    expect(positions.length).toBe(12);
    expect(uvs.length).toBe(12);
  });

  it('角序与 UV：左上角取 (0,0)，图像正立', () => {
    const { positions, uvs } = buildImageQuad([
      [0, 10], // 左上
      [10, 10], // 右上
      [10, 0], // 右下
      [0, 0], // 左下
    ]);
    // 第一顶点 = 左上角 + uv(0,0)
    expect([...positions.slice(0, 2)]).toEqual([0, 10]);
    expect([...uvs.slice(0, 2)]).toEqual([0, 0]);
    // 第三顶点 = 右下角 + uv(1,1)
    expect([...positions.slice(4, 6)]).toEqual([10, 0]);
    expect([...uvs.slice(4, 6)]).toEqual([1, 1]);
    // 末顶点 = 左下角 + uv(0,1)
    expect([...positions.slice(10, 12)]).toEqual([0, 0]);
    expect([...uvs.slice(10, 12)]).toEqual([0, 1]);
  });

  it('拒绝非有限 bounds', () => {
    expect(() => boundsToCoordinates([0, 0, Number.NaN, 1])).toThrow('four finite numbers');
  });
});

describe('boundsToCoordinates', () => {
  const corners = {
    topLeft: [0, 10],
    topRight: [10, 11],
    bottomRight: [10, 0],
    bottomLeft: [1, 1],
  } satisfies Parameters<typeof boundsToCoordinates>[0];

  it('按纹理顶点顺序保留具名四角', () => {
    expect(boundsToCoordinates(corners)).toEqual([[0, 10], [10, 11], [10, 0], [1, 1]]);
  });

  it.each(Object.keys(corners))('拒绝无效的 %s 坐标', (corner) => {
    expect(() => boundsToCoordinates({ ...corners, [corner]: [0] })).toThrow('four corners with finite coordinates');
  });
});
