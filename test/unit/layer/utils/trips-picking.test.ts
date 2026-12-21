import { describe, expect, it } from 'vitest';
import { GlobeViewport, WebMercatorViewport, type Viewport } from '../../../../src/engine';
import type { Point } from '../../../../src/layer/utils/geometry';
import { hitsTripTrail } from '../../../../src/layer/utils/trips-picking';

const planar: Viewport = { width: 200, height: 100, dpr: 1, project: (point) => point, unproject: (point) => point };
const path: Point[] = [[0, 0], [100, 0]];
const times = [0, 10];

describe('hitsTripTrail', () => {
  it.each([
    { pixel: [51, 0], hit: true, edge: 'moving head cap' },
    { pixel: [53, 0], hit: false, edge: 'ahead of the head' },
    { pixel: [19, 0], hit: true, edge: 'moving tail cap' },
    { pixel: [19, 2], hit: false, edge: 'outside the tail cap' },
    { pixel: [21, 0], hit: true, edge: 'inside the tail cap' },
    { pixel: [17, 0], hit: false, edge: 'behind the tail' },
    { pixel: [35, 0], hit: true, edge: 'inside the trail' },
    { pixel: [35, 3], hit: false, edge: 'outside the stroke' },
  ] satisfies { pixel: Point; hit: boolean; edge: string }[])('$edge', ({ pixel, hit }) => {
    expect(hitsTripTrail(path, times, pixel, planar, 2, 5, 10, 3)).toBe(hit);
  });

  it('hits the trail on both sides of the animation loop seam', () => {
    const segments: Point[] = [[0, 0], [50, 0], [100, 0]];
    const timestamps = [0, 5, 10];
    expect(hitsTripTrail(segments, timestamps, [98, 0], planar, 2, 1, 10, 2)).toBe(true);
    expect(hitsTripTrail(segments, timestamps, [2, 0], planar, 2, 1, 10, 2)).toBe(true);
    expect(hitsTripTrail(segments, timestamps, [70, 0], planar, 2, 1, 10, 2)).toBe(false);
  });

  it('ignores paths with no segment and skips repeated positions', () => {
    expect(hitsTripTrail([[0, 0]], [0], [0, 0], planar, 2, 5, 10, 3)).toBe(false);
    expect(hitsTripTrail([[0, 0], [0, 0], [100, 0]], [0, 0, 10], [35, 0], planar, 2, 5, 10, 3)).toBe(true);
  });

  it('rejects the projected connection across the Mercator wrap cut', () => {
    const viewport = new WebMercatorViewport({ longitude: 30, latitude: 0, zoom: 0, pitch: 0, bearing: 0 }, 512, 512);
    expect(hitsTripTrail([[209, 0], [211, 0]], times, viewport.project([30, 0]), viewport, 2, 5, 10, 3)).toBe(false);
  });

  it('clips a pitched Mercator segment before projecting a point behind the camera', () => {
    const viewport = new WebMercatorViewport({
      longitude: 0, latitude: 0, zoom: 14, pitch: 55, bearing: 0,
    }, 1000, 800);
    const points: Point[] = [viewport.unproject([500, 650]), [0, -1]];
    expect(hitsTripTrail(points, times, [500, 400], viewport, 2, 9.9, 10, 10)).toBe(false);
    expect(hitsTripTrail(points, times, [500, 750], viewport, 2, 9.9, 10, 10)).toBe(true);
  });

  it('clips a pitched Mercator segment whose start is behind the camera', () => {
    const viewport = new WebMercatorViewport({
      longitude: 0, latitude: 0, zoom: 14, pitch: 55, bearing: 0,
    }, 1000, 800);
    const front = viewport.unproject([500, 650]);
    const points: Point[] = [[0, -1], front];
    expect(hitsTripTrail(points, times, [500, 750], viewport, 2, 10, 10, 10)).toBe(true);
    expect(hitsTripTrail(points, times, [500, 400], viewport, 2, 10, 10, 10)).toBe(false);
  });

  it('ignores a pitched Mercator segment entirely behind the camera', () => {
    const viewport = new WebMercatorViewport({
      longitude: 0, latitude: 0, zoom: 14, pitch: 55, bearing: 0,
    }, 1000, 800);
    const points: Point[] = [[0, -1], [0, -2]];
    expect(hitsTripTrail(points, times, [500, 750], viewport, 2, 10, 10, 10)).toBe(false);
  });

  it('rejects a segment projected onto the back of the globe', () => {
    const viewport = new GlobeViewport({ longitude: 0, latitude: 0, zoom: 0, pitch: 0, bearing: 0 }, 512, 512, 1);
    const points: Point[] = [[155, 0], [175, 0]];
    const [a, b] = points.map((point) => viewport.project(point));
    const pixel: Point = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    expect(hitsTripTrail(points, times, pixel, viewport, 2, 5, 10, 3)).toBe(false);
  });
});
