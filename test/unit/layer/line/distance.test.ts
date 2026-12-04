import { describe, it, expect } from 'vitest';
import { distToSegmentSq } from '../../../../src/layer/line/distance';

describe('distToSegmentSq', () => {
  it('点到水平线段距离', () => {
    expect(distToSegmentSq([50, 12], [10, 10], [90, 10])).toBe(4);
    expect(distToSegmentSq([5, 10], [10, 10], [90, 10])).toBe(25); // 端点外
  });

  it('零长度线段不产生 NaN', () => {
    expect(distToSegmentSq([12, 10], [10, 10], [10, 10])).toBe(4);
  });
});
