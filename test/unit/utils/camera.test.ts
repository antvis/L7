import { describe, expect, it } from 'vitest';
import { GlobeViewport } from '../../../src/engine/globe-viewport';
import { CartesianViewport } from '../../../src/engine/cartesian-viewport';
import { WebMercatorViewport } from '../../../src/engine/web-mercator';
import { cameraForBounds, centerForAnchor, flightCamera } from '../../../src/utils/camera';

const camera = { longitude: 0, latitude: 0, zoom: 0, bearing: 0, pitch: 0 };

describe('cameraForBounds', () => {
  it.each([CartesianViewport, WebMercatorViewport])('centers bounds in the padded area for %p', (Projection) => {
    const viewport = new Projection(camera, 800, 600, 2);
    const bounds: [[number, number], [number, number]] = [[-10, -5], [10, 5]];
    const fitted = cameraForBounds(bounds, viewport, [60, 20, 20, 100]);
    const next = new Projection(fitted, 800, 600, 2);
    const [left, bottom] = next.project(bounds[0]).map((pixel) => pixel / 2);
    const [right, top] = next.project(bounds[1]).map((pixel) => pixel / 2);

    expect(left).toBeCloseTo(100);
    expect(right).toBeCloseTo(380);
    expect((top + bottom) / 2).toBeCloseTo(170);
  });

  it('fits planar bounds using CSS pixels and padding', () => {
    const viewport = new CartesianViewport(camera, 800, 600, 2);
    const fitted = cameraForBounds([[-80, -40], [120, 60]], viewport, [40, 40, 40, 40]);

    expect(fitted).toEqual({ ...camera, longitude: 20, latitude: 10, zoom: Math.log2(1.6) });
  });

  it('fits bounds across the antimeridian without zooming to the opposite hemisphere', () => {
    const viewport = new GlobeViewport(camera, 800, 600, 1);
    const fitted = cameraForBounds([[170, -10], [-170, 10]], viewport, [20, 20, 20, 20]);

    expect(fitted).toEqual(cameraForBounds([[170, -10], [190, 10]], viewport, [20, 20, 20, 20]));
    expect(fitted.longitude).toBe(180);
    expect(fitted.zoom).toBeGreaterThan(0);
  });

  it('fits the globe inside the available space around an offset center', () => {
    const viewport = new GlobeViewport({ ...camera, globeOffset: [0, -60] }, 800, 600, 2);
    const fitted = cameraForBounds([[-180, -90], [180, 90]], viewport, [10, 10, 10, 10]);

    expect(fitted).toMatchObject({ longitude: 0, latitude: 0 });
    expect(fitted.zoom).toBeCloseTo(Math.log2(160 / 270));
    const asymmetric = cameraForBounds([[-180, -90], [180, 90]], viewport, [30, 20, 10, 40]);
    expect(asymmetric.zoom).toBeCloseTo(Math.log2(120 / 270));
  });

  it('caps the zoom for a single point', () => {
    const viewport = new CartesianViewport(camera, 400, 300, 1);
    expect(cameraForBounds([[3, 4], [3, 4]], viewport, [0, 0, 0, 0])).toEqual({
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

describe('flightCamera', () => {
  const target = { longitude: -170, latitude: 50, zoom: 12, bearing: 10, pitch: 40 };
  const start = { ...camera, longitude: 170, latitude: 30, bearing: 350 };
  const size = [800, 600, 2] as const;

  it('takes the shortest path across the antimeridian and through north', () => {
    const halfway = flightCamera(start, target, 'globe', 'mercator', 0.5, ...size);

    expect(halfway.camera).toMatchObject({ longitude: 180, latitude: 40, bearing: 360, pitch: 20 });
  });

  it.each([
    ['globe', 'mercator', [0, 0, 0, 0.5, 1]],
    ['mercator', 'globe', [1, 0.5, 0, 0, 0]],
  ] as const)('blends projection during the correct half of a %s to %s flight', (from, to, weights) => {
    const samples = [0, 0.25, 0.5, 0.75, 1].map((progress) =>
      flightCamera(start, target, from, to, progress, ...size),
    );

    expect(samples.map(({ mercatorWeight }) => mercatorWeight)).toEqual(weights);
    const startZoom = from === 'globe' ? samples[0].camera.zoom : samples[0].mercatorZoom;
    const endZoom = to === 'globe' ? samples[4].camera.zoom : samples[4].mercatorZoom;
    expect(startZoom).toBeCloseTo(start.zoom);
    expect(endZoom).toBeCloseTo(target.zoom);
  });

  it.each([
    [undefined, [80, -40], [40, -20]],
    [[80, -40], undefined, [40, -20]],
    [[80, -40], [20, 60], [50, 10]],
  ] as const)('interpolates the globe offset from %j to %j', (from, to, expected) => {
    const halfway = flightCamera(
      { ...start, globeOffset: from }, { ...target, globeOffset: to }, 'globe', 'globe', 0.5, ...size,
    );

    expect(halfway.camera.globeOffset).toEqual(expected);
  });

  it.each([['globe', 0], ['mercator', 1]] as const)(
    'keeps a %s flight on the same projection',
    (projection, weight) => {
      const halfway = flightCamera(start, target, projection, projection, 0.5, ...size);

      expect(halfway.camera.zoom).toBe(6);
      expect(halfway.mercatorWeight).toBe(weight);
    },
  );
});
