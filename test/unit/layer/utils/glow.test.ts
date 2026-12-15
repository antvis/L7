import { describe, expect, it } from 'vitest';
import { resolveGlow } from '../../../../src/layer/utils/glow';
import { tableFromGeoJSON } from '../../../../src/source/geojson';

const data = tableFromGeoJSON({
  type: 'FeatureCollection',
  features: [6, 0, -2].map((radius) => ({
    type: 'Feature',
    geometry: { type: 'Point', coordinates: [0, 0] },
    properties: { radius },
  })),
});

describe('resolveGlow', () => {
  it('resolves per-feature radii and defaults to the feature color', () => {
    expect(resolveGlow(data, { radius: { field: 'radius' } })).toEqual({
      radii: new Float32Array([6, 0, 0]),
      uniforms: { u_glow_color: [0, 0, 0, -1], u_glow_opacity: 0.5 },
    });
  });

  it('uses the configured color and opacity', () => {
    expect(resolveGlow(data, { radius: 4, color: '#ff0000', opacity: 0.75 })?.uniforms).toEqual({
      u_glow_color: [1, 0, 0, 1],
      u_glow_opacity: 0.75,
    });
  });

  it('disables invisible glow', () => {
    expect(resolveGlow(data, { radius: 0 })).toBeUndefined();
    expect(resolveGlow(data, { radius: 6, opacity: 0 })).toBeUndefined();
    expect(resolveGlow(data, { radius: 6, color: [1, 0, 0, 0] })).toBeUndefined();
  });
});
