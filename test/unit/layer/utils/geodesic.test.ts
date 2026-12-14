import { describe, it, expect } from 'vitest';
import { densifyArc, densifyPath, elevateArcPath, sampleGlobeSegment, scaleArcPath } from '../../../../src/layer/utils/geodesic';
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

describe('arc paths', () => {
  it('uses the requested arc height between each pair of waypoints', () => {
    const path = elevateArcPath([[170, 10], [-170, 10], [-165, 15]], 2000);
    const elevations = path.map((position) => position[2] ?? 0);

    expect(elevations.filter((height) => height === 0)).toHaveLength(3);
    expect(elevations.filter((height) => height === 2000)).toHaveLength(2);
    expect(path[8][0]).toBeCloseTo(180);
    expect(path.at(-1)).toEqual([-165, 15]);
  });

  it('matches deck.gl v9.4 distances and sampled profiles at equal endpoint heights', () => {
    const short = scaleArcPath([[0, 0], [2, 0]], 1);
    const long = scaleArcPath([[0, 0], [20, 0]], 1);
    const dateLine = scaleArcPath([[170, 0], [-170, 0]], 1);
    const fraction = 13 / 49;
    const t = fraction ** 2 * (3 - 2 * fraction);
    const distance = 20 * Math.PI / 180 * 6_370_972;
    const expectedHeight = distance * Math.sqrt(t * (1 - t));

    expect(long).toHaveLength(50);
    expect(long[13][0]).toBeCloseTo(20 * t);
    expect(long[13][2]).toBeCloseTo(expectedHeight);
    expect(short[13][2]).toBeCloseTo(expectedHeight / 10);
    expect(dateLine[13][2]).toBeCloseTo(expectedHeight);
    expect(dateLine[13][0]).toBeCloseTo(170 + 20 * t);
    expect(dateLine[36][0]).toBeCloseTo(-170 - 20 * t);
  });

  it('matches deck.gl at unequal heights in both directions and interpolates linearly at zero scale', () => {
    const low: [number, number, number] = [0, 0, 400];
    const high: [number, number, number] = [0.01, 0, 1600];
    const ascending = scaleArcPath([low, high], 0.8);
    const descending = scaleArcPath([high, low], 0.8);
    const fraction = 19 / 49;
    const t = fraction ** 2 * (3 - 2 * fraction);
    const dh = 0.8 * 0.01 * Math.PI / 180 * 6_370_972;
    const expected = 400 + dh * Math.sqrt(t * (1 + (1200 / dh) ** 2 - t));

    expect(ascending[0]).toEqual(low);
    expect(ascending.at(-1)).toEqual(high);
    expect(ascending[19][2]).toBeCloseTo(expected);
    expect(descending[30][2]).toBeCloseTo(expected);
    expect(scaleArcPath([low, high], 0)[19][2]).toBeCloseTo(400 + 1200 * t);
  });
});
