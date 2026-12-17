import { describe, expect, it } from 'vitest';
import { analyze } from '../../../../src/analysis';
import { input, line, multiPolygon, point, rectangle } from '../fixtures';

describe('contains', () => {
  it('finds a point inside a multipart polygon but excludes boundary-only matches', async () => {
    const { data } = await analyze({
      type: 'contains',
      source: input(multiPolygon(rectangle(0, 0, 1, 1), rectangle(2, 0, 3, 1)), rectangle(4, 0, 5, 1)),
      target: input(point(2.5, 0.5), point(4, 0.5)),
    });

    expect(data.features.map(({ properties }) => properties.contains)).toEqual([true, false]);
  });

  it('matches coincident points but does not let a point contain a line', async () => {
    const { data } = await analyze({
      type: 'contains',
      source: input(point(0, 0), point(2, 2)),
      target: input(line([0, 0], [2, 2]), point(2, 2)),
    });

    expect(data.features.map(({ properties }) => properties.contains)).toEqual([false, true]);
  });
});
