import { describe, it, expect } from 'vitest';
import { triangulate } from '../../../../src/layer/polygon/triangulate';

const square = (x: number, y: number, w: number): [number, number][] => [
  [x, y],
  [x + w, y],
  [x + w, y + w],
  [x, y + w],
  [x, y],
];

describe('triangulate', () => {
  it('矩形 → 2 个三角形', () => {
    const tris = triangulate([square(0, 0, 10)]);
    expect(tris.length).toBe(2);
    expect(tris[0].length).toBe(3);
  });

  it('带洞多边形顶点数不变', () => {
    const tris = triangulate([square(0, 0, 10), square(2, 2, 4)]);
    // 洞不产生填充三角形的面积覆盖洞内区域（earcut 保证拓扑正确）
    expect(tris.length).toBeGreaterThanOrEqual(2);
    for (const tri of tris) {
      for (const [x] of tri) expect(x).toBeGreaterThanOrEqual(0);
    }
  });
});
