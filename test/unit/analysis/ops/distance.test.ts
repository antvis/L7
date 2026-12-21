import { expect, it } from 'vitest';
import { analyze } from '../../../../src/analysis';

it('reports great-circle distance in meters and returns a line between the inputs', async () => {
  const { data, summary } = await analyze({ type: 'distance', from: [0, 0], to: [1, 0] });

  expect(summary.distance).toBeCloseTo(111195.08, 2);
  expect(data.features[0]).toMatchObject({
    geometry: { type: 'LineString', coordinates: [[0, 0], [1, 0]] },
    properties: { distance: summary.distance },
  });
});
