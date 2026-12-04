import { describe, expect, it } from 'vitest';
import { TripsLayer } from '../../../../src/layer/trips';
import { tableFromGeoJSON } from '../../../../src/source';

const data = tableFromGeoJSON({
  type: 'FeatureCollection',
  features: [
    {
      geometry: {
        type: 'LineString',
        coordinates: [[116, 39], [117, 40], [118, 39]],
      },
      properties: { timestamps: [0, 5, 10] },
    },
  ],
});

describe('TripsLayer', () => {
  it('默认读取 timestamps 并持续请求重绘', () => {
    const layer = new TripsLayer(data);
    expect(layer.id).toBe('trips-layer');
    expect(layer.needsRedraw).toBe(true);
    layer.setTime(5);
    expect(layer.needsRedraw).toBe(true);
  });
});
