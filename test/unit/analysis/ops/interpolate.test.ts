import { describe, expect, it } from 'vitest';
import { analyze } from '../../../../src/analysis';
import { input, point } from '../fixtures';

describe('interpolate', () => {
  it('keeps exact values and weights the remaining numeric samples by distance', async () => {
    const { data } = await analyze({
      type: 'interpolate',
      source: input(point(0, 0, { t: 10 }), point(2, 0, { t: 30 }), point(1, 0, { t: null })),
      targets: input(point(0, 0), point(1, 0), point(0.5, 0)),
      field: 't',
    });

    expect(data.features.map(({ properties }) => properties.t)).toEqual([10, 20, 12]);
  });

  it('preserves targets with a null result when no samples have the requested value', async () => {
    const { data } = await analyze({
      type: 'interpolate',
      source: input(point(0, 0, { t: 'missing' })),
      targets: input(point(1, 0, { name: 'target' })),
      field: 't',
    });

    expect(data.features).toEqual([point(1, 0, { name: 'target', t: null })]);
  });
});
