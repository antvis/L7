import { describe, it, expect, vi } from 'vitest';
import { geojsonLoader, tableFromGeoJSON, type FeatureCollection } from '../../../src/source/geojson';
import { readPaths, readPolygons } from '../../../src/layer/utils/geometry';
import { getProperties } from '../../../src/utils/data';

const collection: FeatureCollection = {
  type: 'FeatureCollection',
  features: [
    { type: 'Feature', geometry: { type: 'Point', coordinates: [121.47, 31.23] } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [116.4, 39.9] } },
  ],
};

describe('geojsonLoader', () => {
  it('从 URL 加载 GeoJSON', async () => {
    const url = `data:application/geo+json,${encodeURIComponent(JSON.stringify(collection))}`;
    const data = await geojsonLoader(url);
    expect(data.length).toBe(2);
  });

  it('HTTP 请求失败时报告状态码，不把响应体当作 GeoJSON 加载', async () => {
    const response = new Response(JSON.stringify(collection), { status: 404 });
    const fetch = vi.spyOn(globalThis, 'fetch').mockResolvedValue(response);

    try {
      await expect(geojsonLoader('/stations.geojson')).rejects.toThrow('GeoJSON request failed: 404');
      expect(response.bodyUsed).toBe(false);
    } finally {
      fetch.mockRestore();
    }
  });

  it('空集合转换为没有几何类型的零行表', async () => {
    const empty = { type: 'FeatureCollection' as const, features: [] };
    const input = new TextEncoder().encode(JSON.stringify(empty));
    for (const data of [tableFromGeoJSON(empty), await geojsonLoader(input)]) {
      expect(data.length).toBe(0);
      expect(data.arrow.numRows).toBe(0);
      expect(data.geometryColumn).toBeUndefined();
    }
  });

  it('tableFromGeoJSON 直接接受 GeoJSON 对象', () => {
    const data = tableFromGeoJSON(collection);
    expect(data.length).toBe(2);
    const coords = data.arrow.getChild('geometry')!.getChildAt(0)!;
    expect(coords.get(0)).toBe(121.47);
    expect(coords.get(3)).toBe(39.9);
  });

  it('直接传入 features 数组时提示用 FeatureCollection 包装', () => {
    const input = collection.features as unknown as FeatureCollection;
    expect(() => tableFromGeoJSON(input)).toThrow("{ type: 'FeatureCollection', features }");
    expect(() => tableFromGeoJSON(input)).toThrow(TypeError);
  });

  it('坐标为 null 时报告原始要素索引和字段名', () => {
    const input = {
      ...collection,
      features: [
        collection.features[0],
        { type: 'Feature', geometry: { type: 'Point', coordinates: null } },
      ],
    } as unknown as FeatureCollection;
    expect(() => tableFromGeoJSON(input)).toThrow('[l7] features[1].geometry.coordinates must not be null');
    expect(() => tableFromGeoJSON(input)).toThrow(TypeError);
  });

  it('GeoJSON Point → GeoArrow 列存', async () => {
    const input = new TextEncoder().encode(JSON.stringify(collection));
    const data = await geojsonLoader(input);

    expect(data.length).toBe(2);
    expect(data.geometryColumn).toBe('geometry');

    const geometry = data.arrow.getChild('geometry');
    if (!geometry) throw new Error('Expected geometry column');
    expect(geometry.length).toBe(2);
    const coords = geometry.getChildAt(0);
    if (!coords) throw new Error('Expected coordinate values');
    expect(coords.get(0)).toBe(121.47);
    expect(coords.get(1)).toBe(31.23);
    expect(coords.get(2)).toBe(116.4);
    expect(coords.get(3)).toBe(39.9);
  });

  it('MultiPoint 展开为独立点行并保留原要素 ID 和属性', () => {
    const data = tableFromGeoJSON({ type: 'FeatureCollection', features: [
      { id: 'site', geometry: { type: 'MultiPoint', coordinates: [[1, 2], [3, 4]] }, properties: { name: 'site' } },
      { id: 0, geometry: { type: 'Point', coordinates: [5, 6] }, properties: { name: 'other' } },
    ] });
    expect(data.featureIds).toEqual(['site', 'site', 0]);
    expect([...data.arrow.getChild('geometry')!.getChildAt(0)!]).toEqual([1, 2, 3, 4, 5, 6]);
    expect([...data.arrow.getChild('properties')!].map((row) => row?.name)).toEqual(['site', 'site', 'other']);
  });

  it('混合二维点和三维多点时保留高程，二维点补零', () => {
    const data = tableFromGeoJSON({ type: 'FeatureCollection', features: [
      { geometry: { type: 'Point', coordinates: [1, 2] } },
      { geometry: { type: 'MultiPoint', coordinates: [[3, 4, 90], [5, 6, 0], [7, 8, -10]] } },
    ] });
    const coords = data.arrow.getChild('geometry')!.getChildAt(0)!;
    expect([...coords]).toEqual([1, 2, 0, 3, 4, 90, 5, 6, 0, 7, 8, -10]);
  });

  it('拒绝当前未支持的 GeoJSON 几何', () => {
    const unsupported = { type: 'FeatureCollection', features: [
      { geometry: { type: 'GeometryCollection', geometries: [] } },
    ] } as unknown as FeatureCollection;
    expect(() => tableFromGeoJSON(unsupported)).toThrow(/GeometryCollection/);
  });
});

