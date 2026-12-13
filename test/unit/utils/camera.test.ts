import { describe, expect, it } from 'vitest';
import { GlobeViewport } from '../../../src/engine/globe-viewport';
import { CartesianViewport } from '../../../src/engine/cartesian-viewport';
import { WebMercatorViewport } from '../../../src/engine/web-mercator';
import { cameraForBounds, centerForAnchor } from '../../../src/utils/camera';

const camera = { longitude: 0, latitude: 0, zoom: 0, bearing: 0, pitch: 0 };

describe('cameraForBounds', () => {
  it('fits planar bounds using CSS pixels and padding', () => {
    const viewport = new CartesianViewport(camera, 800, 600, 2);
    const fitted = cameraForBounds([[-80, -40], [120, 60]], viewport, 40);

    expect(fitted).toEqual({ ...camera, longitude: 20, latitude: 10, zoom: Math.log2(1.6) });
  });

  it('fits bounds across the antimeridian without zooming to the opposite hemisphere', () => {
    const viewport = new GlobeViewport(camera, 800, 600, 1);
    const fitted = cameraForBounds([[170, -10], [-170, 10]], viewport, 20);

    expect(fitted).toEqual(cameraForBounds([[170, -10], [190, 10]], viewport, 20));
    expect(fitted.longitude).toBe(180);
    expect(fitted.zoom).toBeGreaterThan(0);
  });

  it('caps the zoom for a single point', () => {
    const viewport = new CartesianViewport(camera, 400, 300, 1);
    expect(cameraForBounds([[3, 4], [3, 4]], viewport, 0)).toEqual({
      ...camera, longitude: 3, latitude: 4, zoom: 24,
    });
  });
});

describe('centerForAnchor', () => {
  it('moves the globe by the short longitude difference across the antimeridian', () => {
    const state = { ...camera, longitude: 180, zoom: 3 };
    const viewport = new GlobeViewport(state, 800, 600, 1);
    const center = centerForAnchor(viewport, viewport,
      viewport.project([179, 0]), viewport.project([-179, 0]), state);
    expect(center.longitude).toBeCloseTo(178);
    expect(center.latitude).toBeCloseTo(0);
  });

  it('keeps the camera center when a drag leaves the visible globe', () => {
    const viewport = new GlobeViewport(camera, 800, 600, 1);
    expect(centerForAnchor(viewport, viewport, [400, 300], [-800, -600], camera)).toEqual({});
  });

  it('keeps the Mercator center when the destination is above the horizon', () => {
    const state = { ...camera, zoom: 10, pitch: 80 };
    const viewport = new WebMercatorViewport(state, 800, 600);
    expect(centerForAnchor(viewport, viewport, [400, 300], [400, 0], state)).toEqual({});
  });

  it('moves a planar anchor by the screen drag at the current scale', () => {
    const viewport = new CartesianViewport(camera, 800, 600, 1);
    const from: [number, number] = [400, 300];
    const to: [number, number] = [450, 270];
    const adjusted = centerForAnchor(viewport, viewport, from, to, camera);
    const next = new CartesianViewport({ ...camera, ...adjusted }, 800, 600, 1);
    expect(next.project(viewport.unproject(from))).toEqual(to);
  });
});
