import { describe, expect, it } from 'vitest';
import { analyze } from '../../../../src/analysis';
import { input, point, rectangle } from '../fixtures';

describe('spatial-join', () => {
  const target = input(rectangle(0, 0, 1, 1, { name: 'first' }), rectangle(0, 0, 2, 2, { name: 'second' }));

  it('left joins the first match and keeps unmatched rows', async () => {
    const { data } = await analyze({
      type: 'spatial-join',
      source: input(point(0.5, 0.5), point(0, 0.5), point(3, 3)),
      target,
      predicate: 'within',
    });

    expect(data.features.map(({ properties }) => properties)).toEqual([
      { joinIndex: 0, joined: { name: 'first' } },
      { joinIndex: null, joined: null },
      { joinIndex: null, joined: null },
    ]);
  });

  it('defaults to intersection, including boundary touches', async () => {
    const { data } = await analyze({ type: 'spatial-join', source: input(point(0, 0.5)), target });

    expect(data.features[0].properties).toEqual({ joinIndex: 0, joined: { name: 'first' } });
  });
});
