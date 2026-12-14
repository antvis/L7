import { describe, expect, it } from 'vitest';
import { GlobeViewport, WebMercatorViewport } from '../../../src/engine';

describe('GlobeViewport', () => {
  it.each([0.25, 0.75])('round-trips visible coordinates during projection blending (%s)', (weight) => {
    const camera = { longitude: 20, latitude: 30, zoom: 4, bearing: 12, pitch: 5 };
    const mercator = new WebMercatorViewport(camera, 800, 480, 1);
    const view = new GlobeViewport(camera, 800, 480, 1, mercator, weight, true);
    const coordinate: [number, number] = [20.5, 29.5];
    const projected = view.project(coordinate);
    const recovered = view.unproject(projected);

    expect(recovered[0]).toBeCloseTo(coordinate[0], 3);
    expect(recovered[1]).toBeCloseTo(coordinate[1], 3);
    expect(view.unproject([-1e8, -1e8])).toEqual([NaN, NaN]);
  });
});
