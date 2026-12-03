import { describe, it, expect } from 'vitest';
import { tableFromGeoJSON } from '../../../src/source/geojson';
import { resolveAccessor, resolveColors, resolveFloats } from '../../../src/layer/utils/attributes';

const data = tableFromGeoJSON({
  type: 'FeatureCollection',
  features: [
    { type: 'Feature', geometry: { type: 'Point', coordinates: [0, 0] }, properties: { v: 5 } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [1, 1] }, properties: { v: 10 } },
  ],
});

describe('值映射（deck.gl accessor 模式）', () => {
  it('常量 → 逐要素填充', () => {
    expect(resolveAccessor(data, 3)).toEqual([3, 3]);
  });

  it('函数 → 逐要素求值，可读 properties 与 index', () => {
    const fn = (d: { properties: Record<string, unknown> | null }, i: number) =>
      (d.properties!.v as number) + i;
    expect(resolveAccessor(data, fn)).toEqual([5, 11]);
  });

  it('颜色常量 → RGBA，alpha 乘 opacity', () => {
    const colors = resolveColors(data, '#ff0000', 0.5);
    expect([...colors]).toEqual([1, 0, 0, 0.5, 1, 0, 0, 0.5]);
  });

  it('颜色函数 → 逐要素 RGBA', () => {
    const colors = resolveColors(data, (d) => ((d.properties!.v as number) > 6 ? '#00ff00' : '#ff0000'));
    expect([...colors.slice(0, 4)]).toEqual([1, 0, 0, 1]);
    expect([...colors.slice(4, 8)]).toEqual([0, 1, 0, 1]);
  });

  it('数值 → Float32Array', () => {
    expect([...resolveFloats(data, (d) => d.properties!.v as number)]).toEqual([5, 10]);
  });
});
