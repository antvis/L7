import { describe, it, expect, expectTypeOf } from 'vitest';
import * as api from '../../src/index';
import type { CogPixel, Map } from '../../src/index';

describe('index', () => {
  it('exposes the package version', () => {
    expect(api.version).toBe('3.0.0-alpha.3');
  });

  it('infers component types from the map API', () => {
    const control = (map: Map) => map.addComponent({ id: 'control', type: 'control' });
    const popup = (map: Map) => map.addComponent({ id: 'popup', type: 'popup', coordinates: [0, 0], content: '' });
    const scale = (map: Map) => map.addComponent({ id: 'scale', type: 'scale' });
    expectTypeOf(control).returns.resolves.toMatchTypeOf<{ type: 'control' }>();
    expectTypeOf(popup).returns.resolves.toMatchTypeOf<{ type: 'popup' }>();
    expectTypeOf(scale).returns.resolves.toMatchTypeOf<{ type: 'scale'; options: { unit?: 'metric' | 'imperial' } }>();
  });

  it('exposes the map and public runtime helpers', () => {
    expect(Object.keys(api).sort()).toEqual(['Map', 'gcj02ToWgs84', 'tableFromGeoJSON', 'tdtStyle', 'version', 'wgs84ToGcj02']);
  });

  it('infers pixel queries from a COG layer config', () => {
    const addCog = (map: Map) => map.addLayer({ id: 'cog', type: 'cog', data: '/image.tif' });
    expectTypeOf(addCog).returns.resolves.toMatchTypeOf<{
      queryPixel(coordinates: [number, number]): CogPixel | null;
    }>();
  });
});
