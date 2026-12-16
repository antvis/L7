import { describe, expect, it } from 'vitest';
import { analyze } from '../../../../src/analysis';
import { input, line, point, rectangle } from '../fixtures';

describe('buffer', () => {
  it('buffers points, lines, and polygons without mutating the source', async () => {
    const source = input(point(0, 0), line([0, 0], [0, 1]), rectangle(0, 0, 1, 1, { name: 'zone' }));
    const copy = structuredClone(source);
    const { data } = await analyze({ type: 'buffer', source, distance: 500 });

    expect(data.features.map(({ geometry }) => geometry.type)).toEqual(['Polygon', 'Polygon', 'Polygon']);
    expect(data.features[2].properties).toEqual({ name: 'zone' });
    expect(source).toEqual(copy);
  });

  it('omits a polygon fully removed by a negative buffer', async () => {
    const source = input(rectangle(0, 0, 0.001, 0.001));
    const result = await analyze({ type: 'buffer', source, distance: -100 });

    expect(result.data.features).toEqual([]);
    expect(result.summary.count).toBe(0);
  });

  it('rejects a nonfinite buffer distance', async () => {
    await expect(analyze({
      type: 'buffer', source: input(point(0, 0)), distance: NaN,
    })).rejects.toThrow('distance must be finite');
  });
});
