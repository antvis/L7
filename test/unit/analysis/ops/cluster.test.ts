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

function bruteDbscan(features: Feature<Point>[], distance: number, minPoints: number) {
  const n = features.length;
  const neighborsOf = (index: number): number[] => {
    const coords = features[index].geometry.coordinates;
    const matches: number[] = [];
    for (let i = 0; i < n; i++) {
      if (metersBetween(coords, features[i].geometry.coordinates) <= distance) matches.push(i);
    }
    return matches;
  };

  const visited = new Array<boolean>(n).fill(false);
  const isCore = new Array<boolean>(n).fill(false);
  const clusterIds = new Array<number>(n).fill(-1);
  let clusters = 0;

  for (let i = 0; i < n; i++) {
    if (visited[i]) continue;
    visited[i] = true;
    const neighbors = neighborsOf(i);
    if (neighbors.length < minPoints) continue;

    const clusterId = clusters++;
    isCore[i] = true;
    clusterIds[i] = clusterId;
    const queue: number[] = [];
    for (const neighbor of neighbors) {
      if (clusterIds[neighbor] !== -1) continue;
      clusterIds[neighbor] = clusterId;
      if (!visited[neighbor]) queue.push(neighbor);
    }

    for (let head = 0; head < queue.length; head++) {
      const current = queue[head];
      visited[current] = true;
      const next = neighborsOf(current);
      if (next.length < minPoints) continue;
      isCore[current] = true;
      for (const candidate of next) {
        if (clusterIds[candidate] !== -1) continue;
        clusterIds[candidate] = clusterId;
        if (!visited[candidate]) queue.push(candidate);
      }
    }
  }

  return {
    clusters,
    labels: clusterIds.map((id, index) => ({
      cluster: id >= 0 ? id : null,
      dbscan: id < 0 ? 'noise' : isCore[index] ? 'core' : 'edge',
    })),
  };
}

