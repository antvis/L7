import { describe, expect, it } from 'vitest';
import { analyze } from '../../../../src/analysis';
import { input, point } from '../fixtures';

describe('contour', () => {
  const grid = input(point(0, 0, { t: 0 }), point(2, 0, { t: 2 }), point(0, 1, { t: 0 }), point(2, 1, { t: 2 }));

  it('extracts isolines only for levels present in a rectangular grid', async () => {
    const { data } = await analyze({ type: 'contour', source: grid, field: 't', levels: [1, 5] });

    expect(data.features).toHaveLength(1);
    expect(data.features[0].properties).toEqual({ t: 1 });
    expect(data.features[0].geometry).toMatchObject({ type: 'MultiLineString' });
    expect(data.features[0].geometry.coordinates.flat()).toEqual(expect.arrayContaining([[1, 0], [1, 1]]));
  });

  it('rejects grids with a missing cell or only one row', async () => {
    const missingCell = input(...grid.data.features.slice(1));
    const oneRow = input(...grid.data.features.slice(0, 2));

    for (const source of [missingCell, oneRow]) {
      await expect(analyze({ type: 'contour', source, field: 't', levels: [1] }))
        .rejects.toThrow('complete regular grid');
    }
  });

  it('rejects nonfinite levels and missing sample values', async () => {
    await expect(analyze({ type: 'contour', source: grid, field: 't', levels: [Infinity] }))
      .rejects.toThrow('Contour levels must be finite');
    await expect(analyze({ type: 'contour', source: grid, field: 'temperature', levels: [1] }))
      .rejects.toThrow('Contour field must be numeric: temperature');
  });

  it('returns an empty collection if no levels were requested', async () => {
    const { data } = await analyze({ type: 'contour', source: grid, field: 't', levels: [] });

    expect(data.features).toEqual([]);
  });
});
