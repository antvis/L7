import { describe, it, expect } from 'vitest';
import { densifyArc } from '../../../src/layer/line/arc';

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
});