describe('线/面几何解析', () => {
  it('同类单几何和多几何按原行号读取并保留 ID', () => {
    const path: [number, number][] = [[0, 0], [2, 1], [2, 2], [0, 0]];
    const lines = tableFromGeoJSON({ type: 'FeatureCollection', features: [
      { id: 'a', geometry: { type: 'LineString', coordinates: path } },
      { id: 0, geometry: { type: 'MultiLineString', coordinates: [path, path] } },
      { geometry: { type: 'LineString', coordinates: path } },
    ] });
    expect(lines.featureIds).toEqual(['a', 0, undefined]);
    expect(readPaths(lines)).toEqual([[path], [path, path], [path]]);
    const polygons: FeatureCollection = { type: 'FeatureCollection', features: [
      { geometry: { type: 'MultiPolygon', coordinates: [[path], [path]] } },
      { geometry: { type: 'Polygon', coordinates: [path] } },
    ] };
    expect(readPolygons(tableFromGeoJSON(polygons))).toEqual([[[path], [path]], [[path]]]);
    expect(() => tableFromGeoJSON({ ...polygons, features: [...polygons.features, { geometry: { type: 'Point', coordinates: [0, 0] } }] })).toThrow('Cannot mix MultiPolygon and Point geometries');
  });

  it('空集合可以经 UTF-8 数据入口载入', async () => {
    const table = await geojsonLoader(new TextEncoder().encode('{"type":"FeatureCollection","features":[]}'));
    expect(table.arrow.numRows).toBe(0);
    expect(readPaths(table)).toEqual([]);
    expect(readPolygons(table)).toEqual([]);
  });

  it('LineString → 嵌套 List 行可原样读回', () => {
    const data = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          geometry: {
            type: 'LineString',
            coordinates: [
              [100, 30],
              [110, 32],
            ],
          },
        },
      ],
    });
    const geometry = data.arrow.getChild('geometry')!;
    // Vector 叶子带 toJSON，JSON 往返后是纯数组
    expect(JSON.parse(JSON.stringify(geometry.get(0)!.toArray()))).toEqual([
      [100, 30],
      [110, 32],
    ]);
  });

  it('Polygon → 环结构可原样读回，properties 入列', () => {
    const data = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          geometry: {
            type: 'Polygon',
            coordinates: [
              [
                [0, 0],
                [10, 0],
                [10, 10],
                [0, 0],
              ],
              [
                [2, 2],
                [4, 2],
                [4, 4],
                [2, 2],
              ],
            ],
          },
          properties: { name: '测试面' },
        },
      ],
    });
    const geometry = data.arrow.getChild('geometry')!;
    expect(JSON.parse(JSON.stringify(geometry.get(0)!.toArray()))).toEqual([
      [
        [0, 0],
        [10, 0],
        [10, 10],
        [0, 0],
      ],
      [
        [2, 2],
        [4, 2],
        [4, 4],
        [2, 2],
      ],
    ]);
    const props = data.arrow.getChild('properties')!;
    expect(JSON.parse(JSON.stringify(props.get(0)))).toEqual({ name: '测试面' });
  });
});

