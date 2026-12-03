import { describe, it, expect } from 'vitest';
import {
  BitmapLayer,
  FillLayer,
  ImageLayer,
  LAYER_TYPES,
  PolygonLayer,
  RasterLayer,
  RasterTileLayer,
  version,
} from '../src/index';

describe('index', () => {
  it('exposes the package version', () => {
    expect(version).toBe('3.0.0-alpha.0');
  });

  it('从包入口公开 canonical layer 清单与类名', () => {
    expect(LAYER_TYPES).toContain('raster-tile');
    expect(PolygonLayer).toBe(FillLayer);
    expect(BitmapLayer).toBe(ImageLayer);
    expect(RasterTileLayer).toBe(RasterLayer);
  });
});
