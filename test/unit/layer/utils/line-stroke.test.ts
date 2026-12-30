import { describe, expect, it } from 'vitest';
import { CartesianViewport } from '../../../../src/engine/cartesian-viewport';
import { WebMercatorViewport } from '../../../../src/engine/web-mercator';
import type { Point } from '../../../../src/layer/utils/geometry';
import {
  crossesWrapCut,
  hitsStrokePath,
  lineDistances,
  sameLineProjection,
  updateDashDistances,
} from '../../../../src/layer/utils/line-stroke';

const camera = { longitude: 0, latitude: 0, zoom: 0, bearing: 0, pitch: 0 };

describe('line stroke projection', () => {
  it('cuts a segment only when it crosses the seam of the current wrapped world', () => {
    const segment: [Point, Point] = [[170, 0], [190, 0]];

    expect(crossesWrapCut(...segment, new WebMercatorViewport(camera, 800, 600))).toBe(true);
    expect(crossesWrapCut(...segment, new WebMercatorViewport({ ...camera, longitude: 180 }, 800, 600))).toBe(false);
    expect(crossesWrapCut(...segment, new WebMercatorViewport(camera, 800, 600, 1, false))).toBe(false);
  });

  it('reuses dash distances only when the projection and pixel scale agree', () => {
    const current = new WebMercatorViewport(camera, 800, 600);

    expect(sameLineProjection(current, new WebMercatorViewport(camera, 800, 600))).toBe(true);
    expect(sameLineProjection(undefined, current)).toBe(false);
    expect(sameLineProjection(current, new WebMercatorViewport(camera, 800, 600, 2))).toBe(false);
    expect(sameLineProjection(current, new WebMercatorViewport(camera, 800, 600, 1, false))).toBe(false);
    expect(sameLineProjection(current, new WebMercatorViewport({ ...camera, bearing: 15 }, 800, 600))).toBe(false);
  });
});

