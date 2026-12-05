import { describe, expect, it } from 'vitest';
import { measureScale } from '../../../src/component/utils/scale';
import { GlobeViewport } from '../../../src/engine/globe-viewport';
import { SimpleViewport } from '../../../src/engine/simple-viewport';
import { WebMercatorViewport } from '../../../src/engine/web-mercator';
import type { CameraState } from '../../../src/engine';

const camera: CameraState = { longitude: 0, latitude: 0, zoom: 0, pitch: 0, bearing: 0 };

describe('scale measurement', () => {
  it('uses CSS pixels and plane units as meters', () => {
    const viewport = new SimpleViewport(camera, 800, 600, 2);
    const metric = measureScale(viewport, 100, 'metric')!;
    expect(metric.label).toBe('100 m');
    expect(metric.width).toBeCloseTo(100);
    const imperial = measureScale(viewport, 100, 'imperial')!;
    expect(imperial.label).toBe('200 ft');
    expect(imperial.width).toBeCloseTo(60.96);
    const zoomed = measureScale(new SimpleViewport({ ...camera, zoom: 1 }, 800, 600, 2), 100, 'metric')!;
    expect(zoomed.label).toBe('50 m');
    expect(zoomed.width).toBeCloseTo(100);
  });

  it('measures geographic distances at the viewport center', () => {
    const equator = measureScale(new WebMercatorViewport({ ...camera, zoom: 10 }, 800, 600, 2), 100, 'metric')!;
    const highLatitude = measureScale(new WebMercatorViewport({ ...camera, latitude: 60, zoom: 10 }, 800, 600, 2), 100, 'metric')!;
    expect(equator.label).toBe('5 km');
    expect(highLatitude.label).toBe('2 km');
    expect(equator.width).toBeGreaterThan(0);
    expect(equator.width).toBeLessThanOrEqual(100);
    expect(measureScale(new GlobeViewport(camera, 800, 600, 2), 100, 'imperial')?.label).toMatch(/mi$/);
  });

  it('hides the scale for unusable widths or projections', () => {
    const viewport = new SimpleViewport(camera, 800, 600, 2);
    expect(measureScale(viewport, 0, 'metric')).toBeNull();
    expect(measureScale(viewport, Infinity, 'metric')).toBeNull();
    expect(measureScale({ ...viewport, unproject: () => [NaN, NaN] }, 100, 'metric')).toBeNull();
  });
});
