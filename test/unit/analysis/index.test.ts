import { expect, expectTypeOf, it } from 'vitest';
import type { DataInput } from '../../../src';
import * as analysis from '../../../src/analysis';
import { input, point, rectangle } from './fixtures';

it('exports analyze, named operations and coordinate conversion, and returns a valid layer input', () => {
  expect(Object.keys(analysis).sort()).toEqual([
    'analyze', 'area', 'bin', 'buffer', 'clip', 'cluster', 'contains', 'contour', 'density',
    'difference', 'dissolve', 'distance', 'filterWithin', 'gcj02ToWgs84', 'interpolate', 'intersection',
    'intersects', 'length', 'nearest', 'spatialJoin', 'summarizeNearby', 'summarizeWithin',
    'union', 'within',
  ]);
  expectTypeOf<analysis.AnalysisResult['data']>().toMatchTypeOf<DataInput>();
  expectTypeOf(analysis.buffer).returns.toEqualTypeOf<Promise<analysis.AnalysisResult>>();
});

it('converts GCJ-02 coordinates to WGS84', () => {
  const [longitude, latitude] = analysis.gcj02ToWgs84(116.4136, 39.9056);
  expect(longitude).toBeCloseTo(116.40736, 5);
  expect(latitude).toBeCloseTo(39.90420, 5);
});

it('shares input decoding and boundary defaults between the two entry points', async () => {
  const boundary = point(0, 0.5);
  const interior = point(0.5, 0.5);
  const { data: points } = input(boundary, interior);
  const { data: polygons } = input(rectangle(0, 0, 1, 1));
  const options = {
    points: { data: `data:application/geo+json,${encodeURIComponent(JSON.stringify(points))}` },
    polygons: { data: new TextEncoder().encode(JSON.stringify(polygons)) },
  };

  const result = await analysis.filterWithin(options);
  expect(result.data.features).toEqual([boundary, interior]);
  expect(await analysis.analyze({ type: 'filter-within', ...options })).toEqual(result);

  const excludeBoundary = { ...options, includeBoundary: false };
  const interiorOnly = await analysis.filterWithin(excludeBoundary);
  expect(interiorOnly.data.features).toEqual([interior]);
  expect(await analysis.analyze({ type: 'filter-within', ...excludeBoundary })).toEqual(interiorOnly);
});

it('rejects invalid geometry through either entry point', async () => {
  const options = { source: input(point(0, 0)) };
  await expect(analysis.area(options)).rejects.toThrow('Expected Polygon or MultiPolygon');
  await expect(analysis.analyze({ type: 'area', ...options })).rejects.toThrow('Expected Polygon or MultiPolygon');
});
