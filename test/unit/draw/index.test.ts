import { expect, expectTypeOf, it } from 'vitest';
import type { DrawConfig, DrawUpdate } from '../../../src/draw/types';
import * as draw from '../../../src/draw';

it('exposes only the store and history at runtime', () => {
  expect(Object.keys(draw).sort()).toEqual(['DrawHistory', 'DrawStore']);
});

it('exposes the component configuration types', () => {
  expectTypeOf<draw.DrawConfig>().toEqualTypeOf<DrawConfig>();
  expectTypeOf<draw.DrawUpdate>().toEqualTypeOf<DrawUpdate>();
});
