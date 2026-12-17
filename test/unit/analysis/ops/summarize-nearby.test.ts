import { describe, expect, it } from 'vitest';
import { analyze } from '../../../../src/analysis';
import { input, point } from '../fixtures';

const aggregates = [{ op: 'count', as: 'count' }] as const;

describe('summarize-nearby', () => {
  it('uses geodesic neighborhoods across the antimeridian', async () => {
    const { data } = await analyze({
      type: 'summarize-nearby',
      source: input(point(179.999, 0), point(179.9, 0)),
      around: input(point(-179.999, 0), point(0, 0)),
      distance: 500,
      aggregates,
    });

    expect(data.features.map(({ properties }) => properties.count)).toEqual([1, 0]);
  });

  it('allows exact coordinate matches at radius zero but rejects negative radii', async () => {
    const source = input(point(0, 0), point(0.001, 0));
    const around = input(point(0, 0));
    const zero = await analyze({ type: 'summarize-nearby', source, around, distance: 0, aggregates });

    expect(zero.data.features[0].properties.count).toBe(1);
    await expect(analyze({
      type: 'summarize-nearby', source, around, distance: -1, aggregates,
    })).rejects.toThrow('distance must be non-negative');
  });
});
