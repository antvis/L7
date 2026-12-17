import { expect, it } from 'vitest';
import { analyze, type Aggregate } from '../../../../src/analysis';
import { input, point, rectangle } from '../fixtures';

it('summarizes overlapping regions independently and distinguishes empty from zero', async () => {
  const points = input(
    point(0.4, 0.5, { visits: 0 }),
    point(0.5, 0.5, { visits: 6 }),
    point(0.6, 0.6, { visits: null }),
  );
  const polygons = input(rectangle(0, 0, 4, 4), rectangle(0.25, 0.25, 0.75, 0.75), rectangle(8, 8, 9, 9));
  const aggregates: Aggregate[] = [
    { op: 'count', field: '*', as: 'count' },
    { op: 'count', field: 'visits', as: 'reported' },
    { op: 'sum', field: 'visits', as: 'total' },
    { op: 'mean', field: 'visits', as: 'avg' },
    { op: 'min', field: 'visits', as: 'min' },
    { op: 'max', field: 'visits', as: 'max' },
  ];
  const { data } = await analyze({ type: 'summarize-within', points, polygons, aggregates });

  expect(data.features.map(({ properties }) => properties)).toEqual([
    { count: 3, reported: 2, total: 6, avg: 3, min: 0, max: 6 },
    { count: 3, reported: 2, total: 6, avg: 3, min: 0, max: 6 },
    { count: 0, reported: 0, total: 0, avg: null, min: null, max: null },
  ]);
});
