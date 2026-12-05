import { describe, it, expect, expectTypeOf } from 'vitest';
import {
  ArcLayer,
  BitmapLayer,
  CogLayer,
  ColumnLayer,
  LAYER_TYPES,
  MvtLayer,
  ModelLayer,
  PolygonLayer,
  PointCloudLayer,
  RasterTileLayer,
  TerrainLayer,
  TripsLayer,
  WindLayer,
  version,
  type Map,
} from '../../src/index';

describe('index', () => {
  it('exposes the package version', () => {
    expect(version).toBe('3.0.0-alpha.0');
  });

  it('infers component types from the map API', () => {
    const control = (map: Map) => map.addComponent({ id: 'control', type: 'control' });
    const popup = (map: Map) => map.addComponent({ id: 'popup', type: 'popup', coordinates: [0, 0], content: '' });
    const scale = (map: Map) => map.addComponent({ id: 'scale', type: 'scale' });
    expectTypeOf(control).returns.resolves.toMatchTypeOf<{ type: 'control' }>();
    expectTypeOf(popup).returns.resolves.toMatchTypeOf<{ type: 'popup' }>();
    expectTypeOf(scale).returns.resolves.toMatchTypeOf<{ type: 'scale'; options: { unit?: 'metric' | 'imperial' } }>();
  });

  it('从包入口公开 canonical layer 清单与类名', () => {
    expect(LAYER_TYPES).toContain('raster-tile');
    expect(PolygonLayer).toBeDefined();
    expect(ArcLayer).toBeDefined();
    expect(WindLayer).toBeDefined();
    expect(BitmapLayer).toBeDefined();
    expect(RasterTileLayer).toBeDefined();
    expect(MvtLayer).toBeDefined();
    expect(CogLayer).toBeDefined();
    expect(TripsLayer).toBeDefined();
    expect(ColumnLayer).toBeDefined();
    expect(TerrainLayer).toBeDefined();
    expect(ModelLayer).toBeDefined();
    expect(PointCloudLayer).toBeDefined();
  });
});
