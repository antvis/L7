import { describe, it, expect } from 'vitest';
import { geojsonLoader, tableFromGeoJSON } from '../../src/source/geojson';

const collection = {
  type: 'FeatureCollection',
  features: [
    { type: 'Feature', geometry: { type: 'Point', coordinates: [121.47, 31.23] } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [116.4, 39.9] } },
  ],
};

describe('geojsonLoader', () => {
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
