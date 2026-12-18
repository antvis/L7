import type { Feature, Point } from 'geojson';
import { describe, expect, it } from 'vitest';
import { analyze } from '../../../../src/analysis';
import { metersBetween } from '../../../../src/analysis/utils';
import { input, point } from '../fixtures';

function seeded(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function bruteNearest(source: Feature<Point>[], target: Feature<Point>[]) {
  return source.map((item) => {
    let distance = Infinity;
    let nearestIndex: number | null = null;
    for (let i = 0; i < target.length; i++) {
      const next = metersBetween(item.geometry.coordinates, target[i].geometry.coordinates);
      if (next < distance) {
        distance = next;
        nearestIndex = i;
      }
    }
    return { nearestIndex, distance: nearestIndex === null ? null : distance };
  });
}

describe('nearest', () => {
  it('reports the meter distance to the nearest target and keeps the first equal match', async () => {
    const { data } = await analyze({
      type: 'nearest',
      source: input(point(0.8, 0)),
      target: input(point(0, 0), point(1, 0), point(1, 0), point(2, 0)),
    });

    expect(data.features[0].properties.nearestIndex).toBe(1);
    expect(data.features[0].properties.distance).toBeCloseTo(22239.016, 2);
  });

  it('preserves source points when the target is empty', async () => {
    const { data } = await analyze({ type: 'nearest', source: input(point(0.8, 0)), target: input() });

    expect(data.features[0].properties).toEqual({ nearestIndex: null, distance: null });
  });

  it('matches a single target point without tie-breaking queries', async () => {
    const source = [point(0.8, 0)];
    const target = [point(1, 0)];
    const { data } = await analyze({ type: 'nearest', source: input(...source), target: input(...target) });

    expect(data.features[0].properties).toEqual(bruteNearest(source, target)[0]);
  });

  it('returns an empty collection when the source is empty', async () => {
    const { data, summary } = await analyze({
      type: 'nearest',
      source: input(),
      target: input(point(120, 30)),
    });

    expect(data.features).toEqual([]);
    expect(summary.count).toBe(0);
  });

  it('handles antimeridian crossing, wrapped longitudes, poles, and antipodal points', async () => {
    const sources = [
      point(179.9, 10),
      point(-179.95, -20),
      point(180.05, 10),
      point(-180.05, -20),
      point(10, 90),
      point(-45, -89.95),
      point(0, 0),
    ];
    const targets = [
      // Filler targets so KDBush performs multiple splits (exceeding default nodeSize 64).
      ...Array.from({ length: 96 }, (_, i) => point(-150 + (i % 24) * 12, -60 + Math.floor(i / 24) * 35)),
      point(179.0, 10),
      point(-179.9, 10),
      point(179.9, -20),
      point(170, 90),
      point(10, 90),
      point(135, -89.95),
      point(-45, -90),
      point(180, 0),
      point(-180, 0),
    ];

    const { data } = await analyze({
      type: 'nearest',
      source: input(...sources),
      target: input(...targets),
    });

    const expected = bruteNearest(sources, targets);
    expect(data.features.map((f) => ({
      nearestIndex: f.properties.nearestIndex,
      distance: f.properties.distance,
    }))).toEqual(expected);
  });

  it('handles antipodal-only targets with tie-breaking', async () => {
    const sources = [point(0, 0), point(540, 0)];
    const targets = [point(180, 0), point(-180, 0)];

    const { data } = await analyze({
      type: 'nearest',
      source: input(...sources),
      target: input(...targets),
    });

    const expected = bruteNearest(sources, targets);
    expect(data.features.map((f) => ({
      nearestIndex: f.properties.nearestIndex,
      distance: f.properties.distance,
    }))).toEqual(expected);
  });

  it('matches brute force on antipodal NaN, near-antipodal ties, and extreme longitudes', async () => {
    const cases: Array<{ source: Feature<Point>[]; target: Feature<Point>[] }> = [
      // P1: antipodal pair where @turf/distance returns NaN (1 - a < 0 by 1 ULP).
      {
        source: [point(0, 8)],
        target: [point(180, -8)],
      },
      // P2: near-antipodal tie where Turf distances are identical but geokdbush differs by > 1 mm.
      {
        source: [point(0, 8)],
        target: [point(179.999996, -8.000003), point(179.999999, -7.999995)],
      },
      // P3: extreme longitude where lon + 180 loses precision in float64.
      {
        source: [point(1e20, 0)],
        target: [point(0, 0), point(100, 0)],
      },
      // Out-of-range target coordinates fall back cleanly.
      {
        source: [point(0, 0), point(179.9, 10)],
        target: [point(1e20, 0), point(181, 10), point(10, 0)],
      },
    ];

    for (const { source, target } of cases) {
      const { data } = await analyze({
        type: 'nearest',
        source: input(...source),
        target: input(...target),
      });
      const expected = bruteNearest(source, target);
      expect(data.features.map((f) => ({
        nearestIndex: f.properties.nearestIndex,
        distance: f.properties.distance,
      }))).toEqual(expected);
    }
  });

  it('matches brute force on coincident duplicates and sub-micrometer near-ties', async () => {
    const sources = [
      point(120, 30),
      point(0, 0),
      point(10, 20),
    ];
    const targets = [
      ...Array.from({ length: 20 }, () => point(120, 30)),
      point(1, 0),
      point(-1, 0),
      point(10, 20 + 2e-13),
      point(10, 20 + 1e-13),
      point(10, 20 - 1e-13),
      ...Array.from({ length: 20 }, (_, i) => point(50 + i, 10)),
    ];

    const { data } = await analyze({
      type: 'nearest',
      source: input(...sources),
      target: input(...targets),
    });

    const expected = bruteNearest(sources, targets);
    expect(data.features.map((f) => ({
      nearestIndex: f.properties.nearestIndex,
      distance: f.properties.distance,
    }))).toEqual(expected);
    // All 20 coincident targets at (120, 30) start at index 0.
    expect(data.features[0].properties.nearestIndex).toBe(0);
    expect(data.features[0].properties.distance).toBe(0);
  });

  it('matches brute-force results bit-for-bit across spatial distributions', async () => {
    const rand = seeded(42);
    const distributions: Array<{ name: string; source: Feature<Point>[]; target: Feature<Point>[] }> = [
      {
        name: 'city-uniform',
        source: Array.from({ length: 80 }, () => point(120.5 + rand(), 30.7 + rand())),
        target: Array.from({ length: 160 }, () => point(120.5 + rand(), 30.7 + rand())),
      },
      {
        name: 'global-uniform',
        source: Array.from({ length: 80 }, () => point(rand() * 360 - 180, rand() * 180 - 90)),
        target: Array.from({ length: 160 }, () => point(rand() * 360 - 180, rand() * 180 - 90)),
      },
      {
        name: 'same-lat',
        source: Array.from({ length: 80 }, () => point(rand() * 360 - 180, 30)),
        target: Array.from({ length: 160 }, () => point(rand() * 360 - 180, 30)),
      },
      {
        name: 'clustered',
        source: Array.from({ length: 80 }, (_, i) => point((i % 5) * 40 - 80 + rand() * 0.2, (i % 3) * 30 - 30 + rand() * 0.2)),
        target: Array.from({ length: 160 }, (_, i) => point((i % 5) * 40 - 80 + rand() * 0.2, (i % 3) * 30 - 30 + rand() * 0.2)),
      },
    ];

    for (const { source, target } of distributions) {
      const { data } = await analyze({
        type: 'nearest',
        source: input(...source),
        target: input(...target),
      });
      const expected = bruteNearest(source, target);

      for (let i = 0; i < source.length; i++) {
        expect(data.features[i].properties.nearestIndex).toBe(expected[i].nearestIndex);
        expect(data.features[i].properties.distance).toBe(expected[i].distance);
      }
    }
  });
});
