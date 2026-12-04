import { describe, expect, it } from 'vitest';
import { WindLayer } from '../../../../src/layer/wind/wind-layer';
import { tableFromGeoJSON } from '../../../../src/source/geojson';

const data = tableFromGeoJSON({
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [116, 39] },
      properties: { u: 4, v: 2, speed: 5 },
    },
    {
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [117, 39] },
      properties: { u: -3, v: 1, speed: 3 },
    },
    {
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [116, 40] },
      properties: { u: 2, v: 2, speed: 3 },
    },
    {
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [117, 40] },
      properties: { u: 3, v: 1, speed: 3 },
    },
  ],
});

describe('WindLayer', () => {
  it('默认读取 u/v 字段并持续请求重绘', () => {
    const layer = new WindLayer(data);
    expect(layer.id).toBe('wind-layer');
    expect(layer.visible).toBe(true);
    expect(layer.pickable).toBe(false);
    expect(layer.needsRedraw).toBe(true);
  });

  it('支持声明式粒子样式通道', () => {
    expect(
      new WindLayer(data, {
        getSize: { field: 'speed', scale: { type: 'linear', range: [1, 4] } },
        getColor: '#ff0000',
      }),
    ).toBeDefined();
  });

  it('visible: false 不参与渲染', () => {
    expect(new WindLayer(data, { visible: false }).visible).toBe(false);
  });
});
