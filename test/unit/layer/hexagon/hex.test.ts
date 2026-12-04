import { describe, it, expect } from 'vitest';
import { hexKey, hexCenter, hexCorners } from '../../../../src/layer/hexagon/hex';

describe('六边形网格数学', () => {
  it('中心往返键稳定', () => {
    for (const key of ['0:0', '3:-2', '-5:7', '12:9']) {
      const [cx, cy] = hexCenter(key, 50000);
      expect(hexKey(cx, cy, 50000)).toBe(key);
    }
  });

  it('六个角、尖顶（上下顶点距中心 r）', () => {
    const corners = hexCorners(0, 0, 100);
    expect(corners.length).toBe(6);
    const ys = corners.map(([, y]) => Math.abs(y));
    expect(Math.max(...ys)).toBeCloseTo(100, 6);
  });

  it('近点同格、远点异格', () => {
    expect(hexKey(0, 0, 50000)).toBe(hexKey(3000, 2000, 50000));
    expect(hexKey(0, 0, 50000)).not.toBe(hexKey(150000, 0, 50000));
  });
});
