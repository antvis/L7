import { describe, expect, it } from 'vitest';
import { analyze } from '../../../../src/analysis';
import { input, line, multiPolygon, point, rectangle } from '../fixtures';

describe('filter-within', () => {
  it('queries all parts of a region, excludes holes, and emits each matching point once', async () => {
    const withHole = rectangle(0, 0, 4, 4);
    withHole.geometry.coordinates.push([[1, 1], [1, 3], [3, 3], [3, 1], [1, 1]]);
    const points = input(
      point(0.5, 0.5, { id: 'inside' }),
      point(0, 2, { id: 'edge' }),
      point(2, 2, { id: 'hole' }),
      point(8.5, 0.5, { id: 'island' }),
      point(9.5, 0.5, { id: 'outside' }),
    );
    const polygons = input(
      multiPolygon(withHole, rectangle(8, 0, 9, 1)),
      rectangle(0.25, 0.25, 0.75, 0.75),
    );
    const inclusive = await analyze({ type: 'filter-within', points, polygons });
    const strict = await analyze({ type: 'filter-within', points, polygons, includeBoundary: false });

    expect(inclusive.data.features.map(({ properties }) => properties.id)).toEqual(['inside', 'edge', 'island']);
    expect(strict.data.features.map(({ properties }) => properties.id)).toEqual(['inside', 'island']);
  });

  it('rejects a nonpoint input to a point query', async () => {
    await expect(analyze({
      type: 'filter-within',
      points: input(line([0, 0], [1, 1])),
      polygons: input(rectangle(0, 0, 2, 2)),
    })).rejects.toThrow('Expected Point features');
  });
});
