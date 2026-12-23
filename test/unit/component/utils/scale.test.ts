import { describe, expect, it } from 'vitest';
import { measureScale } from '../../../../src/component/utils/scale';
import { GlobeViewport } from '../../../../src/engine/globe-viewport';
import { CartesianViewport } from '../../../../src/engine/cartesian-viewport';
import { WebMercatorViewport } from '../../../../src/engine/web-mercator';
import type { CameraState } from '../../../../src/engine';

const camera: CameraState = { longitude: 0, latitude: 0, zoom: 0, pitch: 0, bearing: 0 };

describe('scale measurement', () => {
  it('uses CSS pixels and plane units as meters', () => {
    const viewport = new CartesianViewport(camera, 800, 600, 2, 1);
    const metric = measureScale(viewport, 100, 'metric')!;
    expect(metric.label).toBe('100 m');
    expect(metric.length).toBeCloseTo(100);
    const imperial = measureScale(viewport, 100, 'imperial')!;
    expect(imperial.label).toBe('200 ft');
    expect(imperial.length).toBeCloseTo(60.96);
    const zoomed = measureScale(new CartesianViewport({ ...camera, zoom: 1 }, 800, 600, 2, 1), 100, 'metric')!;
    expect(zoomed.label).toBe('50 m');
    expect(zoomed.length).toBeCloseTo(100);
  });

  it('only displays a physical scale for calibrated Cartesian coordinates', () => {
    expect(measureScale(new CartesianViewport(camera, 800, 600, 2), 100, 'metric')).toBeNull();
    const calibrated = measureScale(new CartesianViewport(camera, 800, 600, 2, 0.02), 100, 'metric')!;
    expect(calibrated.label).toBe('2 m');
    expect(calibrated.length).toBeCloseTo(100);
  });

  it('samples along the displayed axis', () => {
    const viewport = new CartesianViewport(camera, 800, 600, 2, 1);
    const stretched = {
      ...viewport,
      project: viewport.project.bind(viewport),
      unproject: ([x, y]: [number, number]): [number, number] => [x / 2, y],
    };
    expect(measureScale(stretched, 100, 'metric')).toEqual({ length: 100, label: '100 m' });
    expect(measureScale(stretched, 100, 'metric', true)).toEqual({ length: 100, label: '200 m' });
  });

  it('measures geographic distances at the viewport center', () => {
    const equator = measureScale(new WebMercatorViewport({ ...camera, zoom: 10 }, 800, 600, 2), 100, 'metric')!;
    const highLatitude = measureScale(new WebMercatorViewport({ ...camera, latitude: 60, zoom: 10 }, 800, 600, 2), 100, 'metric')!;
    expect(equator.label).toBe('5 km');
    expect(highLatitude.label).toBe('2 km');
    expect(equator.length).toBeGreaterThan(0);
    expect(equator.length).toBeLessThanOrEqual(100);
    expect(measureScale(new GlobeViewport(camera, 800, 600, 2), 100, 'imperial')?.label).toMatch(/mi$/);
  });

  it('hides the scale for unusable lengths or projections', () => {
    const viewport = new CartesianViewport(camera, 800, 600, 2, 1);
    expect(measureScale(viewport, 0, 'metric')).toBeNull();
    expect(measureScale(viewport, Infinity, 'metric')).toBeNull();
    expect(measureScale({
      ...viewport,
      project: viewport.project.bind(viewport),
      unproject: () => [NaN, NaN],
    }, 100, 'metric')).toBeNull();
  });
});