describe('properties schema 推断', () => {
  const point = (properties?: Record<string, unknown> | null) => ({
    type: 'Feature' as const,
    geometry: { type: 'Point' as const, coordinates: [0, 0] as [number, number] },
    properties,
  });

  it('合并异构和空嵌套对象的子字段且不修改输入对象', () => {
    const first = Object.freeze({ meta: Object.freeze({}), deep: Object.freeze({ level: Object.freeze({ a: 1 }) }) });
    const second = Object.freeze({ meta: Object.freeze({ a: 1 }), deep: Object.freeze({ level: Object.freeze({ b: 'x' }) }) });
    const third = Object.freeze({ meta: Object.freeze({ b: 'y' }) });
    const data = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [point(first), point(second), point(third), point({})],
    });

    expect(JSON.parse(JSON.stringify(getProperties(data, 0)))).toEqual({
      meta: { a: null, b: null },
      deep: { level: { a: 1, b: null } },
    });
    expect(JSON.parse(JSON.stringify(getProperties(data, 1)))).toEqual({
      meta: { a: 1, b: null },
      deep: { level: { a: null, b: 'x' } },
    });
    expect(JSON.parse(JSON.stringify(getProperties(data, 2)))).toEqual({
      meta: { a: null, b: 'y' },
    });
    expect(getProperties(data, 3)).toBeNull();
  });

  it('在空数组、全 null 数组和字符串数组出现时保留后续元素和嵌套对象字段', () => {
    const data = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [
        point({ labels: ['x', 'y'], tags: [], empty: [], scores: [null], items: [], matrix: [] }),
        point({ labels: ['z'], tags: ['a', 'b'], empty: [null], scores: [1, 2], items: [{ a: 1 }, { b: 'x' }], matrix: [[]] }),
        point({ tags: ['c'], scores: [], items: [{ c: true }], matrix: [[3, 4]] }),
      ],
    });

    expect(JSON.parse(JSON.stringify(getProperties(data, 0)))).toEqual({
      labels: ['x', 'y'],
      tags: [],
      empty: [],
      scores: [null],
      items: [],
      matrix: [],
    });
    expect(JSON.parse(JSON.stringify(getProperties(data, 1)))).toEqual({
      labels: ['z'],
      tags: ['a', 'b'],
      empty: [null],
      scores: [1, 2],
      items: [{ a: 1, b: null, c: null }, { a: null, b: 'x', c: null }],
      matrix: [[]],
    });
    expect(JSON.parse(JSON.stringify(getProperties(data, 2)))).toEqual({
      tags: ['c'],
      scores: [],
      items: [{ a: null, b: null, c: true }],
      matrix: [[3, 4]],
    });
  });

  it('支持 Date、bigint 和混合类型回退，对不可推断值保持 TypeError', () => {
    const timestamp = new Date('2026-01-01T00:00:00Z');
    const data = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [
        point({ created: null, count: null, mixed: 1, nested: { a: 1 }, list: [1] }),
        point({ created: timestamp, count: 42n, mixed: { ignored: true }, nested: 99, list: { ignored: true } }),
      ],
    });

    expect(JSON.parse(JSON.stringify(getProperties(data, 0)))).toEqual({ mixed: 1, nested: { a: 1 }, list: [1] });
    expect(getProperties(data, 1)).toMatchObject({ created: timestamp.getTime(), count: 42n, mixed: Number.NaN });
    expect(JSON.parse(JSON.stringify(getProperties(data, 1)!.nested))).toEqual({ a: null });
    expect(JSON.parse(JSON.stringify(getProperties(data, 1)!.list))).toEqual([]);
    expect(() => tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [point({ bad: () => {} })],
    })).toThrow(TypeError);
  });
});
