import { describe, expect, it } from 'vitest';
import { findSnapPosition, snapAngleToDegree } from '../../../../../src/component/draw/utils';
import type { Feature, Position } from '../../../../../src/source';

const line: Feature = {
  type: 'Feature', id: 'line-1',
  geometry: { type: 'LineString', coordinates: [[0, 0], [10, 0]] },
};
const project = (position: Position): Position => position;
const projectMercator = (position: Position): Position => [
  position[0],
  Math.log(Math.tan(Math.PI / 4 + position[1] * Math.PI / 360)),
];
const unprojectMercator = (pixel: Position): Position => [
  pixel[0],
  (2 * Math.atan(Math.exp(pixel[1])) - Math.PI / 2) * 180 / Math.PI,
];

describe('draw snapping', () => {
  it('prefers nearby coordinates over segments', () => {
    expect(findSnapPosition([0.2, 0.2], [0.2, 0.2], {
      features: [line], project, toCoordinate: true, toLine: true,
      coordinateTolerance: 1, lineTolerance: 1,
    })).toEqual([0, 0]);
  });

  it('snaps to the nearest segment position', () => {
    expect(findSnapPosition([4, 0.2], [4, 0.2], {
      features: [line], project, toCoordinate: false, toLine: true,
      coordinateTolerance: 0, lineTolerance: 1,
    })).toEqual([4, 0]);
  });

  it('supports exclusions, extra coordinates and disabled snapping', () => {
    const original: Position = [0.2, 0.2];
    expect(findSnapPosition(original, original, {
      features: [line], project, toCoordinate: true, toLine: true,
      coordinateTolerance: 1, lineTolerance: 1, excludeId: 'line-1',
    })).toEqual(original);
    expect(findSnapPosition(original, original, {
      features: [], project, toCoordinate: true, toLine: false,
      coordinateTolerance: 1, lineTolerance: 0, extraCoordinates: [[0, 0]],
    })).toEqual([0, 0]);
    expect(findSnapPosition(original, original, {
      features: [line], project, toCoordinate: false, toLine: false,
      coordinateTolerance: 1, lineTolerance: 1,
    })).toEqual(original);
  });

  it('snaps to midpoints independently of vertices and lines', () => {
    expect(findSnapPosition([5.2, 0.2], [5.2, 0.2], {
      features: [line], project, toCoordinate: false, toLine: false, toMidpoint: true,
      coordinateTolerance: 1, lineTolerance: 0,
    })).toEqual([5, 0]);
  });

  it('visits Multi and Polygon geometries', () => {
    const context = { project, toCoordinate: true, toLine: true, coordinateTolerance: 1, lineTolerance: 1 };
    const cases: Array<[Feature, Position, Position]> = [
      [{ type: 'Feature', geometry: { type: 'MultiPoint', coordinates: [[0, 0], [10, 10]] } }, [0.2, 0.2], [0, 0]],
      [{ type: 'Feature', geometry: { type: 'MultiLineString', coordinates: [[[0, 0], [10, 0]]] } }, [4, 0.2], [4, 0]],
      [{ type: 'Feature', geometry: { type: 'Polygon', coordinates: [[[0, 0], [10, 0], [10, 10], [0, 0]]] } }, [4, 0.2], [4, 0]],
      [{ type: 'Feature', geometry: { type: 'MultiPolygon', coordinates: [[[[0, 0], [10, 0], [10, 10], [0, 0]]]] } }, [4, 0.2], [4, 0]],
    ];
    for (const [feature, position, expected] of cases) {
      expect(findSnapPosition(position, position, { ...context, features: [feature] })).toEqual(expected);
    }
  });

  it('unprojects nearest segment positions and screen midpoints in nonlinear projections', () => {
    const highLatitudeLine: Feature = {
      type: 'Feature',
      geometry: { type: 'LineString', coordinates: [[0, 60], [0, 80]] },
    };
    const midpointPixel: Position = [
      0,
      (projectMercator([0, 60])[1] + projectMercator([0, 80])[1]) / 2,
    ];
    const expectedMidpoint = unprojectMercator(midpointPixel);
    const pointerPixel: Position = [0.01, midpointPixel[1]];
    const pointer = unprojectMercator(pointerPixel);

    const segment = findSnapPosition(pointer, pointerPixel, {
      features: [highLatitudeLine], project: projectMercator, unproject: unprojectMercator,
      toCoordinate: false, toLine: true, coordinateTolerance: 0, lineTolerance: 1,
    });
    expect(segment[0]).toBeCloseTo(0, 8);
    expect(segment[1]).toBeCloseTo(expectedMidpoint[1], 8);
    expect(segment[1]).not.toBeCloseTo(70, 8);

    expect(findSnapPosition(pointer, pointerPixel, {
      features: [highLatitudeLine], project: projectMercator, unproject: unprojectMercator,
      toCoordinate: false, toLine: false, toMidpoint: true, coordinateTolerance: 1, lineTolerance: 0,
    })[1]).toBeCloseTo(expectedMidpoint[1], 8);
  });

  it('uses the shortest longitude delta across the antimeridian', () => {
    const dateline: Feature = {
      type: 'Feature',
      geometry: { type: 'LineString', coordinates: [[179, 0], [-179, 0]] },
    };
    const projectDateline = (position: Position): Position => [
      ((position[0] - 179 + 180) % 360 + 360) % 360 - 180,
      position[1],
    ];
    const unprojectDateline = (pixel: Position): Position => [179 + pixel[0], pixel[1]];

    expect(findSnapPosition([180, 0.1], [1, 0.1], {
      features: [dateline], project: projectDateline, toCoordinate: false, toLine: true,
      coordinateTolerance: 0, lineTolerance: 1,
    })).toEqual([180, 0]);
    expect(findSnapPosition([180, 0.1], [1, 0.1], {
      features: [dateline], project: projectDateline, unproject: unprojectDateline,
      toCoordinate: false, toLine: false, toMidpoint: true, coordinateTolerance: 1, lineTolerance: 0,
    })).toEqual([180, 0]);

    const snapped = snapAngleToDegree([-179, 0.1], [179, 0], 90);
    expect(Math.hypot(snapped[0] - 179, snapped[1])).toBeCloseTo(Math.hypot(2, 0.1));
    expect(snapped[0]).toBeGreaterThan(180);
    expect(snapped[1]).toBeCloseTo(0, 8);
  });

  it('snaps angle and distance in screen space when a projection is provided', () => {
    const anchor: Position = [0, 70];
    const position: Position = [10, 71];
    const snapped = snapAngleToDegree(position, anchor, 90, false, undefined, {
      project: projectMercator,
      unproject: unprojectMercator,
    });
    const anchorPixel = projectMercator(anchor);
    const positionPixel = projectMercator(position);
    const snappedPixel = projectMercator(snapped);

    expect(snappedPixel[1]).toBeCloseTo(anchorPixel[1], 8);
    expect(Math.hypot(snappedPixel[0] - anchorPixel[0], snappedPixel[1] - anchorPixel[1]))
      .toBeCloseTo(Math.hypot(positionPixel[0] - anchorPixel[0], positionPixel[1] - anchorPixel[1]), 8);
    expect(snapped[0]).toBeGreaterThan(position[0]);
  });

  it('snaps angles and optionally prevents backtracking', () => {
    const snapped = snapAngleToDegree([10, 1], [0, 0], 90);
    expect(Math.hypot(snapped[0], snapped[1])).toBeCloseTo(Math.hypot(10, 1));
    expect(snapped[0]).toBeGreaterThan(10);
    expect(snapped[1]).toBeCloseTo(0);
    expect(snapAngleToDegree([-10, 1], [0, 0], 90, false, [-5, 0])).toEqual([-10, 1]);
    const backtracked = snapAngleToDegree([-10, 1], [0, 0], 90, true, [-5, 0]);
    expect(Math.hypot(backtracked[0], backtracked[1])).toBeCloseTo(Math.hypot(10, 1));
    expect(backtracked[0]).toBeLessThan(-10);
    expect(snapAngleToDegree([10, 1], [0, 0], 0)).toEqual([10, 1]);
  });

  it('projects only XY when point and line coordinates contain z', () => {
    const projected: Position[] = [];
    const projectXY = (position: Position): Position => {
      projected.push(position);
      return position;
    };
    const point: Feature = {
      type: 'Feature', geometry: { type: 'Point', coordinates: [0, 0, 100] },
    };
    const line3d: Feature = {
      type: 'Feature', geometry: { type: 'LineString', coordinates: [[0, 0, 10], [10, 0, 20]] },
    };

    expect(findSnapPosition([0.2, 0.2], [0.2, 0.2], {
      features: [point], project: projectXY, toCoordinate: true, toLine: true,
      coordinateTolerance: 1, lineTolerance: 1,
    })).toEqual([0, 0]);
    expect(findSnapPosition([4, 0.2], [4, 0.2], {
      features: [line3d], project: projectXY, toCoordinate: false, toLine: true,
      coordinateTolerance: 0, lineTolerance: 1,
    })).toEqual([4, 0]);
    expect(projected.length).toBeGreaterThan(0);
    expect(projected.every((position) => position.length === 2)).toBe(true);
  });

  it('keeps positions equal to the anchor before snapping angles', () => {
    expect(snapAngleToDegree([0, 0], [0, 0], 90)).toEqual([0, 0]);
    const anchored = snapAngleToDegree([10, 1], [0, 0], 90, false, [0, 0]);
    expect(anchored[0]).toBeGreaterThan(10);
  });

  it('falls back to the pointer position for unreachable and degenerate geometry', () => {
    const unreachable: Feature = {
      type: 'Feature', id: 'unreachable',
      geometry: { type: 'LineString', coordinates: [[0, 0], [4, 0]] },
    };
    expect(findSnapPosition([4, 0.2], [4, 0.2], {
      features: [unreachable],
      project: (position) => (position[1] === 0 ? null : position),
      unproject: () => null,
      toCoordinate: true, toLine: true, toMidpoint: true, coordinateTolerance: 1, lineTolerance: 1,
    })).toEqual([4, 0.2]);

    const degenerate: Feature = {
      type: 'Feature', id: 'degenerate',
      geometry: { type: 'LineString', coordinates: [[0, 0], [4, 0]] },
    };
    expect(findSnapPosition([2, 2], [2, 2], {
      features: [degenerate], project: () => [0, 0], toCoordinate: false, toLine: true,
      coordinateTolerance: 0, lineTolerance: 1,
    })).toEqual([2, 2]);

    const twoPoints: Feature = {
      type: 'Feature', id: 'two-points',
      geometry: { type: 'MultiPoint', coordinates: [[0, 0], [0, 1]] },
    };
    expect(findSnapPosition([0.5, 0.5], [0.5, 0.5], {
      features: [twoPoints], project, toCoordinate: true, toLine: false,
      coordinateTolerance: 2, lineTolerance: 0,
    })).toEqual([0, 0]);

    expect(findSnapPosition([4, 5], [4, 5], {
      features: [line], project, toCoordinate: false, toLine: true,
      coordinateTolerance: 0, lineTolerance: 1,
    })).toEqual([4, 5]);
  });

  it('keeps the original position when projection or unprojection fails', () => {
    expect(findSnapPosition([4, 0.2], [4, 0.2], {
      features: [line], project, unproject: () => null, toCoordinate: false, toLine: true,
      coordinateTolerance: 0, lineTolerance: 1,
    })).toEqual([4, 0.2]);

    expect(snapAngleToDegree([10, 1], [0, 0], 90, false, undefined, {
      project: () => null,
      unproject: () => null,
    })).toEqual([10, 1]);

    const projectUnlessPrevious = (value: Position): Position | null => (value[0] === 1 && value[1] === 1 ? null : value);
    expect(snapAngleToDegree([10, 1], [0, 0], 90, false, [1, 1], {
      project: projectUnlessPrevious,
      unproject: () => null,
    })).toEqual([10, 1]);

    expect(snapAngleToDegree([10, 1], [0, 0], 90, false, undefined, {
      project: (value) => value,
      unproject: () => null,
    })).toEqual([10, 1]);
  });
});
