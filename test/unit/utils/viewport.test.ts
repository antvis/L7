import { Matrix4 } from '@math.gl/core/matrix';
import { describe, expect, it } from 'vitest';
import { globePosition, projectToPixels, unprojectFromPixels } from '../../../src/utils/viewport';

describe('viewport coordinates', () => {
  it.each([
    [[0, 0], [1, 0, 0]],
    [[90, 0], [0, 1, 0]],
    [[0, -90], [0, 0, -1]],
  ] as const)('maps longitude and latitude %j to a unit globe position', ([longitude, latitude], expected) => {
    const position = globePosition([longitude, latitude]);
    expect(position).toEqual(expected.map((value) => expect.closeTo(value)));
  });

  it('round-trips pixels with a top-left origin and the projected depth', () => {
    const matrix = new Matrix4().translate([0.25, -0.5, 0.25]);
    const point: [number, number, number] = [0.25, -0.25, 0.25];
    const pixel = projectToPixels(matrix, point, 800, 600);

    expect(pixel).toEqual([600, 525]);
    expect(unprojectFromPixels(matrix.clone().invert(), pixel, 0.5, 800, 600)).toEqual(point);
  });
});
