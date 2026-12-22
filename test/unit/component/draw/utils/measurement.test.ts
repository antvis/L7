import { describe, expect, it } from 'vitest';
import {
  formatArea,
  formatDistance,
  lineDistance,
  polygonArea,
} from '../../../../../src/component/draw/utils/measurement';
import type { Position } from '../../../../../src/source';

const EARTH_RADIUS_METERS = 6_371_008.8;
const DEGREE_IN_RADIANS = Math.PI / 180;

const square: Position[] = [
  [0, 0],
  [1, 0],
  [1, 1],
  [0, 1],
];

describe('lineDistance', () => {
  it('returns zero for empty and single-point lines', () => {
    expect(lineDistance([])).toEqual({ segments: [], total: 0 });
    expect(lineDistance([[116.4, 39.9]])).toEqual({ segments: [], total: 0 });
  });

  it('calculates approximate haversine segment and total distances in meters', () => {
    const oneDegree = EARTH_RADIUS_METERS * DEGREE_IN_RADIANS;
    const result = lineDistance([
      [0, 0],
      [1, 0],
      [1, 1],
    ]);

    expect(result.segments).toHaveLength(2);
    expect(result.segments[0]).toBeCloseTo(oneDegree, 6);
    expect(result.segments[1]).toBeCloseTo(oneDegree, 6);
    expect(result.segments[0]).toBeCloseTo(111_195.08, 2);
    expect(result.total).toBeCloseTo(2 * oneDegree, 6);
  });
});

describe('polygonArea', () => {
  it('returns zero for missing or incomplete rings', () => {
    expect(polygonArea([])).toBe(0);
    expect(polygonArea([[]])).toBe(0);
    expect(
      polygonArea([
        [
          [0, 0],
          [1, 1],
        ],
      ]),
    ).toBe(0);
    expect(polygonArea([[[0, 0], [1, 0], [0, 0]]])).toBe(0);
  });

  it('calculates an approximate spherical area for an unclosed polygon', () => {
    const expected = EARTH_RADIUS_METERS ** 2 * DEGREE_IN_RADIANS * Math.sin(DEGREE_IN_RADIANS);

    expect(polygonArea([square])).toBeCloseTo(expected, 0);
    expect(polygonArea([square])).toBeCloseTo(12_363_718_145, -3);
  });

  it('treats closed and unclosed rings equally and ignores winding direction', () => {
    const closedSquare = [...square, square[0]];
    const reversedSquare = [...square].reverse();

    expect(polygonArea([closedSquare])).toBeCloseTo(polygonArea([square]), 6);
    expect(polygonArea([reversedSquare])).toBeCloseTo(polygonArea([square]), 6);
  });

  it('subtracts all holes from the outer ring', () => {
    const firstHole: Position[] = [
      [0.1, 0.1],
      [0.3, 0.1],
      [0.3, 0.3],
      [0.1, 0.3],
    ];
    const secondHole: Position[] = [
      [0.6, 0.6],
      [0.8, 0.6],
      [0.8, 0.8],
      [0.6, 0.8],
      [0.6, 0.6],
    ];
    const expected =
      polygonArea([square]) - polygonArea([firstHole]) - polygonArea([secondHole]);

    expect(Math.abs(polygonArea([square, firstHole, secondHole]) - expected)).toBeLessThan(1);
    expect(polygonArea([square, firstHole])).toBeLessThan(polygonArea([square]));
  });
});

describe('measurement formatting', () => {
  it('formats distances with two decimal places and switches at 1000 meters', () => {
    expect(formatDistance(0)).toBe('0.00 m');
    expect(formatDistance(999.999)).toBe('1000.00 m');
    expect(formatDistance(1000)).toBe('1.00 km');
    expect(formatDistance(1234.56)).toBe('1.23 km');
  });

  it('formats areas with two decimal places and switches above one square kilometer', () => {
    expect(formatArea(0)).toBe('0.00 m²');
    expect(formatArea(1234.56)).toBe('1234.56 m²');
    expect(formatArea(1_000_000)).toBe('1000000.00 m²');
    expect(formatArea(1_000_001)).toBe('1.00 km²');
    expect(formatArea(2_345_678)).toBe('2.35 km²');
  });
});
