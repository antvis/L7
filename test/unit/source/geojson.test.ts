import { describe, it, expect } from 'vitest';
import { geojsonLoader, tableFromGeoJSON } from '../../../src/source/geojson';

const collection = {
  type: 'FeatureCollection',
  features: [
    { type: 'Feature', geometry: { type: 'Point', coordinates: [121.47, 31.23] } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [116.4, 39.9] } },
  ],
};

describe('geojsonLoader', () => {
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

  it('GeoJSON Point → GeoArrow 列存', async () => {
    const input = new TextEncoder().encode(JSON.stringify(collection));
    const data = await geojsonLoader(input);

    expect(data.length).toBe(2);
    expect(data.geometryColumn).toBe('geometry');

    const geometry = data.arrow.getChild('geometry');
    expect(geometry.length).toBe(2);
    const coords = geometry.getChildAt(0);
    expect(coords.get(0)).toBe(121.47);
    expect(coords.get(1)).toBe(31.23);
    expect(coords.get(2)).toBe(116.4);
    expect(coords.get(3)).toBe(39.9);
  });
});

describe('线/面几何解析', () => {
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
