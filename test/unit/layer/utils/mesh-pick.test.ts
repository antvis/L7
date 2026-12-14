import { describe, expect, it } from 'vitest';
import { GlobeViewport, WebMercatorViewport } from '../../../../src/engine';
import { meshPickPoint, meshTriangleDepth, meshVertexClip } from '../../../../src/layer/utils/mesh-pick';

describe('mesh picking', () => {
  it('uses the blended screen position and clips the back of the globe', () => {
    const camera = { longitude: 20, latitude: 30, zoom: 4, pitch: 5, bearing: 12 };
    const mercator = new WebMercatorViewport(camera, 800, 480, 1);
    const viewport = new GlobeViewport(camera, 800, 480, 1, mercator, 0.5, true);
    const elevation = 1500;
    const [x, y, , w] = meshVertexClip(viewport, [21, 29], elevation);
    const expected = meshPickPoint(viewport.project([21, 29], elevation), viewport);
    expect(x / w).toBeCloseTo(expected[0]);
    expect(y / w).toBeCloseTo(expected[1]);

    const [,, backZ, backW] = meshVertexClip(viewport, [-160, -30], elevation);
    expect(backZ / backW).toBeGreaterThan(1);
  });

  it('interpolates depth at a hit and rejects outside, degenerate, and clipped triangles', () => {
    const triangle = Float64Array.of(0, 0, 0, 1, 1, 0, 0.5, 1, 0, 1, 1, 1);
    expect(meshTriangleDepth(triangle, 0, [0.25, 0.25])).toBeCloseTo(0.375);
    expect(meshTriangleDepth(triangle, 0, [0.5, 0.5])).toBeCloseTo(0.75);
    expect(meshTriangleDepth(triangle, 0, [0.75, 0.75])).toBe(Infinity);
    expect(meshTriangleDepth(new Float64Array(12), 0, [0, 0])).toBe(Infinity);
    const clipped = Float64Array.of(0, 0, 2, 1, 1, 0, 2, 1, 0, 1, 2, 1);
    expect(meshTriangleDepth(clipped, 0, [0.25, 0.25])).toBe(Infinity);
  });
});
