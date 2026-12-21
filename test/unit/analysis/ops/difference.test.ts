import { describe, expect, it } from 'vitest';
import { analyze } from '../../../../src/analysis';
import { input, rectangle } from '../fixtures';

describe('difference', () => {
  it('subtracts an inner area as a hole and omits fully removed features', async () => {
    const city = rectangle(0, 0, 4, 4, { city: 'A' });
    const lake = rectangle(1, 1, 2, 2);
    const { data } = await analyze({ type: 'difference', source: input(city, lake), target: input(lake) });

    expect(data.features).toHaveLength(1);
    expect(data.features[0]).toMatchObject({ geometry: { type: 'Polygon' }, properties: city.properties });
    expect(data.features[0].geometry.coordinates).toHaveLength(2);
  });

  it('keeps the source unchanged when nothing is subtracted', async () => {
    const source = input(rectangle(0, 0, 4, 4, { city: 'A' }));
    const { data } = await analyze({ type: 'difference', source, target: input() });

    expect(data).toEqual(source.data);
  });
});
