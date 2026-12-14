import { expect, expectTypeOf, it } from 'vitest';
import type { DataInput } from '../../../src';
import * as analysis from '../../../src/analysis';

it('only exposes analyze at runtime and returns a valid layer input', () => {
  expect(Object.keys(analysis)).toEqual(['analyze']);
  expectTypeOf<analysis.AnalysisResult['data']>().toMatchTypeOf<DataInput>();
});
