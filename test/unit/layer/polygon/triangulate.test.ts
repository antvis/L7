import { describe, it, expect, vi } from 'vitest';
import { forEachTriangle } from '../../../../src/layer/polygon/triangulate';
import type { Point } from '../../../../src/layer/utils';

const square = (x: number, y: number, w: number): [number, number][] => [
  [x, y],
  [x + w, y],
  [x + w, y + w],
  [x, y + w],
  [x, y],
];

describe('forEachTriangle', () => {
  it('矩形 → 2 个三角形', () => {
    const write = vi.fn();
    forEachTriangle([square(0, 0, 10)], write);
    expect(write).toHaveBeenCalledTimes(2);
  });

  it('保留多边形洞的面积', () => {
    let area = 0;
    forEachTriangle([square(0, 0, 10), square(2, 2, 4)], (a: Point, b: Point, c: Point) => {
      area += Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / 2;
    });
    expect(area).toBe(84);
  });
});
