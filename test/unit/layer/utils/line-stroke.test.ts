import { describe, expect, it } from 'vitest';
import { SimpleViewport } from '../../../../src/engine/simple-viewport';
import { WebMercatorViewport } from '../../../../src/engine/web-mercator';
import type { Point } from '../../../../src/layer/utils/geometry';
import {
  crossesWrapCut,
  hitsStrokePath,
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
    const viewport = new SimpleViewport(camera, 800, 600, 2);
    const distances = new Float32Array(8);

    updateDashDistances([[[[0, 0], [6, 0], [6, -8], [11, -8]], [[20, 0]], [[20, 0], [23, 0]]]], distances, [[5, 5]], viewport);

    expect([...distances]).toEqual([0, 6, 6, 8, 4, 5, 0, 3]);
  });

  it('does not restart the dash pattern when picking after a corner', () => {
    const viewport = new SimpleViewport(camera, 800, 600, 2);
    const path: Point[] = [[0, 0], [8, 0], [8, -12]];

    expect(hitsStrokePath(path, viewport.project([8, -1]), 4, viewport, [5, 5])).toBe(false);
    expect(hitsStrokePath(path, viewport.project([8, -3]), 4, viewport, [5, 5])).toBe(true);
  });

  it('picks the outside of a solid join without extending beyond the stroke', () => {
    const viewport = new SimpleViewport(camera, 800, 600, 1);
    const path: Point[] = [[0, 0], [20, 0], [20, -20]];

    expect(hitsStrokePath(path, viewport.project([23, 3]), 8, viewport)).toBe(true);
    expect(hitsStrokePath(path, viewport.project([25, 5]), 8, viewport)).toBe(false);
  });
});
