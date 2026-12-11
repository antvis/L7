import { describe, expect, it } from 'vitest';
import { GlobeViewport } from '../../../../src/engine/globe-viewport';
import { WebMercatorViewport } from '../../../../src/engine/web-mercator';
import type { Point } from '../../../../src/layer/utils/geometry';
import { hitsProjectedPath } from '../../../../src/layer/utils/path';

const camera = { longitude: 0, latitude: 0, zoom: 0, bearing: 0, pitch: 0 };

describe('hitsProjectedPath', () => {
  it.each([false, true])('clips the line at the globe horizon (reversed: %s)', (reversed) => {
    const viewport = new GlobeViewport(camera, 800, 600, 1);
    const segment: [Point, Point] = [[0, 0], [130, 0]];
    const [start, end] = segment.map((point) => viewport.project(point));
    const path = reversed ? [segment[1], segment[0]] : segment;
    const sample = (fraction: number): Point => [start[0] + (end[0] - start[0]) * fraction, start[1]];

    expect(hitsProjectedPath(path, sample(0.25), 1, viewport)).toBe(true);
    expect(hitsProjectedPath(path, sample(0.85), 1, viewport)).toBe(false);
  });

  it('does not hit a chord drawn across the seam of a wrapped Mercator view', () => {
    const segment: [Point, Point] = [[170, 0], [190, 0]];
    const wrapped = new WebMercatorViewport(camera, 800, 600);
    const fixed = new WebMercatorViewport(camera, 800, 600, 1, false);

    expect(hitsProjectedPath(segment, wrapped.project([0, 0]), 1, wrapped)).toBe(false);
    expect(hitsProjectedPath(segment, fixed.project([180, 0]), 1, fixed)).toBe(true);
  });
});
