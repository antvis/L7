import { NullDevice } from '@luma.gl/core/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { WebMercatorViewport } from '../../../../src/engine';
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
  it('默认读取 timestamps 并通过 context 请求重绘', () => {
    const device = new NullDevice({});
    const layer = new TripsLayer(data);
    const invalidate = vi.fn();
    const viewport = new WebMercatorViewport(
      { longitude: 117, latitude: 39, zoom: 5, bearing: 0, pitch: 0 },
      640,
      480,
    );
    expect(layer.id).toBe('trips-layer');
    layer.build({ device, viewport, invalidate });
    layer.setTime(5);
    expect(invalidate).toHaveBeenCalledOnce();
    layer.destroy();
    device.destroy();
  });
});
