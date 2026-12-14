import type { Feature, FeatureCollection, LineString, Point, Polygon } from 'geojson';
import { describe, expect, expectTypeOf, it, vi } from 'vitest';
import * as analysis from '../../src/analysis';
import type { DataInput } from '../../src';

const { analyze } = analysis;
const count = { op: 'count', as: 'count' } as const;

function input(...features: Feature[]): { data: FeatureCollection } {
  return { data: { type: 'FeatureCollection', features } };
}

function point(x: number, y: number, properties = {}): Feature<Point> {
  return { type: 'Feature', geometry: { type: 'Point', coordinates: [x, y] }, properties };
}

function line(...coordinates: number[][]): Feature<LineString> {
  return { type: 'Feature', geometry: { type: 'LineString', coordinates }, properties: {} };
}

function rectangle(west: number, south: number, east: number, north: number, properties = {}): Feature<Polygon> {
  return {
    type: 'Feature',
    geometry: {
      type: 'Polygon',
      coordinates: [[[west, south], [east, south], [east, north], [west, north], [west, south]]],
    },
    properties,
  };
}

describe('analysis entry point', () => {
  it('only exposes analyze at runtime and returns a valid layer input', () => {
    expect(Object.keys(analysis)).toEqual(['analyze']);
    expectTypeOf<analysis.AnalysisResult['data']>().toMatchTypeOf<DataInput>();
  });

  it('reads UTF-8 bytes and a GeoJSON URL without depending on a map', async () => {
    const { data } = input(point(0, 0));
    const bytes = new TextEncoder().encode(JSON.stringify(data));
    const fetched = vi.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json(data));

    try {
      const buffered = await analyze({ type: 'buffer', source: { data: bytes }, distance: 500 });
      const remote = await analyze({ type: 'buffer', source: { data: '/stations.geojson' }, distance: 500 });
      expect(buffered).toEqual(remote);
      expect(fetched).toHaveBeenCalledWith('/stations.geojson');
    } finally {
      fetched.mockRestore();
    }
  });
});

describe('measurement and buffer', () => {
  it('returns meter distances and lengths and square-meter area', async () => {
    const distance = await analyze({ type: 'distance', from: [0, 0], to: [1, 0] });
    const length = await analyze({ type: 'length', source: input(line([0, 0], [1, 0], [2, 0])) });
    const area = await analyze({ type: 'area', source: input(rectangle(0, 0, 1, 1)) });

    expect(distance.summary.distance).toBeCloseTo(111195.08, 2);
    expect(length.summary.length).toBeCloseTo(2 * distance.summary.distance);
    expect(area.summary.area / 1e9).toBeCloseTo(12.36, 2);
  });

  it('buffers points, lines, and polygons without mutating the source', async () => {
    const source = input(point(0, 0), line([0, 0], [0, 1]), rectangle(0, 0, 1, 1, { name: 'zone' }));
    const copy = structuredClone(source);
    const { data } = await analyze({ type: 'buffer', source, distance: 500 });

    expect(data.features.map(({ geometry }) => geometry.type)).toEqual(['Polygon', 'Polygon', 'Polygon']);
    expect(data.features[2].properties).toEqual({ name: 'zone' });
    expect(source).toEqual(copy);
  });
});

