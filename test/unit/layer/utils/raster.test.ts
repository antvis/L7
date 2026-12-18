import { describe, expect, it } from 'vitest';
import { rasterValue, renderRaster } from '../../../../src/layer/utils/raster';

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

  it('右波段是 NoData 或非有限值时不参与运算', () => {
    expect(rasterValue('subtract', 8, -9999, -9999)).toBeNull();
    expect(rasterValue('add', 8, Infinity)).toBeNull();
  });
});

describe('renderRaster', () => {
  it('将超出 domain 的值钳制到色带端点，无数据保持透明', () => {
    const result = renderRaster(
      { bounds: [0, 0, 5, 1], width: 5, height: 1, bands: [[-1, 5, 10, 11, -9999]], noData: -9999 },
      { operation: 'band', bands: [0], domain: [0, 10], colorRamp: ['#123', '#456', '#789'] },
    );

    expect([...result.pixels]).toEqual([
      17, 34, 51, 255,
      68, 85, 102, 255,
      119, 136, 153, 255,
      119, 136, 153, 255,
      0, 0, 0, 0,
    ]);
  });
});
