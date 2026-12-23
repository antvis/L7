import type { Feature, Point } from 'geojson';
import { describe, expect, it } from 'vitest';
import { analyze } from '../../../../src/analysis';
import { metersBetween } from '../../../../src/analysis/utils';
import { input, point } from '../fixtures';

const aggregates = [{ op: 'count', as: 'count' }] as const;
const numericAggregates = [
  { op: 'count', as: 'count' },
  { op: 'count', field: 'weight', as: 'fieldCount' },
  { op: 'sum', field: 'weight', as: 'total' },
  { op: 'mean', field: 'weight', as: 'avgWeight' },
  { op: 'min', field: 'weight', as: 'minWeight' },
  { op: 'max', field: 'weight', as: 'maxWeight' },
] as const;

function seeded(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function bruteSummarize(source: Feature<Point>[], around: Feature<Point>[], radius: number) {
  return around.map((center) => {
    let count = 0;
    let fieldCount = 0;
    let numericCount = 0;
    let total = 0;
    let minWeight = Infinity;
    let maxWeight = -Infinity;
    for (const item of source) {
      if (!(metersBetween(center.geometry.coordinates, item.geometry.coordinates) <= radius)) continue;
      count++;
      const weight = item.properties?.weight;
      if (weight != null) fieldCount++;
      if (typeof weight === 'number' && Number.isFinite(weight)) {
        numericCount++;
        total += weight;
        minWeight = Math.min(minWeight, weight);
        maxWeight = Math.max(maxWeight, weight);
      }
    }
    return {
      count,
      fieldCount,
      total,
      avgWeight: numericCount ? total / numericCount : null,
      minWeight: numericCount ? minWeight : null,
      maxWeight: numericCount ? maxWeight : null,
    };
  });
}

describe('summarize-nearby', () => {
  it('uses geodesic neighborhoods across the antimeridian', async () => {
    const { data } = await analyze({
      type: 'summarize-nearby',
      source: input(point(179.999, 0), point(179.9, 0)),
      around: input(point(-179.999, 0), point(0, 0)),
      distance: 500,
      aggregates,
    });

    expect(data.features.map(({ properties }) => properties.count)).toEqual([1, 0]);
  });

  it('allows exact coordinate matches at radius zero but rejects negative radii', async () => {
    const source = input(point(0, 0), point(0.001, 0));
    const around = input(point(0, 0));
    const zero = await analyze({ type: 'summarize-nearby', source, around, distance: 0, aggregates });

    expect(zero.data.features[0].properties.count).toBe(1);
    await expect(analyze({
      type: 'summarize-nearby', source, around, distance: -1, aggregates,
    })).rejects.toThrow('distance must be non-negative');
  });

  it('handles empty source and empty around collections', async () => {
    const emptySource = await analyze({
      type: 'summarize-nearby',
      source: input(),
      around: input(point(120, 30)),
      distance: 500,
      aggregates: numericAggregates,
    });
    expect(emptySource.data.features[0].properties).toEqual({
      count: 0,
      fieldCount: 0,
      total: 0,
      avgWeight: null,
      minWeight: null,
      maxWeight: null,
    });

    const emptyAround = await analyze({
      type: 'summarize-nearby',
      source: input(point(120, 30, { weight: 5 })),
      around: input(),
      distance: 500,
      aggregates: numericAggregates,
    });
    expect(emptyAround.data.features).toEqual([]);
    expect(emptyAround.summary.count).toBe(0);

    await expect(analyze({
      type: 'summarize-nearby',
      source: input(point(120, 30)),
      around: input(),
      distance: -1,
      aggregates,
    })).rejects.toThrow('distance must be non-negative');
  });

  it('keeps inclusive boundary semantics and coincident matches across poles and antimeridian', async () => {
    const filler = Array.from({ length: 48 }, (_, i) => point(-125 + (i % 12) * 20, -45 + Math.floor(i / 12) * 20));
    const exact = metersBetween([0, 0], [0.1, 0]);

    const included = await analyze({
      type: 'summarize-nearby',
      source: input(...filler, point(0.1, 0)),
      around: input(point(0, 0)),
      distance: exact,
      aggregates,
    });
    const excluded = await analyze({
      type: 'summarize-nearby',
      source: input(...filler, point(0.1, 0)),
      around: input(point(0, 0)),
      distance: exact - 1e-6,
      aggregates,
    });

    expect(included.data.features[0].properties.count).toBe(1);
    expect(excluded.data.features[0].properties.count).toBe(0);

    const coincident = await analyze({
      type: 'summarize-nearby',
      source: input(...filler, point(180, 0), point(-180, 0), point(10, 90), point(170, 90)),
      around: input(point(-180, 0), point(10, 90)),
      distance: 0,
      aggregates,
    });
    expect(coincident.data.features.map(({ properties }) => properties.count)).toEqual([2, 1]);

    const poleMicro = await analyze({
      type: 'summarize-nearby',
      source: input(...filler, point(10, 90), point(170, 90)),
      around: input(point(-45, 90)),
      distance: 1e-6,
      aggregates,
    });
    expect(poleMicro.data.features[0].properties.count).toBe(2);
  });

  it('matches brute force for poles, wrapped/out-of-range longitudes, and antipodal radii', async () => {
    const filler = Array.from(
      { length: 64 },
      (_, i) => point(-150 + (i % 16) * 20, -60 + Math.floor(i / 16) * 40, { weight: i + 1 }),
    );
    const source = [
      ...filler,
      point(179.9, 10, { weight: 100 }),
      point(-179.9, 10, { weight: 200 }),
      point(10, 90, { weight: 300 }),
      point(135, -89.95, { weight: 400 }),
      point(180, -8, { weight: 500 }),
    ];
    const around = [
      point(179.95, 10),
      point(-179.95, 10),
      point(180.05, 10),
      point(1e20, 0),
      point(-45, 90),
      point(-45, -89.95),
      point(0, 8),
    ];

    for (const radius of [25_000, 19_900_000, 25_000_000]) {
      const { data } = await analyze({
        type: 'summarize-nearby',
        source: input(...source),
        around: input(...around),
        distance: radius,
        aggregates: numericAggregates,
      });
      const expected = bruteSummarize(source, around, radius);
      expect(data.features.map(({ properties }) => properties)).toEqual(expected);
    }

    // Out-of-range source coordinates fall back cleanly to exact scan.
    const outOfRangeSource = [point(181, 10, { weight: 3 }), point(179.9, 10, { weight: 7 }), ...filler];
    const outOfRangeAround = [point(-179.1, 10), point(180, 10)];
    const { data } = await analyze({
      type: 'summarize-nearby',
      source: input(...outOfRangeSource),
      around: input(...outOfRangeAround),
      distance: 150_000,
      aggregates: numericAggregates,
    });
    expect(data.features.map(({ properties }) => properties)).toEqual(
      bruteSummarize(outOfRangeSource, outOfRangeAround, 150_000),
    );
  });

  it('matches brute-force aggregates across spatial distributions', async () => {
    const rand = seeded(42);
    const distributions: Array<{ source: Feature<Point>[]; around: Feature<Point>[]; radius: number }> = [
      {
        source: Array.from({ length: 160 }, (_, i) => point(120.5 + rand(), 30.7 + rand(), { weight: (i % 17) + 1 })),
        around: Array.from({ length: 60 }, () => point(120.5 + rand(), 30.7 + rand())),
        radius: 15_000,
      },
      {
        source: Array.from({ length: 160 }, (_, i) => point(rand() * 360 - 180, rand() * 180 - 90, { weight: (i % 19) + 1 })),
        around: Array.from({ length: 60 }, () => point(rand() * 360 - 180, rand() * 180 - 90)),
        radius: 1_500_000,
      },
      {
        source: Array.from({ length: 160 }, (_, i) => point(rand() * 360 - 180, 30, { weight: (i % 23) + 1 })),
        around: Array.from({ length: 60 }, () => point(rand() * 360 - 180, 30)),
        radius: 400_000,
      },
      {
        source: Array.from({ length: 160 }, (_, i) => point((i % 5) * 40 - 80 + rand() * 0.2, (i % 3) * 30 - 30 + rand() * 0.2, { weight: (i % 13) + 1 })),
        around: Array.from({ length: 60 }, (_, i) => point((i % 5) * 40 - 80 + rand() * 0.2, (i % 3) * 30 - 30 + rand() * 0.2)),
        radius: 10_000,
      },
    ];

    for (const { source, around, radius } of distributions) {
      const { data } = await analyze({
        type: 'summarize-nearby',
        source: input(...source),
        around: input(...around),
        distance: radius,
        aggregates: numericAggregates,
      });
      const expected = bruteSummarize(source, around, radius);
      expect(data.features.map(({ properties }) => properties)).toEqual(expected);
    }
  });

  it('covers mean, field count, decimals, negatives, nulls, and non-numeric values', async () => {
    const filler = Array.from(
      { length: 48 },
      (_, i) => point(-150 + (i % 12) * 20, -60 + Math.floor(i / 12) * 20, { weight: i * 0.5 }),
    );
    const source = [
      ...filler,
      // Mixed valid decimals/negatives plus null, missing, string, and NaN around (120, 30).
      point(120.001, 30.001, { weight: -12.75 }),
      point(120.002, 30.001, { weight: 3.5 }),
      point(120.001, 30.002, { weight: 21.25 }),
      point(120.002, 30.002, { weight: null }),
      point(120.0, 30.001),
      point(120.001, 30.0, { weight: 'invalid' }),
      point(120.0, 30.0, { weight: Number.NaN }),
      // Matched points with no finite numeric values around (10, 10).
      point(10.001, 10.001, { weight: null }),
      point(10.002, 10.001),
      point(10.001, 10.002, { weight: 'text' }),
    ];
    const around = [point(120, 30), point(10, 10), point(50, 50)];

    const { data } = await analyze({
      type: 'summarize-nearby',
      source: input(...source),
      around: input(...around),
      distance: 1000,
      aggregates: numericAggregates,
    });
    const expected = bruteSummarize(source, around, 1000);

    for (let i = 0; i < around.length; i++) {
      const actual = data.features[i].properties;
      expect(actual.count).toBe(expected[i].count);
      expect(actual.fieldCount).toBe(expected[i].fieldCount);
      expect(actual.minWeight).toBe(expected[i].minWeight);
      expect(actual.maxWeight).toBe(expected[i].maxWeight);
      expect(actual.total).toBeCloseTo(expected[i].total, 10);
      const avgWeight = expected[i].avgWeight;
      if (avgWeight === null) {
        expect(actual.avgWeight).toBeNull();
      } else {
        expect(actual.avgWeight).toBeCloseTo(avgWeight, 10);
      }
    }

    // Explicitly verify non-empty neighborhood without any finite numeric weights.
    expect(data.features[1].properties).toEqual({
      count: 3,
      fieldCount: 1,
      total: 0,
      avgWeight: null,
      minWeight: null,
      maxWeight: null,
    });
  });
});
