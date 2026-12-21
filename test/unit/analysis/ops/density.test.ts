import { describe, expect, it } from 'vitest';
import { analyze } from '../../../../src/analysis';
import { metersBetween } from '../../../../src/analysis/utils';
import { input, point } from '../fixtures';

describe('density', () => {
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

  it('handles empty source or targets and rejects non-positive radii', async () => {
    const emptySource = await analyze({
      type: 'density',
      source: input(),
      targets: input(point(120, 30)),
      radius: 500,
    });
    expect(emptySource.data.features[0].properties.density).toBe(0);

    const emptyTargets = await analyze({
      type: 'density',
      source: input(point(120, 30)),
      targets: input(),
      radius: 500,
    });
    expect(emptyTargets.data.features).toEqual([]);
    expect(emptyTargets.summary.count).toBe(0);

    await expect(analyze({
      type: 'density',
      source: input(point(120, 30)),
      targets: input(),
      radius: 0,
    })).rejects.toThrow('radius must be positive');
  });

  it('matches brute-force counts across same-latitude, antimeridian, and polar neighborhoods', async () => {
    const source = [
      ...Array.from({ length: 80 }, (_, i) => point(-170 + i * 4.2, 30)),
      point(179.999, 0),
      point(-179.999, 0),
      point(10, 89.999),
      point(-170, 89.999),
    ];
    const targets = [
      point(0, 30),
      point(-179.999, 0),
      point(90, 90),
      point(0, -60),
    ];
    const radius = 500_000;
    const earthRadiusKm = 6371.0088;
    const area = 4 * Math.PI * (earthRadiusKm * Math.sin(radius / (2 * earthRadiusKm * 1000))) ** 2;

    const { data } = await analyze({
      type: 'density',
      source: input(...source),
      targets: input(...targets),
      radius,
    });

    const expected = targets.map((target) => {
      const count = source.filter((item) => metersBetween(target.geometry.coordinates, item.geometry.coordinates) <= radius).length;
      return count / area;
    });

    expect(data.features.map(({ properties }) => properties.density)).toEqual(expected);
  });
});