describe('point queries and summaries', () => {
  const withHole = rectangle(0, 0, 4, 4);
  withHole.geometry.coordinates.push([[1, 1], [1, 3], [3, 3], [3, 1], [1, 1]]);

  it('deduplicates points across polygons and can exclude boundary points', async () => {
    const points = input(point(0.5, 0.5, { id: 'inside' }), point(0, 2, { id: 'edge' }), point(2, 2, { id: 'hole' }));
    const polygons = input(withHole, rectangle(0.25, 0.25, 0.75, 0.75));
    const inclusive = await analyze({ type: 'filter-within', points, polygons });
    const strict = await analyze({ type: 'filter-within', points, polygons, includeBoundary: false });

    expect(inclusive.data.features.map(({ properties }) => properties.id)).toEqual(['inside', 'edge']);
    expect(strict.data.features.map(({ properties }) => properties.id)).toEqual(['inside']);
  });

  it('keeps empty polygons and skips nulls when summing or averaging', async () => {
    const points = input(point(0.5, 0.5, { visits: 10 }), point(0.6, 0.6, { visits: null }));
    const polygons = input(withHole, rectangle(0.25, 0.25, 0.75, 0.75), rectangle(8, 8, 9, 9));
    const { data } = await analyze({
      type: 'summarize-within',
      points,
      polygons,
      aggregates: [count, { op: 'sum', field: 'visits', as: 'total' }, { op: 'mean', field: 'visits', as: 'avg' }],
    });

    expect(data.features.map(({ properties }) => properties)).toEqual([
      { count: 2, total: 10, avg: 10 },
      { count: 2, total: 10, avg: 10 },
      { count: 0, total: 0, avg: null },
    ]);
  });

  it('uses geodesic neighborhoods across the antimeridian', async () => {
    const { data } = await analyze({
      type: 'summarize-nearby',
      source: input(point(179.999, 0), point(179.9, 0)),
      around: input(point(-179.999, 0), point(0, 0)),
      distance: 500,
      aggregates: [count],
    });

    expect(data.features.map(({ properties }) => properties.count)).toEqual([1, 0]);
  });
});

describe('spatial relationships', () => {
  const target = input(rectangle(0, 0, 1, 1, { name: 'first' }), rectangle(0, 0, 2, 2, { name: 'second' }));
  const source = input(point(0.5, 0.5), point(0, 0.5), point(3, 3));

  it('returns a predicate flag per feature, distinguishing touching from within', async () => {
    const intersects = await analyze({ type: 'intersects', source, target });
    const within = await analyze({ type: 'within', source, target });
    const contains = await analyze({ type: 'contains', source: target, target: source });

    expect(intersects.data.features.map(({ properties }) => properties.intersects)).toEqual([true, true, false]);
    expect(within.data.features.map(({ properties }) => properties.within)).toEqual([true, false, false]);
    expect(contains.data.features.map(({ properties }) => properties.contains)).toEqual([true, true]);
  });

  it('left joins the first match and keeps unmatched rows', async () => {
    const { data } = await analyze({ type: 'spatial-join', source, target, predicate: 'within' });

    expect(data.features.map(({ properties }) => properties)).toEqual([
      { joinIndex: 0, joined: { name: 'first' } },
      { joinIndex: null, joined: null },
      { joinIndex: null, joined: null },
    ]);
  });

  it('returns the nearest point index and preserves unmatched sources', async () => {
    const source = input(point(0.8, 0));
    const nearest = await analyze({ type: 'nearest', source, target: input(point(0, 0), point(1, 0)) });
    const empty = await analyze({ type: 'nearest', source, target: input() });

    expect(nearest.data.features[0].properties.nearestIndex).toBe(1);
    expect(nearest.data.features[0].properties.distance).toBeCloseTo(22239.016, 2);
    expect(empty.data.features[0].properties).toEqual({ nearestIndex: null, distance: null });
  });
});

