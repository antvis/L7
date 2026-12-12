import { describe, expect, it } from 'vitest';
import { rasterValue } from '../../../../src/layer/utils/raster';

describe('rasterValue', () => {
  it('计算波段四则运算，并处理除数为零的像元', () => {
    expect(rasterValue('band', 8, NaN)).toBe(8);
    expect(rasterValue('add', 8, 2)).toBe(10);
    expect(rasterValue('subtract', 8, 2)).toBe(6);
    expect(rasterValue('multiply', 8, 2)).toBe(16);
    expect(rasterValue('divide', 8, 2)).toBe(4);
    expect(rasterValue('divide', 8, 0)).toBeNull();
    expect(rasterValue('normalizedDifference', 0, 0)).toBeNull();
  });
});
