import { describe, it, expect } from 'vitest';
import { densifyArc, densifyPath, sampleGlobeSegment } from '../../../../src/layer/utils/geodesic';
import type { Point } from '../../../../src/layer/utils/geometry';

describe('大圆插值 densifyArc', () => {
  it('端点保持不变', () => {
    const arc = densifyArc([116.4, 39.9], [121.47, 31.23]);
    expect(arc[0][0]).toBeCloseTo(116.4, 6);
    expect(arc[0][1]).toBeCloseTo(39.9, 6);
    expect(arc[arc.length - 1][0]).toBeCloseTo(121.47, 6);
    expect(arc[arc.length - 1][1]).toBeCloseTo(31.23, 6);
  });

  it('北半球东西向大圆中点比直线中点更偏北', () => {
    const arc = densifyArc([110, 40], [120, 40]);
    const mid = arc[Math.floor(arc.length / 2)];
    expect(mid[1]).toBeGreaterThan(40);
  });

  it('近邻点退化为原两点', () => {
    expect(densifyArc([116, 39], [116, 39])).toEqual([[116, 39], [116, 39]]);
  });

  it('对跖点生成稳定且有限的路径', () => {
    const points = densifyArc([0, 0], [180, 0]);
    expect(points.length).toBeGreaterThan(2);
    expect(points.every((point) => point.every(Number.isFinite))).toBe(true);
    expect(new Set(points.map((point) => point.join(','))).size).toBeGreaterThan(4);
  });

  it('跨日期变更线时保持经度连续', () => {
    const points = densifyArc([179, 0], [-179, 0]);
    for (let index = 1; index < points.length; index++) {
      expect(Math.abs(points[index][0] - points[index - 1][0])).toBeLessThan(180);
    }
  });
});

describe('path sampling', () => {
  it('keeps each shared endpoint once when joining densified arcs', () => {
    const path: Point[] = [[0, 0], [10, 0], [10, 10]];
    const samples = densifyPath(path);

    expect(samples[0]).toEqual(path[0]);
    expect(samples.at(-1)).toEqual(path[2]);
    expect(samples).toHaveLength(densifyArc(path[0], path[1]).length + densifyArc(path[1], path[2]).length - 1);
    expect(samples.filter(([x, y]) => Math.abs(x - 10) < 1e-8 && Math.abs(y) < 1e-8)).toHaveLength(1);
    expect(densifyPath([path[0]])).toEqual([path[0]]);
  });

  it('emits globe samples with their interpolation fraction and no duplicate end', () => {
    const samples: Array<[Point, number]> = [];
    sampleGlobeSegment([10, 20], [16, 20], (point, t) => samples.push([point, t]));

    expect(samples).toEqual([[[10, 20], 0], [[12, 20], 1 / 3], [[14, 20], 2 / 3]]);
  });
});
