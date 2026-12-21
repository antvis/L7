import { expect, it } from 'vitest';
import { parseCSSPadding } from '../../../src/utils';

it.each([
  { input: undefined, expected: [0, 0, 0, 0] },
  { input: 10, expected: [10, 10, 10, 10] },
  { input: [1], expected: [1, 1, 1, 1] },
  { input: [10, 20], expected: [10, 20, 10, 20] },
  { input: [10, 20, 0], expected: [10, 20, 0, 20] },
  { input: [10, 20, 30, 40], expected: [10, 20, 30, 40] },
])('expands CSS padding $input to $expected', ({ input, expected }) => {
  expect(parseCSSPadding(input)).toEqual(expected);
});
