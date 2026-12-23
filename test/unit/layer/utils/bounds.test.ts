import { describe, expect, it } from 'vitest';
import { coordinateBounds } from '../../../../src/layer/utils';

describe('coordinateBounds', () => {
  it('computes raw [minX, minY, maxX, maxY] across 2D, 3D, and nested coordinate lists', () => {
    expect(coordinateBounds([[1, 2], [-3, 5], [4, -1]])).toEqual([-3, -1, 4, 5]);
    expect(coordinateBounds([[10, 20, 100], [15, 25, 200]])).toEqual([10, 20, 15, 25]);
    expect(coordinateBounds([
      [[[0, 0], [10, 0], [10, 10], [0, 10]]],
      [[[-5, 2], [2, 12], [-5, 12]]],
    ])).toEqual([-5, 0, 10, 12]);
  });

  it('returns null for empty or non-finite coordinate inputs and skips invalid points', () => {
    expect(coordinateBounds([])).toBeNull();
    expect(coordinateBounds([[], [[]]])).toBeNull();
    expect(coordinateBounds([[NaN, 1], [Infinity, 2]])).toBeNull();
    expect(coordinateBounds([[NaN, 10], [Infinity, -5], [2, 3], [6, 8]])).toEqual([2, 3, 6, 8]);
  });
});
