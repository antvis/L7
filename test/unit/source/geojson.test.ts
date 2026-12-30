import { describe, it, expect, vi } from 'vitest';
import { geojsonLoader, tableFromGeoJSON, type Feature, type FeatureCollection } from '../../../src/source/geojson';
import { readPaths, readPolygons } from '../../../src/layer/utils/geometry';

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

  it('跳过 geometry 为 null 的要素，保持多点展开后的坐标、ID 和属性对齐', async () => {
    const input = {
      type: 'FeatureCollection',
      features: [
        { id: 'missing', geometry: null, properties: { name: 'missing' } },
        { id: 'site', geometry: { type: 'MultiPoint', coordinates: [[1, 2], [3, 4]] }, properties: { name: 'site' } },
        { id: 0, geometry: null },
        { id: 1, geometry: { type: 'Point', coordinates: [5, 6] }, properties: { name: 'other' } },
      ],
    };
    const data = await geojsonLoader(new TextEncoder().encode(JSON.stringify(input)));
    expect(data.featureIds).toEqual(['site', 'site', 1]);
    expect([...data.arrow.getChild('geometry')!.getChildAt(0)!]).toEqual([1, 2, 3, 4, 5, 6]);
    expect([...data.arrow.getChild('properties')!].map((row) => row?.name)).toEqual(['site', 'site', 'other']);
  });

  it('全部要素的 geometry 为 null 时返回零行表', () => {
    const input: FeatureCollection<Feature<null>> = {
      type: 'FeatureCollection',
      features: [{ id: 'missing', geometry: null }],
    };
    const data = tableFromGeoJSON(input);
    expect(data.length).toBe(0);
    expect(data.geometryColumn).toBeUndefined();
    expect(data.featureIds).toBeUndefined();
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
        { type: 'Feature', geometry: null },
        { type: 'Feature', geometry: { type: 'Point', coordinates: null } },
      ],
    } as unknown as FeatureCollection;
    expect(() => tableFromGeoJSON(input)).toThrow('[l7] features[2].geometry.coordinates must not be null');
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
