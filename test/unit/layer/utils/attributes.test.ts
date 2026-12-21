import { describe, it, expect } from 'vitest';
import { tableFromGeoJSON } from '../../../../src/source/geojson';
import {
  resolveAccessor,
  resolveColors,
  resolveColorsFrom,
  resolveFloats,
  resolveValuesFrom,
  type ScaleSpec,
} from '../../../../src/layer/utils/attributes';

const data = tableFromGeoJSON({
  type: 'FeatureCollection',
  features: [
    { type: 'Feature', geometry: { type: 'Point', coordinates: [0, 0] }, properties: { v: 5 } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [1, 1] }, properties: { v: 10 } },
  ],
});

describe('data-driven scales', () => {
  const numericCases: Array<{
    name: string;
    values: unknown[];
    scale: ScaleSpec<number>;
    expected: number[];
  }> = [
    {
      name: 'log spacing and non-positive inputs',
      values: [0, 1, 10, 100],
      scale: { type: 'log', domain: [1, 100], range: [0, 2], unknown: -1 },
      expected: [-1, 0, 1, 2],
    },
    {
      name: 'signed square-root spacing',
      values: [-9, -4, 0, 4, 9],
      scale: { type: 'sqrt', domain: [-9, 9], range: [0, 6] },
      expected: [0, 1, 3, 5, 6],
    },
    {
      name: 'quantize cutoffs and values outside the domain',
      values: [-10, 0, 24, 25, 49, 50, 75, 100, 110],
      scale: { type: 'quantize', domain: [0, 100], range: [1, 2, 3, 4] },
      expected: [1, 1, 1, 2, 2, 3, 4, 4, 4],
    },
    {
      name: 'threshold cutoffs and invalid measurements',
      values: [-1, 0, 9, 10, 19, 20, NaN],
      scale: { type: 'threshold', domain: [0, 10, 20], range: [1, 2, 3, 4], unknown: 0 },
      expected: [1, 2, 2, 3, 3, 4, 0],
    },
    {
      name: 'inferred ordinal categories in encounter order',
      values: ['west', 'east', 'west', 'north', null],
      scale: { type: 'ordinal', range: [1, 2], unknown: 0 },
      expected: [1, 2, 1, 1, 0],
    },
    {
      name: 'explicit ordinal categories without coercing booleans',
      values: [false, 'false', 0, true],
      scale: { type: 'ordinal', domain: [true, false, 'false', 0], range: [1, 2, 3, 4] },
      expected: [2, 3, 4, 1],
    },
    {
      name: 'inferred boolean ordinal categories in encounter order',
      values: [false, true, false, null],
      scale: { type: 'ordinal', range: [1, 2], unknown: 0 },
      expected: [1, 2, 1, 0],
    },
    {
      name: 'the midpoint of a degenerate numeric domain',
      values: [8, 8],
      scale: { type: 'linear', range: [0, 10] },
      expected: [5, 5],
    },
  ];

  it.each(numericCases)('handles $name', ({ values, scale, expected }) => {
    const mapped = resolveValuesFrom((index) => ({ value: values[index] }), values.length, { field: 'value', scale });
    expect(mapped).toEqual(expected.map((value) => expect.closeTo(value, 8)));
  });

  it('uses the channel fallback for a missing nested field before the scale unknown', () => {
    const rows = [{ stats: { count: 0 } }, { stats: null }, null];
    expect(resolveValuesFrom((index) => rows[index], rows.length, {
      field: 'stats.count', fallback: 7, scale: { type: 'identity', unknown: -1 },
    })).toEqual([0, 7, 7]);
  });

  it('treats properties as an ordinary path segment', () => {
    const rows = [{ count: 5, properties: { count: 9 } }, { count: 10 }];
    expect(resolveValuesFrom((index) => rows[index], rows.length, {
      field: 'properties.count', fallback: 0,
    })).toEqual([9, 0]);
  });

  it('blocks inherited properties and __proto__ paths while allowing own constructor and prototype data fields', () => {
    const inherited = Object.create({ secret: 42 }) as Record<string, unknown>;
    inherited.safe = JSON.parse('{"value": 7, "__proto__": 1}') as Record<string, unknown>;
    const ownKeys = JSON.parse(
      '{"__proto__": 11, "constructor": "my-feature", "prototype": "custom-value"}',
    ) as Record<string, unknown>;

    for (const field of [
      'secret',
      'constructor',
      'toString',
      'safe.toString',
      'safe.constructor',
      'safe.__proto__',
    ]) {
      expect(resolveValuesFrom(() => inherited, 1, { field, fallback: -1 })).toEqual([-1]);
    }
    expect(resolveValuesFrom(() => ownKeys, 1, { field: '__proto__', fallback: -1 })).toEqual([-1]);

    expect(resolveValuesFrom(() => inherited, 1, { field: 'safe.value' })).toEqual([7]);
    expect(resolveValuesFrom(() => ownKeys, 1, { field: 'constructor' })).toEqual(['my-feature']);
    expect(resolveValuesFrom(() => ownKeys, 1, { field: 'prototype' })).toEqual(['custom-value']);

    const nestedGeoJson = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          geometry: { type: 'Point', coordinates: [0, 0] },
          properties: JSON.parse('{"nested": {"value": 9, "__proto__": 1}}') as Record<string, unknown>,
        },
      ],
    });
    expect(resolveAccessor(nestedGeoJson, { field: 'nested.value' })).toEqual([9]);
    expect(resolveAccessor(nestedGeoJson, { field: 'nested.__proto__', fallback: -1 })).toEqual([-1]);
  });

  it('interpolates RGB and alpha across multiple color stops before applying opacity', () => {
    const colors = resolveColorsFrom((index) => ({ value: index * 25 }), 5, {
      field: 'value',
      scale: { type: 'linear', domain: [0, 100], range: ['#ff0000', [0, 0, 1, 0.5], '#00ff00'] },
    }, 0.5);

    expect([...colors]).toEqual([
      1, 0, 0, 0.5, 0.5, 0, 0.5, 0.375, 0, 0, 1, 0.25, 0, 0.5, 0.5, 0.375, 0, 1, 0, 0.5,
    ]);
  });

  it.each<{ scale: ScaleSpec<number>; error: string }>([
    { scale: { type: 'log', domain: [0, 10], range: [0, 1] }, error: 'domain must be greater than 0' },
    { scale: { type: 'linear', domain: [0, Infinity], range: [0, 1] }, error: 'two finite numbers' },
    { scale: { type: 'quantize', domain: [0, 10], range: [] }, error: 'non-empty range' },
    { scale: { type: 'threshold', domain: [5], range: [0] }, error: 'one more entry than its domain' },
    { scale: { type: 'ordinal', domain: [Infinity], range: [0] }, error: 'finite numbers' },
  ])('rejects an invalid $scale.type scale', ({ scale, error }) => {
    expect(() => resolveValuesFrom(() => ({ value: 5 }), 1, { field: 'value', scale })).toThrow(error);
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

  it('AI 字段通道直接读取要素属性', () => {
    expect(resolveAccessor<number>(data, { field: 'v' })).toEqual([5, 10]);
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
    ).toThrow('must be strictly increasing');
  });

  it('拒绝空字段、歧义通道和重复 ordinal domain', () => {
    expect(() => resolveAccessor(data, { field: '' })).toThrow('non-empty dot-separated path');
    expect(() =>
      resolveAccessor(data, { value: 1, field: 'v' } as never),
    ).toThrow('cannot specify both value and field');
    expect(() =>
      resolveAccessor(data, {
        field: 'v',
        scale: { type: 'ordinal', domain: [5, 5], range: [0, 1] },
      }),
    ).toThrow('must not contain duplicates');
  });

  it('数值通道拒绝非数字结果，避免静默生成 NaN', () => {
    expect(() => resolveFloats(data, { value: 'not-a-number' } as never)).toThrow('must resolve to finite numbers');
  });

  it('颜色常量 → RGBA，alpha 乘 opacity', () => {
    const colors = resolveColors(data, '#ff0000', 0.5);
    expect([...colors]).toEqual([1, 0, 0, 0.5, 1, 0, 0, 0.5]);
    expect([...resolveColors(data, [0, 1, 0, 0.5], 0.5)]).toEqual([0, 1, 0, 0.25, 0, 1, 0, 0.25]);
  });

  it('颜色函数 → 逐要素 RGBA', () => {
    const colors = resolveColors(data, (d) => ((d.properties!.v as number) > 6 ? '#00ff00' : '#ff0000'));
    expect([...colors.slice(0, 4)]).toEqual([1, 0, 0, 1]);
    expect([...colors.slice(4, 8)]).toEqual([0, 1, 0, 1]);
  });

  it('数值 → Float32Array', () => {
    expect([...resolveFloats(data, (d) => d.properties!.v as number)]).toEqual([5, 10]);
    expect([...resolveFloats(data, 2.5)]).toEqual([2.5, 2.5]);
    expect(() => resolveFloats(data, NaN)).toThrow('must resolve to finite numbers');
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
