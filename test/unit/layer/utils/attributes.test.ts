import { describe, it, expect } from 'vitest';
import { tableFromGeoJSON } from '../../../../src/source/geojson';
import {
  getLegendItems,
  resolveAccessor,
  resolveColors,
  resolveFloats,
  resolveValuesFrom,
} from '../../../../src/layer/utils/attributes';

const data = tableFromGeoJSON({
  type: 'FeatureCollection',
  features: [
    { type: 'Feature', geometry: { type: 'Point', coordinates: [0, 0] }, properties: { v: 5 } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [1, 1] }, properties: { v: 10 } },
  ],
});

describe('图例数据', () => {
  it('从数据推断类别，按渲染顺序循环使用色板', () => {
    expect(getLegendItems({ field: 'v', scale: { type: 'ordinal', range: ['#123'] } }, data)).toEqual([
      { label: '5', value: '#123' }, { label: '10', value: '#123' },
    ]);
  });

  it('使用阈值区间和备用值标注颜色', () => {
    const legend = getLegendItems({
      field: 'v',
      scale: { type: 'threshold', domain: [5, 10], range: ['#123', '#456', '#789'], unknown: '#fff' },
    });
    expect(legend).toEqual([
      { label: '< 5', value: '#123' }, { label: '5 – 10', value: '#456' },
      { label: '≥ 10', value: '#789' }, { label: '其他', value: '#fff' },
    ]);
  });

  it('连续比例尺的图例刻度与实际尺寸映射一致', () => {
    expect(getLegendItems({ field: 'v', scale: { type: 'log', domain: [1, 1000], range: [2, 5, 8, 11] } })).toEqual([
      { label: '1', value: 2 }, { label: '10', value: 5 },
      { label: '100', value: 8 }, { label: '1000', value: 11 },
    ]);
    expect(getLegendItems({ field: 'v', scale: { type: 'sqrt', domain: [-16, 16], range: [1, 3, 5] } })[1]).toEqual({ label: '0', value: 3 });
  });

  it('从数据推断等分区间，并处理相等的端点', () => {
    expect(getLegendItems({ field: 'v', scale: { type: 'quantize', range: [2, 6] } }, data)).toEqual([
      { label: '5 – 7.5', value: 2 }, { label: '7.5 – 10', value: 6 },
    ]);
    expect(getLegendItems({ field: 'v', scale: { type: 'linear', domain: [5, 5], range: [2, 6] } })).toEqual([
      { label: '5', value: 4 },
    ]);
  });

  it('为常量、恒等映射和函数映射生成去重图例', () => {
    expect(getLegendItems({ value: '#123' })).toEqual([{ label: '#123', value: '#123' }]);
    expect(getLegendItems({ field: 'v' }, data)).toEqual([{ label: '5', value: 5 }, { label: '10', value: 10 }]);
    expect(getLegendItems(() => 3, data)).toEqual([{ label: '3', value: 3 }]);
  });
});

describe('值映射（deck.gl accessor 模式）', () => {
  it('常量 → 逐要素填充', () => {
    expect(resolveAccessor(data, 3)).toEqual([3, 3]);
  });

  it('函数 → 逐要素求值，可读 properties 与 index', () => {
    const fn = (d: { properties: Record<string, unknown> }, i: number) =>
      (d.properties.v as number) + i;
    expect(resolveAccessor(data, fn)).toEqual([5, 11]);
  });

  it('AI 常量通道 { value } 可序列化求值', () => {
    expect(resolveAccessor(data, { value: 7 })).toEqual([7, 7]);
  });

  it('AI 字段通道读取 properties，支持显式 properties. 前缀', () => {
    expect(resolveAccessor<number>(data, { field: 'v' })).toEqual([5, 10]);
    expect(resolveAccessor<number>(data, { field: 'properties.v' })).toEqual([5, 10]);
  });

  it('线性比例尺默认允许外推', () => {
    expect(
      resolveAccessor<number>(data, {
        field: 'v',
        scale: { type: 'linear', domain: [0, 5], range: [0, 10] },
      }),
    ).toEqual([10, 20]);
  });

  it('线性比例尺可显式 clamp', () => {
    expect(
      resolveAccessor<number>(data, {
        field: 'v',
        scale: { type: 'linear', domain: [0, 5], range: [0, 10], clamp: true },
      }),
    ).toEqual([10, 10]);
  });

  it('ordinal 比例尺稳定映射分类颜色', () => {
    const colors = resolveColors(data, {
      field: 'v',
      scale: { type: 'ordinal', domain: [5, 10], range: ['#ff0000', '#00ff00'] },
    });
    expect([...colors.slice(0, 4)]).toEqual([1, 0, 0, 1]);
    expect([...colors.slice(4, 8)]).toEqual([0, 1, 0, 1]);
  });

  it('字段缺失且无 fallback 时给出确定错误', () => {
    expect(() => resolveAccessor(data, { field: 'missing' })).toThrow('fallback');
  });

  it('拒绝会被静默忽略的 identity domain/range', () => {
    expect(() =>
      resolveAccessor(data, {
        field: 'v',
        scale: { range: [0, 1] },
      }),
    ).toThrow('scale.type');
  });

  it('threshold domain 必须严格递增', () => {
    expect(() =>
      resolveAccessor(data, {
        field: 'v',
        scale: { type: 'threshold', domain: [10, 5], range: [0, 1, 2] },
      }),
    ).toThrow('严格递增');
  });

  it('拒绝空字段、歧义通道和重复 ordinal domain', () => {
    expect(() => resolveAccessor(data, { field: '' })).toThrow('非空点路径');
    expect(() =>
      resolveAccessor(data, { value: 1, field: 'v' } as never),
    ).toThrow('同时配置');
    expect(() =>
      resolveAccessor(data, {
        field: 'v',
        scale: { type: 'ordinal', domain: [5, 5], range: [0, 1] },
      }),
    ).toThrow('重复值');
  });

  it('数值通道拒绝非数字结果，避免静默生成 NaN', () => {
    expect(() => resolveFloats(data, { value: 'not-a-number' } as never)).toThrow('有限数字');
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

  it('大数据推断 domain 不使用参数展开', () => {
    const length = 300_000;
    const values = resolveValuesFrom(
      (index) => ({ value: index }),
      length,
      { field: 'value', scale: { type: 'linear', range: [0, 1] } },
    );
    expect(values[0]).toBe(0);
    expect(values[length - 1]).toBe(1);
  });
});
