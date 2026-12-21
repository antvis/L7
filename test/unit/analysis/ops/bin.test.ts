import { describe, expect, it } from 'vitest';
import { analyze } from '../../../../src/analysis';
import { input, point } from '../fixtures';

describe('bin', () => {
  it('defaults to square polygons and keeps the requested weight totals', async () => {
    const source = input(point(0, 0, { visits: 3 }), point(0.001, 0, { visits: 2 }), point(1, 1, { visits: 1 }));
    const { data } = await analyze({
      type: 'bin',
      source,
      size: 1000,
      aggregates: [{ op: 'sum', field: 'visits', as: 'visits' }],
    });

    expect(data.features.map(({ properties }) => properties)).toEqual([
      { count: 2, visits: 5 },
      { count: 1, visits: 1 },
    ]);
    for (const { geometry } of data.features) {
      if (geometry.type !== 'Polygon') throw new Error('Expected polygon');
      const [ring] = geometry.coordinates;
      expect(ring).toHaveLength(5);
      expect(ring[0]).toEqual(ring[ring.length - 1]);
    }
  });

  it('assigns points in every direction to the hexagons that contain them', async () => {
    const source = input(
      point(0, 0),
      point(0.001, 0),
      point(0.011, 0.003),
      point(0.003, 0.011),
      point(-0.011, 0.003),
      point(0.003, -0.011),
      point(-0.003, -0.011),
      point(0.011, -0.003),
    );
    const { data } = await analyze({ type: 'bin', source, shape: 'hexagon', size: 1000 });
    const verified = await analyze({
      type: 'summarize-within',
      points: source,
      polygons: { data },
      aggregates: [{ op: 'count', as: 'pointsWithin' }],
    });

    expect(verified.data.features.reduce((sum, feature) => sum + Number(feature.properties.pointsWithin), 0))
      .toBe(source.data.features.length);
    for (const { geometry, properties } of verified.data.features) {
      if (geometry.type !== 'Polygon') throw new Error('Expected polygon');
      const [ring] = geometry.coordinates;
      expect(ring).toHaveLength(7);
      expect(ring[0]).toEqual(ring[ring.length - 1]);
      expect(properties.pointsWithin).toBe(properties.count);
    }
  });

  it('rejects a cell size of zero', async () => {
    await expect(analyze({ type: 'bin', source: input(point(0, 0)), size: 0 }))
      .rejects.toThrow('size must be positive');
  });
});
