import { describe, expect, it } from 'vitest';
import { analyze } from '../../../../src/analysis';
import { input, line, multiLine, point, rectangle } from '../fixtures';

describe('clip', () => {
  const mask = input(rectangle(1, 1, 2, 2));

  it('keeps source attributes on clipped polygons and omits disjoint features', async () => {
    const { data } = await analyze({
      type: 'clip',
      source: input(rectangle(0, 0, 4, 4, { city: 'A' }), rectangle(5, 5, 6, 6)),
      mask,
    });

    expect(data.features).toEqual([{ ...mask.data.features[0], properties: { city: 'A' } }]);
  });

  it('clips crossing line parts, keeps interior parts, and drops exterior parts', async () => {
    const road = multiLine(
      line([0, 1.5], [3, 1.5]),
      line([1.25, 1.25], [1.75, 1.25]),
      line([0, 0], [1, 0]),
      line([1.5, 1.5], [1.5, 1.5]),
    );
    const { data } = await analyze({ type: 'clip', source: input(road, line([5, 5], [6, 6])), mask });

    expect(data.features).toHaveLength(1);
    expect(data.features[0].geometry).toEqual({
      type: 'MultiLineString',
      coordinates: [[[1, 1.5], [2, 1.5]], [[1.25, 1.25], [1.75, 1.25]]],
    });
  });

  it('keeps boundary points but returns no features for an empty mask', async () => {
    const source = input(point(1, 1), point(0, 0));
    const clipped = await analyze({ type: 'clip', source, mask });
    const empty = await analyze({ type: 'clip', source, mask: input() });

    expect(clipped.data.features).toEqual([point(1, 1)]);
    expect(empty.data.features).toEqual([]);
  });
});
