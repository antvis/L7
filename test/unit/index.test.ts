import { describe, it, expect } from 'vitest';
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
} from '../../src/index';

describe('index', () => {
  it('exposes the package version', () => {
    expect(version).toBe('3.0.0-alpha.0');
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
