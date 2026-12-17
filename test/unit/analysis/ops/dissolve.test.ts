import { describe, expect, it } from 'vitest';
import { analyze } from '../../../../src/analysis';
import { input, rectangle } from '../fixtures';

describe('dissolve', () => {
  it('merges polygons by property and groups missing values under null', async () => {
    const source = input(
      rectangle(0, 0, 2, 2, { city: 'A' }),
      rectangle(1, 0, 3, 2, { city: 'A' }),
      rectangle(8, 0, 9, 1, { city: 'B' }),
      rectangle(10, 0, 11, 1),
    );
    const { data } = await analyze({ type: 'dissolve', source, field: 'city' });

    expect(data.features).toEqual([
      rectangle(0, 0, 3, 2, { city: 'A' }),
      rectangle(8, 0, 9, 1, { city: 'B' }),
      rectangle(10, 0, 11, 1, { city: null }),
    ]);
  });

  it('merges all polygons when no grouping field is set', async () => {
    const source = input(rectangle(0, 0, 2, 2, { city: 'A' }), rectangle(1, 0, 3, 2, { city: 'B' }));
    const { data } = await analyze({ type: 'dissolve', source });

    expect(data.features).toEqual([rectangle(0, 0, 3, 2)]);
  });
});
