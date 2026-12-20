import type { IBounds } from '../src/geo';
import { boundsContains, flow, getAngle, lnglatDistance, padBounds } from '../src/geo';

describe('geo', () => {
  it('padBounds', () => {
    const bounds: IBounds = [
      [112, 30],
      [116, 34],
    ];
    const bounds2 = padBounds(bounds, 0.5);
    expect(bounds2).toEqual([
      [110, 28],
      [118, 36],
    ]);
  });

  it('boundContain', () => {
    const bounds: IBounds = [
      [112, 30],
      [116, 34],
    ];
    const b2: IBounds = [
      [113, 30],
      [115, 33],
    ];
    const b3: IBounds = [
      [110, 30],
      [115, 33],
    ];
    expect(boundsContains(bounds, b2)).toEqual(true);
    expect(boundsContains(bounds, b3)).toEqual(false);
  });

  it('lnglatDistance defaults to meters', () => {
    const meters = lnglatDistance([116, 39], [117, 39]);
    expect(meters).toBeCloseTo(86414.37, 1);
  });

  it('lnglatDistance respects the units parameter', () => {
    const meters = lnglatDistance([116, 39], [117, 39], 'meters');
    const kilometers = lnglatDistance([116, 39], [117, 39], 'kilometers');
    expect(kilometers).toBeCloseTo(meters / 1000, 5);
  });

  it('getAngle handles axis-aligned vectors', () => {
    expect(getAngle([0, 1], [0, 1])).toBe(0);
    expect(getAngle([0, 1], [1, 0])).toBe(90);
    expect(getAngle([0, 1], [0, -1])).toBe(180);
    expect(getAngle([0, 1], [-1, 0])).toBe(270);
    expect(getAngle([0, 1], [0, 0])).toBe(0);
  });

  it('getAngle is continuous around the vertical axis', () => {
    expect(getAngle([0, 1], [1e-9, -1])).toBeCloseTo(180);
    expect(getAngle([0, 1], [-1e-9, -1])).toBeCloseTo(180);
    expect(getAngle([0, 1], [1e-9, 1])).toBeCloseTo(0);
    expect(getAngle([0, 1], [-1e-9, 1])).toBeCloseTo(360);
    expect(getAngle([0, 1], [1, 1])).toBeCloseTo(45);
    expect(getAngle([0, 1], [-1, -1])).toBeCloseTo(225);
  });

  it('flow gives vertical segments the same rotation as nearby ones', () => {
    const exact = flow([
      [0, 0],
      [0, 1],
    ])!;
    const nearly = flow([
      [0, 0],
      [1e-9, 1],
    ])!;
    expect(exact[0].rotation).toBe(180);
    expect(nearly[0].rotation).toBeCloseTo(180);
  });

  it('flow gives a finite rotation for repeated points', () => {
    const path = flow([
      [0, 0],
      [0, 0],
      [1, 0],
    ])!;
    expect(path.every((p) => Number.isFinite(p.rotation))).toBe(true);
  });
});
