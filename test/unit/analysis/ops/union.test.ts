import { describe, expect, it } from 'vitest';
import { analyze } from '../../../../src/analysis';
import { input, multiPolygon, rectangle } from '../fixtures';

describe('union', () => {
  it('merges overlaps and keeps disjoint parts in a single feature', async () => {
    const source = input(multiPolygon(rectangle(0, 0, 2, 2), rectangle(6, 0, 7, 1)), rectangle(1, 0, 3, 2));
    const { data } = await analyze({ type: 'union', source });

    expect(data.features).toEqual([multiPolygon(rectangle(0, 0, 3, 2), rectangle(6, 0, 7, 1))]);
  });

  it('produces no geometry for an empty input', async () => {
    const { data, summary } = await analyze({ type: 'union', source: input() });

    expect(data.features).toEqual([]);
    expect(summary.count).toBe(0);
  });
});
