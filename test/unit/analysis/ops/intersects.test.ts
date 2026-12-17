import { expect, it } from 'vitest';
import { analyze } from '../../../../src/analysis';
import { input, point, rectangle } from '../fixtures';

it('marks interior points and boundary touches, but not disjoint points', async () => {
  const { data } = await analyze({
    type: 'intersects',
    source: input(point(0.5, 0.5), point(0, 0.5), point(3, 3)),
    target: input(rectangle(0, 0, 1, 1)),
  });

  expect(data.features.map(({ properties }) => properties.intersects)).toEqual([true, true, false]);
});
