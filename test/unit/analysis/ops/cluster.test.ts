import { describe, expect, it } from 'vitest';
import { analyze } from '../../../../src/analysis';
import { input, point } from '../fixtures';

describe('cluster', () => {
  it('labels noise and nearby points separately', async () => {
    const source = input(point(0, 0), point(0.001, 0), point(0.002, 0), point(1, 1));
    const { data, summary } = await analyze({ type: 'cluster', source, distance: 300 });

    expect(summary.clusters).toBe(1);
    expect(data.features.map(({ properties }) => properties.cluster)).toEqual([0, 0, 0, null]);
    expect(data.features[3].properties.dbscan).toBe('noise');
  });

  it('reports no clusters when the source is empty', async () => {
    const { data, summary } = await analyze({ type: 'cluster', source: input(), distance: 300 });

    expect(data.features).toEqual([]);
    expect(summary).toEqual({ count: 0, clusters: 0 });
  });

  it('rejects a noninteger cluster size', async () => {
    await expect(analyze({ type: 'cluster', source: input(point(0, 0)), distance: 300, minPoints: 1.5 }))
      .rejects.toThrow('minPoints must be a positive integer');
  });
});
