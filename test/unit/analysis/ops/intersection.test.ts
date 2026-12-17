import { expect, it } from 'vitest';
import { analyze } from '../../../../src/analysis';
import { input, rectangle } from '../fixtures';

it('returns the polygon overlap per pair, with the original source and target indices', async () => {
  const target = input(rectangle(5, 5, 6, 6), rectangle(1, 1, 2, 2, { zone: 1 }));
  const { data } = await analyze({
    type: 'intersection', source: input(rectangle(0, 0, 4, 4, { city: 'A' })), target,
  });

  expect(data.features).toEqual([{
    ...target.data.features[1],
    properties: { city: 'A', sourceIndex: 0, targetIndex: 1, joined: { zone: 1 } },
  }]);
});