describe('cluster', () => {
  it('labels noise and nearby points separately', async () => {
    const source = input(point(0, 0), point(0.001, 0), point(0.002, 0), point(1, 1));
    const { data, summary } = await analyze({ type: 'cluster', source, distance: 300 });

    expect(summary.clusters).toBe(1);
    expect(data.features.map(({ properties }) => properties.cluster)).toEqual([0, 0, 0, null]);
    expect(data.features.map(({ properties }) => properties.dbscan)).toEqual(['core', 'core', 'core', 'noise']);
  });

  it('reports no clusters when the source is empty', async () => {
    const { data, summary } = await analyze({ type: 'cluster', source: input(), distance: 300 });

    expect(data.features).toEqual([]);
    expect(summary).toEqual({ count: 0, clusters: 0 });
  });

  it('validates distance and minPoints', async () => {
    const single = input(point(0, 0));
    await expect(analyze({ type: 'cluster', source: single, distance: 300, minPoints: 1.5 }))
      .rejects.toThrow('minPoints must be a positive integer');
    await expect(analyze({ type: 'cluster', source: single, distance: 300, minPoints: 0 }))
      .rejects.toThrow('minPoints must be a positive integer');
    await expect(analyze({ type: 'cluster', source: single, distance: 0 }))
      .rejects.toThrow('distance must be positive');
  });

  it('labels core, edge, and noise points consistently regardless of input order', async () => {
    // Cluster core at [0, 0], [0.0005, 0], [0.001, 0] (~55m apart).
    // Edge point at [0.0025, 0] is ~167m from [0.001, 0] (<= 200m) and ~222m from [0.0005, 0] (> 200m),
    // so it has only 2 neighbors (< minPoints = 3).
    const coreA = point(0, 0, { name: 'coreA' });
    const coreB = point(0.0005, 0, { name: 'coreB' });
    const coreC = point(0.001, 0, { name: 'coreC' });
    const edge = point(0.0025, 0, { name: 'edge' });
    const noise = point(1, 1, { name: 'noise' });

    const edgeFirst = await analyze({
      type: 'cluster',
      source: input(edge, coreA, coreB, coreC, noise),
      distance: 200,
      minPoints: 3,
    });
    expect(edgeFirst.summary.clusters).toBe(1);
    expect(edgeFirst.data.features.map(({ properties }) => [properties.name, properties.cluster, properties.dbscan]))
      .toEqual([
        ['edge', 0, 'edge'],
        ['coreA', 0, 'core'],
        ['coreB', 0, 'core'],
        ['coreC', 0, 'core'],
        ['noise', null, 'noise'],
      ]);

    const edgeLast = await analyze({
      type: 'cluster',
      source: input(coreA, coreB, coreC, edge, noise),
      distance: 200,
      minPoints: 3,
    });
    expect(edgeLast.summary.clusters).toBe(1);
    expect(edgeLast.data.features.map(({ properties }) => [properties.name, properties.cluster, properties.dbscan]))
      .toEqual([
        ['coreA', 0, 'core'],
        ['coreB', 0, 'core'],
        ['coreC', 0, 'core'],
        ['edge', 0, 'edge'],
        ['noise', null, 'noise'],
      ]);
  });

  it('keeps two clusters separate across a shared border point and preserves properties without mutation', async () => {
    const separated = input(
      point(0, 0, { tag: 'c0-a' }),
      point(0, 0, { tag: 'c0-b' }),
      point(0.001, 0, { tag: 'c0-c' }),
      point(0.002, 0, { tag: 'c0-d' }),
      point(0.0035, 0, { tag: 'border' }),
      point(0.005, 0, { tag: 'c1-a' }),
      point(0.006, 0, { tag: 'c1-b' }),
      point(0.007, 0, { tag: 'c1-c' }),
      point(0.007, 0, { tag: 'c1-d' }),
    );

    const { data, summary } = await analyze({
      type: 'cluster',
      source: separated,
      distance: 250,
      minPoints: 4,
    });

    expect(summary.clusters).toBe(2);
    expect(data.features.map(({ properties }) => [properties.tag, properties.cluster, properties.dbscan])).toEqual([
      ['c0-a', 0, 'core'],
      ['c0-b', 0, 'core'],
      ['c0-c', 0, 'core'],
      ['c0-d', 0, 'core'],
      ['border', 0, 'edge'],
      ['c1-a', 1, 'core'],
      ['c1-b', 1, 'core'],
      ['c1-c', 1, 'core'],
      ['c1-d', 1, 'core'],
    ]);
    expect(separated.data.features[0].properties).toEqual({ tag: 'c0-a' });
  });

  it('handles minPoints = 1, minPoints > count, coincident points, and exact distance boundary', async () => {
    const exact = metersBetween([0, 0], [0.01, 0]);
    const boundary = await analyze({
      type: 'cluster',
      source: input(point(0, 0), point(0.01, 0), point(0.025, 0)),
      distance: exact,
      minPoints: 2,
    });
    expect(boundary.summary.clusters).toBe(1);
    expect(boundary.data.features.map(({ properties }) => properties.cluster)).toEqual([0, 0, null]);

    const singletons = await analyze({
      type: 'cluster',
      source: input(point(0, 0), point(0, 0), point(1, 1)),
      distance: 100,
      minPoints: 1,
    });
    expect(singletons.summary.clusters).toBe(2);
    expect(singletons.data.features.map(({ properties }) => [properties.cluster, properties.dbscan])).toEqual([
      [0, 'core'],
      [0, 'core'],
      [1, 'core'],
    ]);

    const allNoise = await analyze({
      type: 'cluster',
      source: input(point(0, 0), point(0, 0)),
      distance: 100,
      minPoints: 3,
    });
    expect(allNoise.summary.clusters).toBe(0);
    expect(allNoise.data.features.map(({ properties }) => [properties.cluster, properties.dbscan])).toEqual([
      [null, 'noise'],
      [null, 'noise'],
    ]);
  });

  it('clusters geodesically across the antimeridian and near the poles', async () => {
    const filler = Array.from({ length: 40 }, (_, i) => point(-150 + (i % 10) * 30, -40 + Math.floor(i / 10) * 20));
    const source = input(
      ...filler,
      point(179.999, 0, { group: 'anti' }),
      point(-179.999, 0, { group: 'anti' }),
      point(179.9985, 0, { group: 'anti' }),
      point(0, 89.999, { group: 'pole' }),
      point(120, 89.999, { group: 'pole' }),
      point(-120, 89.999, { group: 'pole' }),
    );

    const { data, summary } = await analyze({ type: 'cluster', source, distance: 400, minPoints: 3 });

    expect(summary.clusters).toBe(2);
    const anti = data.features.filter(({ properties }) => properties.group === 'anti');
    const pole = data.features.filter(({ properties }) => properties.group === 'pole');
    expect(anti.map(({ properties }) => [properties.cluster, properties.dbscan])).toEqual([
      [0, 'core'],
      [0, 'core'],
      [0, 'core'],
    ]);
    expect(pole.map(({ properties }) => [properties.cluster, properties.dbscan])).toEqual([
      [1, 'core'],
      [1, 'core'],
      [1, 'core'],
    ]);
  });

  it('matches brute-force DBSCAN across randomized clusters, dense groups, and fallbacks', async () => {
    const rand = seeded(3073);
    const centers: [number, number][] = [
      [120.15, 30.28],
      [-73.98, 40.75],
      [179.995, 5.0],
      [15.0, 89.95],
    ];
    const features: Feature<Point>[] = [];
    for (const [cx, cy] of centers) {
      for (let i = 0; i < 45; i++) {
        const lon = cx + (rand() - 0.5) * 0.08;
        const wrappedLon = lon > 180 ? lon - 360 : lon < -180 ? lon + 360 : lon;
        const lat = Math.max(-89.99, Math.min(89.99, cy + (rand() - 0.5) * 0.08));
        features.push(point(wrappedLon, lat));
      }
    }
    // Add a dense cluster of coincident/near-coincident points and isolated noise.
    for (let i = 0; i < 120; i++) features.push(point(10 + (rand() - 0.5) * 0.0005, 10 + (rand() - 0.5) * 0.0005));
    for (let i = 0; i < 30; i++) features.push(point(-170 + rand() * 340, -70 + rand() * 140));

    const distance = 2500;
    const minPoints = 4;
    const expected = bruteDbscan(features, distance, minPoints);
    const actual = await analyze({ type: 'cluster', source: input(...features), distance, minPoints });

    expect(actual.summary.clusters).toBe(expected.clusters);
    expect(actual.data.features.map(({ properties }) => ({
      cluster: properties.cluster,
      dbscan: properties.dbscan,
    }))).toEqual(expected.labels);

    // Non-geographic coordinates and full-earth radius exercise sphere-index fallback paths.
    const nonGeo = [point(200, 10), point(200.001, 10), point(200.002, 10), point(210, 10)];
    const nonGeoResult = await analyze({ type: 'cluster', source: input(...nonGeo), distance: 300, minPoints: 3 });
    expect(nonGeoResult.summary.clusters).toBe(1);
    expect(nonGeoResult.data.features.map(({ properties }) => properties.cluster)).toEqual([0, 0, 0, null]);

    const globalResult = await analyze({
      type: 'cluster',
      source: input(point(0, 0), point(120, 30), point(-80, -20)),
      distance: 25_000_000,
      minPoints: 3,
    });
    expect(globalResult.summary.clusters).toBe(1);
    expect(globalResult.data.features.map(({ properties }) => [properties.cluster, properties.dbscan])).toEqual([
      [0, 'core'],
      [0, 'core'],
      [0, 'core'],
    ]);
  });
});
