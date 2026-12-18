import { describe, expect, it } from 'vitest';
import { analyze } from '../../../../src/analysis';
import type { AnalysisFeature } from '../../../../src/analysis/types';
import { summarize } from '../../../../src/analysis/utils';
import { input, point, rectangle } from '../fixtures';

function feature(properties: Record<string, unknown>): AnalysisFeature {
  return {
    type: 'Feature',
    geometry: { type: 'Point', coordinates: [0, 0] },
    properties,
  };
}

describe('summarize', () => {
  it('ignores inherited properties such as constructor when counting a field', async () => {
    const points = input(point(0.5, 0.5, {}), point(0.6, 0.6, { constructor: 'custom' }));
    const polygons = input(rectangle(0, 0, 1, 1));

    const { data } = await analyze({
      type: 'summarize-within',
      points,
      polygons,
      aggregates: [
        { op: 'count', field: 'constructor', as: 'ctorCount' },
        { op: 'count', field: 'toString', as: 'toStringCount' },
      ],
    });

    expect(data.features[0].properties.ctorCount).toBe(1);
    expect(data.features[0].properties.toStringCount).toBe(0);
  });

  it('ignores inherited numeric values and supports null-prototype property objects', () => {
    const inherited = Object.create({ score: 10 }) as Record<string, unknown>;
    const nullProto = Object.assign(Object.create(null) as Record<string, unknown>, { score: 4 });
    const features = [feature(inherited), feature(nullProto)];

    expect(summarize(features, [
      { op: 'count', field: 'score', as: 'count' },
      { op: 'sum', field: 'score', as: 'sum' },
      { op: 'mean', field: 'score', as: 'mean' },
      { op: 'min', field: 'score', as: 'min' },
      { op: 'max', field: 'score', as: 'max' },
    ])).toEqual({
      count: 1,
      sum: 4,
      mean: 4,
      min: 4,
      max: 4,
    });
  });
});
