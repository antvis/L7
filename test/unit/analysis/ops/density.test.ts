import { expect, it } from 'vitest';
import { analyze } from '../../../../src/analysis';
import { input, point } from '../fixtures';

it('reports point density per square kilometer and zero when there are no neighbors', async () => {
  const { data } = await analyze({
    type: 'density',
    source: input(point(0, 0), point(0.001, 0), point(0.002, 0), point(1, 1)),
    targets: input(point(0, 0), point(2, 2)),
    radius: 500,
  });

  expect(data.features[0].properties.density).toBeCloseTo(3 / (Math.PI * 0.5 ** 2));
  expect(data.features[1].properties.density).toBe(0);
});
