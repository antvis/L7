import { describe, expect, it } from 'vitest';
import {
  createCircle,
  createFeature,
  createRectangle,
  geometryBounds,
  getHandles,
  insertMidpoint,
  lineDistance,
  moveFeature,
  moveHandle,
  removeVertex,
  type DrawHandle,
} from '../../../src/draw/utils';
import type { Feature } from '../../../src/source';

describe('draw geometry', () => {
  it('creates closed rectangles and stepped circles', () => {
    const rectangle = createRectangle([0, 0], [2, 1]);
    expect(rectangle[0]).toHaveLength(5);
    expect(rectangle[0][0]).toEqual(rectangle[0][4]);
    expect(rectangle[0][2]).toEqual([2, 1]);

    const circle = createCircle([120, 30], [120, 31], 6);
    expect(circle[0]).toHaveLength(7);
    expect(circle[0][0]).toEqual(circle[0][6]);
  });

  it('edits polygon vertices and midpoints without losing closure', () => {
    const feature = createFeature('polygon', [[0, 0], [2, 0], [2, 2], [0, 2]]);
    feature.id = 'polygon-1';
    const midpoint = getHandles(feature, true).find((handle) => handle.kind === 'midpoint')!;
    const inserted = insertMidpoint(feature, midpoint);
    expect(inserted.geometry.coordinates[0]).toHaveLength(6);

    const moved = moveHandle(inserted, { ...midpoint, kind: 'vertex', index: 1 }, [1, -1]);
    expect(moved.geometry.coordinates[0][1]).toEqual([1, -1]);
    expect(moved.geometry.coordinates[0][0]).toEqual(moved.geometry.coordinates[0][5]);

    const removed = removeVertex(moved, { ...midpoint, kind: 'vertex', index: 1 })!;
    expect(removed.geometry.coordinates[0]).toHaveLength(5);
    expect(geometryBounds(removed)).toEqual([0, 0, 2, 2]);
  });

  it('moves features and rectangle corners', () => {
    const feature = createFeature('rectangle', [[0, 0], [2, 1]]);
    feature.id = 'rectangle-1';
    const moved = moveFeature(feature, [1, 2]);
    expect(moved.geometry.coordinates[0][0]).toEqual([1, 2]);

    const handle: DrawHandle = { featureId: feature.id!, kind: 'vertex', index: 0, coordinates: [0, 0] };
    const resized = moveHandle(feature, handle, [-1, -2]);
    expect(resized.geometry.coordinates[0][0]).toEqual([-1, -2]);
    expect(resized.geometry.coordinates[0][2]).toEqual([2, 1]);
  });

  it('keeps the opposite corner fixed while repeatedly dragging rectangle corner two', () => {
    const feature = createFeature('rectangle', [[0, 0], [2, 1]]);
    feature.id = 'rectangle-2';
    const handle: DrawHandle = { featureId: feature.id!, kind: 'vertex', index: 2, coordinates: [2, 1] };

    const first = moveHandle(feature, handle, [3, 4]);
    const second = moveHandle(first, handle, [4, 6]);

    expect(second.geometry.coordinates[0][0]).toEqual([0, 0]);
    expect(second.geometry.coordinates[0][2]).toEqual([4, 6]);
    expect(second.geometry.coordinates[0][0]).toEqual(second.geometry.coordinates[0][4]);
  });

  it('moves a circle center and updates its radius', () => {
    const feature: Feature = createFeature('circle', [[120, 30], [120, 31]]);
    feature.id = 'circle-1';
    const handles = getHandles(feature, false);
    const centered = moveHandle(feature, handles[0], [121, 30]);
    expect(centered.properties?.center).toEqual([121, 30]);

    const resized = moveHandle(feature, handles[1], [120, 32]);
    expect(resized.properties?.radius).toBeGreaterThan(feature.properties!.radius as number);
  });

  it('rebuilds translated circles at high latitudes with the original radius and steps', () => {
    const center: [number, number] = [179, 70];
    const edge: [number, number] = [179, 71];
    const feature = createFeature('circle', [center, edge]);
    feature.id = 'circle-high-latitude';
    feature.geometry = { type: 'Polygon', coordinates: createCircle(center, edge, 12) };
    const radius = feature.properties!.radius as number;

    const moved = moveFeature(feature, [2, 10]);
    const movedCenter = moved.properties!.center as [number, number];
    const ring = moved.geometry.type === 'Polygon' ? moved.geometry.coordinates[0] : [];
    expect(movedCenter).toEqual([181, 80]);
    expect(moved.properties!.radius).toBe(radius);
    expect(ring).toHaveLength(13);
    expect(ring[0]).toEqual(ring[12]);
    for (const position of ring.slice(0, -1)) {
      expect(lineDistance([movedCenter, position]).total).toBeCloseTo(radius, 5);
    }

    const centered = moveHandle(feature, getHandles(feature, false)[0], [181, 80]);
    expect(centered.geometry).toEqual(moved.geometry);
    expect(centered.properties).toEqual(moved.properties);
  });

  it('preserves z while using XY for handles and midpoint calculations', () => {
    const point: Feature = {
      type: 'Feature', id: 'point-3d',
      geometry: { type: 'Point', coordinates: [1, 2, 100] },
    };
    expect(moveFeature(point, [3, 4]).geometry.coordinates).toEqual([4, 6, 100]);
    const pointHandle = getHandles(point, false)[0];
    expect(pointHandle.coordinates).toEqual([1, 2]);
    expect(moveHandle(point, pointHandle, [7, 8]).geometry.coordinates).toEqual([7, 8, 100]);

    const line: Feature = {
      type: 'Feature', id: 'line-3d',
      geometry: { type: 'LineString', coordinates: [[0, 0, 10], [4, 0, 20]] },
    };
    expect(moveFeature(line, [1, 2]).geometry.coordinates).toEqual([[1, 2, 10], [5, 2, 20]]);
    const handles = getHandles(line, true);
    expect(handles[0].coordinates).toEqual([0, 0]);
    expect(handles.find((handle) => handle.kind === 'midpoint')?.coordinates).toEqual([2, 0]);
    expect(moveHandle(line, handles[0], [2, 3]).geometry.coordinates).toEqual([[2, 3, 10], [4, 0, 20]]);
  });
});
