import { describe, expect, it } from 'vitest';
import { analyze } from '../../../../src/analysis';
import { input, point } from '../fixtures';

describe('nearest', () => {
  it('reports the meter distance to the nearest target and keeps the first equal match', async () => {
    const { data } = await analyze({
      type: 'nearest',
      source: input(point(0.8, 0)),
      target: input(point(0, 0), point(1, 0), point(1, 0), point(2, 0)),
    });

    expect(data.features[0].properties.nearestIndex).toBe(1);
    expect(data.features[0].properties.distance).toBeCloseTo(22239.016, 2);
  });

  it('preserves source points when the target is empty', async () => {
    const { data } = await analyze({ type: 'nearest', source: input(point(0.8, 0)), target: input() });

    expect(data.features[0].properties).toEqual({ nearestIndex: null, distance: null });
  });
});
