import { describe, expect, it } from 'vitest';
import {
  geometryBounds,
  getHandles,
  insertMidpoint,
  moveFeature,
  moveHandle,
  removeVertex,
} from '../../../src/draw/utils';
import type { Feature } from '../../../src/source';

const multiPoint: Feature = {
  type: 'Feature', id: 'multi-point',
  geometry: { type: 'MultiPoint', coordinates: [[0, 0], [10, 10]] },
};

const multiLine: Feature = {
  type: 'Feature', id: 'multi-line',
  geometry: {
    type: 'MultiLineString',
    coordinates: [[[0, 0], [1, 0], [2, 0]], [[10, 10], [11, 11], [12, 12]]],
  },
};

const multiPolygon: Feature = {
  type: 'Feature', id: 'multi-polygon',
  geometry: {
    type: 'MultiPolygon',
    coordinates: [
      [[[0, 0], [2, 0], [2, 2], [0, 2], [0, 0]]],
      [[[10, 10], [12, 10], [12, 12], [10, 12], [10, 10]]],
    ],
  },
};

describe('Multi geometry editing', () => {
  it('edits an individual MultiPoint without moving the others', () => {
    const handles = getHandles(multiPoint, false);
    expect(handles.map((handle) => handle.coordPath)).toEqual([[0], [1]]);

    const moved = moveHandle(multiPoint, handles[1], [20, 20]);
    expect(moved.geometry.coordinates).toEqual([[0, 0], [20, 20]]);
    const oneLeft = removeVertex(moved, handles[0])!;
    expect(oneLeft.geometry.coordinates).toEqual([[20, 20]]);
    expect(removeVertex(oneLeft, handles[0])).toBeUndefined();
  });

  it('moves, inserts and deletes vertices in the selected line part', () => {
    const handles = getHandles(multiLine, true);
    const vertex = handles.find((handle) => handle.kind === 'vertex' && handle.coordPath?.join(',') === '1,1')!;
    const moved = moveHandle(multiLine, vertex, [15, 15]);
    expect(moved.geometry.coordinates[0]).toEqual([[0, 0], [1, 0], [2, 0]]);
    expect(moved.geometry.coordinates[1][1]).toEqual([15, 15]);

    const midpoint = handles.find((handle) => handle.kind === 'midpoint' && handle.coordPath?.join(',') === '1,0')!;
    const inserted = insertMidpoint(multiLine, midpoint);
    expect(inserted.geometry.coordinates[1]).toHaveLength(4);
    expect(inserted.geometry.coordinates[1][1]).toEqual([10.5, 10.5]);
    expect(removeVertex(inserted, { ...midpoint, kind: 'vertex', index: 1, coordPath: [1, 1] })?.geometry.coordinates[1])
      .toHaveLength(3);
  });

  it('edits only the selected polygon part and moves every part together', () => {
    const handles = getHandles(multiPolygon, true);
    const vertex = handles.find((handle) => handle.kind === 'vertex' && handle.coordPath?.join(',') === '1,0,1')!;
    const moved = moveHandle(multiPolygon, vertex, [14, 10]);
    expect(moved.geometry.coordinates[0][0][1]).toEqual([2, 0]);
    expect(moved.geometry.coordinates[1][0][1]).toEqual([14, 10]);

    const midpoint = handles.find((handle) => handle.kind === 'midpoint' && handle.coordPath?.join(',') === '1,0,0')!;
    const inserted = insertMidpoint(multiPolygon, midpoint);
    expect(inserted.geometry.coordinates[1][0]).toHaveLength(6);
    expect(inserted.geometry.coordinates[1][0][1]).toEqual([11, 10]);
    expect(removeVertex(inserted, { ...midpoint, kind: 'vertex', index: 1, coordPath: [1, 0, 1] })?.geometry.coordinates[1][0])
      .toHaveLength(5);

    const translated = moveFeature(multiPolygon, [1, 2]);
    expect(translated.geometry.coordinates[0][0][0]).toEqual([1, 2]);
    expect(translated.geometry.coordinates[1][0][0]).toEqual([11, 12]);
    expect(geometryBounds(translated)).toEqual([1, 2, 13, 14]);
  });

  it('does not delete a line part or polygon ring below its minimum size', () => {
    const lineHandles = getHandles(multiLine, false).filter((handle) => handle.coordPath?.[0] === 0);
    expect(removeVertex(multiLine, lineHandles[0]) && removeVertex(multiLine, lineHandles[0])).toBeTruthy();
    const shortLine: Feature = {
      type: 'Feature', id: 'short-line',
      geometry: { type: 'MultiLineString', coordinates: [[[0, 0], [1, 1]], [[2, 2], [3, 3]]] },
    };
    expect(removeVertex(shortLine, getHandles(shortLine, false)[0])).toBeUndefined();

    const shortPolygon: Feature = {
      type: 'Feature', id: 'short-polygon',
      geometry: { type: 'MultiPolygon', coordinates: [[[[0, 0], [1, 0], [0, 1], [0, 0]]]] },
    };
    expect(removeVertex(shortPolygon, getHandles(shortPolygon, false)[0])).toBeUndefined();
  });
});
