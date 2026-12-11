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
  it('支持高度和半宽字段通道', () => {
    const layer = new ColumnLayer(data, {
      id: 'columns',
      pickable: true,
      heightMeters: { field: 'height' },
      halfWidthMeters: { field: 'radius' },
    });
    expect(layer.id).toBe('columns');
    expect(layer.pickable).toBe(true);
  });
});
