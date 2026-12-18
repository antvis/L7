import { expect, expectTypeOf, it } from 'vitest';
import type { DataInput } from '../../../src';
import * as analysis from '../../../src/analysis';

it('exposes analysis and GCJ-02 coordinate conversion and returns a valid layer input', () => {
  expect(Object.keys(analysis)).toEqual(['analyze', 'gcj02ToWgs84']);
  const [longitude, latitude] = analysis.gcj02ToWgs84(116.4136, 39.9056);
  expect(longitude).toBeCloseTo(116.40736, 5);
  expect(latitude).toBeCloseTo(39.90420, 5);
  expectTypeOf<analysis.AnalysisResult['data']>().toMatchTypeOf<DataInput>();
});
