import { expect, expectTypeOf, it } from 'vitest';
import type { DrawConfig, DrawUpdate } from '../../../../src';
import * as draw from '../../../../src/component/draw';

it('exposes only the component at runtime', () => {
  expect(Object.keys(draw)).toEqual(['Draw']);
});

it('exposes the component configuration types', () => {
  expectTypeOf<draw.DrawConfig>().toEqualTypeOf<DrawConfig>();
  expectTypeOf<draw.DrawUpdate>().toEqualTypeOf<DrawUpdate>();
});
