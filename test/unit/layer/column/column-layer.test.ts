import { describe, expect, it } from 'vitest';
import { ColumnLayer } from '../../../../src/layer/column';
import { tableFromGeoJSON } from '../../../../src/source';

const data = tableFromGeoJSON({
  type: 'FeatureCollection',
  features: [
    {
      geometry: { type: 'Point', coordinates: [116, 39] },
      properties: { height: 300, radius: 80 },
    },
  ],
});

describe('ColumnLayer', () => {
  it('支持高程和半径字段通道', () => {
    const layer = new ColumnLayer(data, {
      id: 'columns',
      pickable: true,
      elevation: { field: 'height' },
      radius: { field: 'radius' },
    });
    expect(layer.id).toBe('columns');
    expect(layer.pickable).toBe(true);
    expect(layer).toMatchObject({ elevations: Float32Array.of(300), radii: Float32Array.of(80) });
  });
});