describe('stroke dashes and picking', () => {
  it('stores CSS lengths and continuous dash phases, resetting for each new path', () => {
    const viewport = new CartesianViewport(camera, 800, 600, 2);
    const distances = new Float32Array(8);

    updateDashDistances([[[[0, 0], [6, 0], [6, -8], [11, -8]], [[20, 0]], [[20, 0], [23, 0]]]], distances, [[5, 5]], viewport);

    expect([...distances]).toEqual([0, 6, 6, 8, 4, 5, 0, 3]);
  });

  it('preserves distance slots when solid and dashed features share a layer', () => {
    const viewport = new CartesianViewport(camera, 800, 600, 2);
    const distances = new Float32Array(6);
    updateDashDistances([[[[0, 0], [10, 0]]], [[[0, 0], [6, 0], [6, -8]]]],
      distances, [null, [5, 5]], viewport);
    expect([...distances]).toEqual([0, 0, 0, 6, 6, 8]);
  });

  it('counts radial elevation and horizontal chord distance in geographic views', () => {
    const viewport = new WebMercatorViewport(camera, 800, 600);
    const [start, raised, returned, across] = lineDistances(
      [[0, 0], [0, 0, 637100.88], [0, 0], [90, 0]], viewport,
    );
    expect(start).toBe(0);
    expect(raised).toBeCloseTo(0.1);
    expect(returned).toBeCloseTo(0.2);
    expect(across).toBeCloseTo(0.2 + Math.SQRT2);
  });

  it('does not restart the dash pattern when picking after a corner', () => {
    const viewport = new CartesianViewport(camera, 800, 600, 2);
    const path: Point[] = [[0, 0], [8, 0], [8, -12]];

    expect(hitsStrokePath(path, viewport.project([8, -1]), 4, viewport, [5, 5])).toBe(false);
    expect(hitsStrokePath(path, viewport.project([8, -3]), 4, viewport, [5, 5])).toBe(true);
  });

  it('picks the outside of a solid join without extending beyond the stroke', () => {
    const viewport = new CartesianViewport(camera, 800, 600, 1);
    const path: Point[] = [[0, 0], [20, 0], [20, -20]];

    expect(hitsStrokePath(path, viewport.project([23, 3]), 8, viewport)).toBe(true);
    expect(hitsStrokePath(path, viewport.project([25, 5]), 8, viewport)).toBe(false);
  });

  it.each(['miter', 'bevel', 'round'] as const)('keeps both sides of a short %s join pickable at full width', (join) => {
    const viewport = new CartesianViewport(camera, 800, 600, 1);
    const path: Point[] = [[-1, 80], [-1, 0], [0, 0], [0, -80]];
    const pick = (point: Point) => hitsStrokePath(path, viewport.project(point), 8, viewport, undefined, 'butt', join);

    for (const side of [-1, 1]) {
      expect(pick([-1 + side * 3, 20])).toBe(true);
      expect(pick([side * 3, -20])).toBe(true);
      expect(pick([side * 5, -20])).toBe(false);
    }
  });

  it.each([
    ['butt', false, false], ['square', true, true], ['round', true, false],
  ] as const)('picks the visible shape of %s caps at both endpoints', (cap, center, corner) => {
    const viewport = new CartesianViewport(camera, 800, 600, 2);
    const path: Point[] = [[0, 0], [20, 0]];
    const pick = (point: Point) => hitsStrokePath(path, viewport.project(point), 8, viewport, undefined, cap);

    expect(pick([-3, 0])).toBe(center);
    expect(pick([23, 0])).toBe(center);
    expect(pick([-3, 3])).toBe(corner);
    expect(pick([23, 3])).toBe(corner);
    expect(pick([25, 0])).toBe(false);
  });

  it.each([
    ['bevel', false, false], ['round', true, false], ['miter', true, true],
  ] as const)('picks the visible shape of a %s corner', (join, inner, outer) => {
    const viewport = new CartesianViewport(camera, 800, 600, 1);
    const path: Point[] = [[0, 0], [20, 0], [20, -20]];
    const pick = (point: Point) => hitsStrokePath(path, viewport.project(point), 8, viewport, undefined, 'butt', join);

    expect(pick([21, 1])).toBe(true);
    expect(pick([22.5, 2.5])).toBe(inner);
    expect(pick([23.2, 3.2])).toBe(outer);
  });

  it('does not expose endpoint caps where a closed path joins itself', () => {
    const viewport = new CartesianViewport(camera, 800, 600, 1);
    const path: Point[] = [[0, 0], [20, 0], [20, -20], [0, -20], [0, 0]];
    const pick = (point: Point) => hitsStrokePath(path, viewport.project(point), 8, viewport, undefined, 'square', 'bevel');

    expect(pick([-1, 1])).toBe(true);
    expect(pick([-3, 3])).toBe(false);
  });

  it('skips duplicate vertices and rejects pixels beyond the interpolated visible depth', () => {
    const view = new CartesianViewport(camera, 800, 600, 1);
    const viewport = Object.assign(view, { projectDepth: ([x]: Point) => x / 10 });
    const path: Point[] = [[0, 0], [0, 0], [20, 0]];

    expect(hitsStrokePath(path, viewport.project([5, 0]), 8, viewport)).toBe(true);
    expect(hitsStrokePath(path, viewport.project([15, 0]), 8, viewport)).toBe(false);
  });

  it('does not pick across the wrap seam or count it toward the next dash', () => {
    const viewport = new WebMercatorViewport(camera, 800, 600);
    const path: Point[] = [[170, 0], [190, 0], [196, 0]];
    const distances = new Float32Array(4);
    updateDashDistances([[path]], distances, [[5, 5]], viewport);

    expect([...distances.slice(0, 3)]).toEqual([0, 0, 0]);
    expect(distances[3]).toBeGreaterThan(5);
    expect(hitsStrokePath(path, viewport.project([0, 0]), 8, viewport, [5, 5])).toBe(false);
    expect(hitsStrokePath(path, viewport.project([191, 0]), 8, viewport, [5, 5])).toBe(true);
  });
});
