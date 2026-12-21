import { describe, it, expect } from 'vitest';
import {
  EARTH_WIDTH,
  toMercatorMeters,
  fromMercatorMeters,
  aggregateCells,
  buildCellVertices,
  pickCell,
  type AggregatedCell,
} from '../../../../src/layer/utils/aggregate';
import type { Viewport } from '../../../../src/engine/camera';

const identityViewport: Viewport = {
  width: 1000,
  height: 1000,
  dpr: 1,
  project: (lngLat) => [lngLat[0], lngLat[1]],
  unproject: (pixel) => [pixel[0], pixel[1]],
};

describe('墨卡托米换算', () => {
  it('原点对应世界中心', () => {
    const [x, y] = toMercatorMeters(0, 0);
    expect(x).toBeCloseTo(EARTH_WIDTH / 2, 0);
    expect(y).toBeCloseTo(EARTH_WIDTH / 2, 0);
  });

  it('往返一致', () => {
    const [x, y] = toMercatorMeters(116.4, 39.9);
    const [lng, lat] = fromMercatorMeters(x, y);
    expect(lng).toBeCloseTo(116.4, 6);
    expect(lat).toBeCloseTo(39.9, 6);
  });
});

describe('aggregateCells', () => {
  const squareKey = (x: number, y: number) => `${Math.floor(x / 50000)}:${Math.floor(y / 50000)}`;

  it('同格点聚合计数、异格分箱', () => {
    const positions = new Float32Array([100, 0, 100.1, 0, 101, 0]);
    const weights = new Float32Array([1, 2, 3]);
    const cells = aggregateCells(positions, weights, squareKey, () => []);
    expect(cells.length).toBe(2);
    const counts = cells.map((c) => c.stats.count).sort();
    expect(counts).toEqual([1, 2]);
    const sums = cells.map((c) => c.stats.weightSum).sort();
    expect(sums).toEqual([3, 3]);
  });
});

describe('buildCellVertices', () => {
  it('凸环扇形剖分：四边形 → 2 三角形 6 顶点', () => {
    const cells: AggregatedCell[] = [
      { ring: [[0, 0], [10, 0], [10, 10], [0, 10]], stats: { count: 1, weightSum: 1 }, centerLongitude: 5 },
    ];
    const { positions, vertColors } = buildCellVertices(
      cells,
      new Float32Array([1, 0, 0, 1]),
    );
    expect(Array.from(positions)).toEqual([0, 0, 5, 10, 0, 5, 10, 10, 5, 0, 0, 5, 10, 10, 5, 0, 10, 5]);
    expect(vertColors.length).toBe(24); // 6 顶点 × 4
  });
});

describe('pickCell', () => {
  const cells: AggregatedCell[] = [
    { ring: [[0, 0], [10, 0], [10, 10], [0, 10]], stats: { count: 1, weightSum: 1 }, centerLongitude: 5 },
  ];

  it('环内命中环外不中', () => {
    expect(pickCell(cells, [5, 5], identityViewport)).toBe(0);
    expect(pickCell(cells, [15, 5], identityViewport)).toBeNull();
  });
});
