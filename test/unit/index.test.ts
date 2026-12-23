import { readFileSync } from 'node:fs';
import { describe, it, expect, expectTypeOf } from 'vitest';
import * as api from '../../src/index';
import type { CogPixel, ControlConfig, DrawConfig, Map, MarkerConfig, PopupConfig, ScaleConfig } from '../../src/index';

describe('index', () => {
  it('exposes the package version', () => {
    const { version } = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf8'));
    expect(api.version).toBe(version);
  });

  it('infers component types from the map API', () => {
    const control = (map: Map) => map.addComponent({ id: 'control', type: 'control' });
    const marker = (map: Map) => map.addComponent({ id: 'marker', type: 'marker', coordinates: [0, 0] });
    const popup = (map: Map) => map.addComponent({ id: 'popup', type: 'popup', coordinates: [0, 0], content: '' });
    const scale = (map: Map) => map.addComponent({ id: 'scale', type: 'scale' });
    const component = (map: Map, config: ControlConfig | DrawConfig | MarkerConfig | PopupConfig | ScaleConfig) => map.addComponent(config);
    expectTypeOf(control).returns.resolves.toMatchTypeOf<{ type: 'control' }>();
    expectTypeOf(marker).returns.resolves.toMatchTypeOf<{ type: 'marker' }>();
    expectTypeOf(popup).returns.resolves.toMatchTypeOf<{ type: 'popup' }>();
    expectTypeOf(scale).returns.resolves.toMatchTypeOf<{ type: 'scale'; options: { unit?: 'metric' | 'imperial' } }>();
    expectTypeOf(component).returns.resolves.toHaveProperty('type').toEqualTypeOf<'control' | 'draw' | 'marker' | 'popup' | 'scale'>();
  });

  it('exposes the map and public runtime helpers', () => {
    expect(Object.keys(api).sort()).toEqual(['Map', '__lumaCore', '__lumaGlsl', '__lumaWgsl', 'gcj02ToWgs84', 'tableFromGeoJSON', 'tdtStyle', 'version', 'wgs84ToGcj02']);
  });

  it('infers pixel queries from a COG layer config', () => {
    const addCog = (map: Map) => map.addLayer({ id: 'cog', type: 'cog', data: '/image.tif' });
    expectTypeOf(addCog).returns.resolves.toMatchTypeOf<{
      queryPixel(coordinates: [number, number]): CogPixel | null;
    }>();
  });
});
