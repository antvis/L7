import { describe, expect, it } from 'vitest';
import { analyze } from '../../../../src/analysis';
import { input, multiPolygon, point, rectangle } from '../fixtures';

describe('area', () => {
  it('reports square meters for disjoint parts of one feature', async () => {
    const west = rectangle(0, 0, 1, 1);
    const east = rectangle(2, 0, 3, 1);
    const single = await analyze({ type: 'area', source: input(west) });
    const multi = await analyze({ type: 'area', source: input(multiPolygon(west, east)) });

    expect(single.summary.area / 1e9).toBeCloseTo(12.36, 2);
    expect(multi.summary.area).toBeCloseTo(2 * single.summary.area);
    expect(multi.summary.count).toBe(1);
  });

  it('rejects point geometry', async () => {
    await expect(analyze({ type: 'area', source: input(point(0, 0)) }))
      .rejects.toThrow('Expected Polygon or MultiPolygon');
  });
});