describe('overlay', () => {
  const source = input(rectangle(0, 0, 4, 4, { city: 'A' }));
  const mask = input(rectangle(1, 1, 2, 2, { zone: 1 }));

  it('distinguishes clip, pairwise overlap, and subtraction', async () => {
    const clipped = await analyze({ type: 'clip', source, mask });
    const overlap = await analyze({ type: 'intersection', source, target: mask });
    const difference = await analyze({ type: 'difference', source, target: mask });

    expect(clipped.data.features[0]).toMatchObject({
      geometry: mask.data.features[0].geometry,
      properties: { city: 'A' },
    });
    expect(overlap.data.features[0].properties).toMatchObject({ sourceIndex: 0, targetIndex: 0, joined: { zone: 1 } });
    expect(difference.data.features[0].geometry).toMatchObject({ type: 'Polygon' });
    expect(difference.data.features[0].geometry.coordinates).toHaveLength(2);
  });

  it('clips crossing lines to a polygon mask and keeps only matching points', async () => {
    const clipped = await analyze({ type: 'clip', source: input(line([0, 1.5], [3, 1.5])), mask });
    const points = await analyze({ type: 'clip', source: input(point(1, 1), point(0, 0)), mask });

    expect(clipped.data.features[0].geometry).toMatchObject({
      type: 'MultiLineString', coordinates: [[[1, 1.5], [2, 1.5]]],
    });
    expect(points.summary.count).toBe(1);
  });

  it('unions all polygons or dissolves them by property', async () => {
    const source = input(rectangle(0, 0, 2, 2, { city: 'A' }), rectangle(1, 0, 3, 2, { city: 'A' }), rectangle(8, 0, 9, 1, { city: 'B' }));
    const union = await analyze({ type: 'union', source });
    const dissolve = await analyze({ type: 'dissolve', source, field: 'city' });

    expect(union.summary.count).toBe(1);
    expect(union.data.features[0].geometry.type).toBe('MultiPolygon');
    expect(dissolve.data.features.map(({ properties }) => properties)).toEqual([{ city: 'A' }, { city: 'B' }]);
  });
});

describe('point patterns and interpolation', () => {
  const source = input(point(0, 0, { t: 10 }), point(0.001, 0, { t: 20 }), point(0.002, 0, { t: 30 }), point(1, 1, { t: 40 }));

  it('returns square or hexagonal cells with closed rings and complete counts', async () => {
    for (const shape of ['square', 'hexagon'] as const) {
      const { data } = await analyze({ type: 'bin', source, shape, size: 1000 });

      expect(data.features.map(({ properties }) => properties.count)).toEqual([3, 1]);
      for (const { geometry } of data.features) {
        if (geometry.type !== 'Polygon') throw new Error('Expected polygon');
        const [ring] = geometry.coordinates;
        expect(ring).toHaveLength(shape === 'square' ? 5 : 7);
        expect(ring[0]).toEqual(ring.at(-1));
      }
    }
  });

  it('labels DBSCAN noise and calculates density at target points', async () => {
    const clusters = await analyze({ type: 'cluster', source, distance: 300 });
    const density = await analyze({ type: 'density', source, targets: input(point(0, 0), point(2, 2)), radius: 500 });

    expect(clusters.summary.clusters).toBe(1);
    expect(clusters.data.features.map(({ properties }) => properties.cluster)).toEqual([0, 0, 0, null]);
    expect(density.data.features[0].properties.density).toBeCloseTo(3 / (Math.PI * 0.5 ** 2));
    expect(density.data.features[1].properties.density).toBe(0);
  });

  it('interpolates equal-distance samples and keeps exact samples', async () => {
    const { data } = await analyze({
      type: 'interpolate',
      source: input(point(0, 0, { t: 10 }), point(2, 0, { t: 30 })),
      targets: input(point(0, 0), point(1, 0)),
      field: 't',
    });

    expect(data.features.map(({ properties }) => properties.t)).toEqual([10, 20]);
  });

  it('extracts isolines from a rectangular grid and rejects missing samples', async () => {
    const grid = input(point(0, 0, { t: 0 }), point(2, 0, { t: 2 }), point(0, 1, { t: 0 }), point(2, 1, { t: 2 }));
    const { data } = await analyze({ type: 'contour', source: grid, field: 't', levels: [1, 5] });

    expect(data.features).toHaveLength(1);
    expect(data.features[0].properties).toEqual({ t: 1 });
    expect(data.features[0].geometry).toMatchObject({ type: 'MultiLineString' });
    expect(data.features[0].geometry.coordinates.flat()).toEqual(expect.arrayContaining([[1, 0], [1, 1]]));
    await expect(analyze({ type: 'contour', source: input(...grid.data.features.slice(1)), field: 't', levels: [1] }))
      .rejects.toThrow('complete regular grid');
  });
});
