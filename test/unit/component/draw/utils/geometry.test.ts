import { describe, expect, it } from 'vitest';
import {
  closeRing,
  createCircle,
  createFeature,
  createRectangle,
  featureAnchor,
  geometryBounds,
  getHandles,
  insertMidpoint,
  lineDistance,
  moveFeature,
  moveHandle,
  removeVertex,
  type DrawHandle,
} from '../../../../../src/component/draw/utils';
import type { Feature, Geometry } from '../../../../../src/source';

function geometryOf<T extends Geometry['type']>(
  feature: Feature | undefined,
  type: T,
): Extract<Geometry, { type: T }> {
  if (!feature || feature.geometry.type !== type) throw new Error(`Expected ${type} geometry`);
  return feature.geometry as Extract<Geometry, { type: T }>;
}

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
    expect(geometryOf(inserted, 'Polygon').coordinates[0]).toHaveLength(6);

    const moved = moveHandle(inserted, { ...midpoint, kind: 'vertex', index: 1 }, [1, -1]);
    const movedCoordinates = geometryOf(moved, 'Polygon').coordinates;
    expect(movedCoordinates[0][1]).toEqual([1, -1]);
    expect(movedCoordinates[0][0]).toEqual(movedCoordinates[0][5]);

    const removed = removeVertex(moved, { ...midpoint, kind: 'vertex', index: 1 })!;
    expect(geometryOf(removed, 'Polygon').coordinates[0]).toHaveLength(5);
    expect(geometryBounds(removed)).toEqual([0, 0, 2, 2]);
  });

  it('moves features and rectangle corners', () => {
    const feature = createFeature('rectangle', [[0, 0], [2, 1]]);
    feature.id = 'rectangle-1';
    const moved = moveFeature(feature, [1, 2]);
    expect(geometryOf(moved, 'Polygon').coordinates[0][0]).toEqual([1, 2]);

    const handle: DrawHandle = { featureId: feature.id!, kind: 'vertex', index: 0, coordinates: [0, 0] };
    const resized = moveHandle(feature, handle, [-1, -2]);
    expect(geometryOf(resized, 'Polygon').coordinates[0][0]).toEqual([-1, -2]);
    expect(geometryOf(resized, 'Polygon').coordinates[0][2]).toEqual([2, 1]);
  });

  it('keeps the opposite corner fixed while repeatedly dragging rectangle corner two', () => {
    const feature = createFeature('rectangle', [[0, 0], [2, 1]]);
    feature.id = 'rectangle-2';
    const handle: DrawHandle = { featureId: feature.id!, kind: 'vertex', index: 2, coordinates: [2, 1] };

    const first = moveHandle(feature, handle, [3, 4]);
    const second = moveHandle(first, handle, [4, 6]);
    const coordinates = geometryOf(second, 'Polygon').coordinates;

    expect(coordinates[0][0]).toEqual([0, 0]);
    expect(coordinates[0][2]).toEqual([4, 6]);
    expect(coordinates[0][0]).toEqual(coordinates[0][4]);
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
    expect(geometryOf(moved, 'MultiPoint').coordinates).toEqual([[0, 0], [20, 20]]);
    const oneLeft = removeVertex(moved, handles[0])!;
    expect(geometryOf(oneLeft, 'MultiPoint').coordinates).toEqual([[20, 20]]);
    expect(removeVertex(oneLeft, handles[0])).toBeUndefined();
  });

  it('moves, inserts and deletes vertices in the selected line part', () => {
    const handles = getHandles(multiLine, true);
    const vertex = handles.find((handle) => handle.kind === 'vertex' && handle.coordPath?.join(',') === '1,1')!;
    const moved = moveHandle(multiLine, vertex, [15, 15]);
    const movedCoordinates = geometryOf(moved, 'MultiLineString').coordinates;
    expect(movedCoordinates[0]).toEqual([[0, 0], [1, 0], [2, 0]]);
    expect(movedCoordinates[1][1]).toEqual([15, 15]);

    const midpoint = handles.find((handle) => handle.kind === 'midpoint' && handle.coordPath?.join(',') === '1,0')!;
    const inserted = insertMidpoint(multiLine, midpoint);
    expect(geometryOf(inserted, 'MultiLineString').coordinates[1]).toHaveLength(4);
    expect(geometryOf(inserted, 'MultiLineString').coordinates[1][1]).toEqual([10.5, 10.5]);
    expect(geometryOf(
      removeVertex(inserted, { ...midpoint, kind: 'vertex', index: 1, coordPath: [1, 1] }),
      'MultiLineString',
    ).coordinates[1])
      .toHaveLength(3);
  });

  it('edits only the selected polygon part and moves every part together', () => {
    const handles = getHandles(multiPolygon, true);
    const vertex = handles.find((handle) => handle.kind === 'vertex' && handle.coordPath?.join(',') === '1,0,1')!;
    const moved = moveHandle(multiPolygon, vertex, [14, 10]);
    const movedCoordinates = geometryOf(moved, 'MultiPolygon').coordinates;
    expect(movedCoordinates[0][0][1]).toEqual([2, 0]);
    expect(movedCoordinates[1][0][1]).toEqual([14, 10]);

    const midpoint = handles.find((handle) => handle.kind === 'midpoint' && handle.coordPath?.join(',') === '1,0,0')!;
    const inserted = insertMidpoint(multiPolygon, midpoint);
    expect(geometryOf(inserted, 'MultiPolygon').coordinates[1][0]).toHaveLength(6);
    expect(geometryOf(inserted, 'MultiPolygon').coordinates[1][0][1]).toEqual([11, 10]);
    expect(geometryOf(
      removeVertex(inserted, { ...midpoint, kind: 'vertex', index: 1, coordPath: [1, 0, 1] }),
      'MultiPolygon',
    ).coordinates[1][0])
      .toHaveLength(5);

    const translated = moveFeature(multiPolygon, [1, 2]);
    const translatedCoordinates = geometryOf(translated, 'MultiPolygon').coordinates;
    expect(translatedCoordinates[0][0][0]).toEqual([1, 2]);
    expect(translatedCoordinates[1][0][0]).toEqual([11, 12]);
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

describe('draw geometry anchors and deletion guards', () => {
  it('computes anchors for every geometry type', () => {
    const point: Feature = { type: 'Feature', id: 'anchor-point', geometry: { type: 'Point', coordinates: [1, 2] } };
    expect(featureAnchor(point)).toEqual([1, 2]);
    const multiPoint: Feature = {
      type: 'Feature', id: 'anchor-multi-point',
      geometry: { type: 'MultiPoint', coordinates: [[0, 0], [2, 2]] },
    };
    expect(featureAnchor(multiPoint)).toEqual([1, 1]);
    const line: Feature = {
      type: 'Feature', id: 'anchor-line',
      geometry: { type: 'LineString', coordinates: [[0, 0], [2, 0], [4, 4]] },
    };
    expect(featureAnchor(line)).toEqual([4, 4]);
    const multiLine: Feature = {
      type: 'Feature', id: 'anchor-multi-line',
      geometry: { type: 'MultiLineString', coordinates: [[[0, 0], [1, 1]], [[2, 2], [3, 3]]] },
    };
    expect(featureAnchor(multiLine)).toEqual([3, 3]);
    const polygon: Feature = {
      type: 'Feature', id: 'anchor-polygon',
      geometry: { type: 'Polygon', coordinates: [[[0, 0], [2, 0], [2, 2], [0, 2], [0, 0]]] },
    };
    expect(featureAnchor(polygon)).toEqual([1, 1]);
    const multiPolygon: Feature = {
      type: 'Feature', id: 'anchor-multi-polygon',
      geometry: {
        type: 'MultiPolygon',
        coordinates: [
          [[[0, 0], [2, 0], [2, 2], [0, 2], [0, 0]]],
          [[[10, 10], [12, 10], [12, 12], [10, 12], [10, 10]]],
        ],
      },
    };
    expect(featureAnchor(multiPolygon)).toEqual([6, 6]);
  });

  it('refuses to delete vertices from rectangles and circles', () => {
    const rectangle = createFeature('rectangle', [[0, 0], [2, 1]]);
    rectangle.id = 'rectangle-no-delete';
    expect(removeVertex(rectangle, { featureId: rectangle.id!, kind: 'vertex', index: 0, coordPath: [0, 0], coordinates: [0, 0] }))
      .toBeUndefined();

    const circle = createFeature('circle', [[120, 30], [120, 31]]);
    circle.id = 'circle-no-delete';
    expect(removeVertex(circle, { featureId: circle.id!, kind: 'center', index: 0, coordinates: [120, 30] }))
      .toBeUndefined();
  });

  it('exposes rectangle corner handles and edits plain lines', () => {
    const rectangle = createFeature('rectangle', [[0, 0], [2, 1]]);
    rectangle.id = 'rectangle-handles';
    const handles = getHandles(rectangle, true);
    expect(handles.map((handle) => handle.index)).toEqual([0, 2]);
    expect(handles[1].coordinates).toEqual([2, 1]);

    const line: Feature = {
      type: 'Feature', id: 'plain-line',
      geometry: { type: 'LineString', coordinates: [[0, 0], [4, 0], [8, 0]] },
    };
    const midpointHandle = getHandles(line, true).find((handle) => handle.kind === 'midpoint')!;
    expect(midpointHandle.coordinates).toEqual([2, 0]);
    expect(geometryOf(insertMidpoint(line, midpointHandle), 'LineString').coordinates).toHaveLength(4);
    expect(geometryOf(removeVertex(line, { ...midpointHandle, kind: 'vertex', index: 1 }), 'LineString').coordinates)
      .toHaveLength(2);

    const shortLine: Feature = {
      type: 'Feature', id: 'short-plain-line',
      geometry: { type: 'LineString', coordinates: [[0, 0], [4, 0]] },
    };
    expect(removeVertex(shortLine, getHandles(shortLine, false)[0])).toBeUndefined();

    expect(geometryOf(moveFeature(line, [1, 2]), 'LineString').coordinates[0]).toEqual([1, 2]);
  });

  it('moves every MultiLineString part as one translation', () => {
    const multiLine: Feature = {
      type: 'Feature', id: 'moving-multi-line',
      geometry: { type: 'MultiLineString', coordinates: [[[0, 0], [1, 0]], [[2, 2], [3, 3]]] },
    };
    expect(moveFeature(multiLine, [1, 1]).geometry.coordinates).toEqual([[[1, 1], [2, 1]], [[3, 3], [4, 4]]]);
  });

  it('keeps closed rings, empty rings and missing handles consistent', () => {
    expect(closeRing([])).toEqual([]);
    expect(closeRing([[0, 0], [2, 0], [0, 0]])).toEqual([[0, 0], [2, 0], [0, 0]]);
    expect(createFeature('point', [[3, 4]]).geometry).toEqual({ type: 'Point', coordinates: [3, 4] });

    const plainPoint: Feature = {
      type: 'Feature', id: 'plain-point',
      geometry: { type: 'Point', coordinates: [1, 2] },
    };
    expect(moveFeature(plainPoint, [1, 1]).geometry.coordinates).toEqual([2, 3]);
    expect(moveHandle(plainPoint, { featureId: plainPoint.id!, kind: 'vertex', index: 0, coordinates: [0, 0] }, [5, 6]).geometry.coordinates)
      .toEqual([5, 6]);

    const circleNoCenter: Feature = {
      type: 'Feature', id: 'circle-no-center',
      geometry: { type: 'Polygon', coordinates: createCircle([0, 0], [0, 1], 8) },
      properties: { drawType: 'circle' },
    };
    expect(getHandles(circleNoCenter, false)[0].coordinates)
      .toEqual(geometryOf(circleNoCenter, 'Polygon').coordinates[0][0]);

    const polygon = createFeature('polygon', [[0, 0], [2, 0], [2, 2], [0, 2]]);
    polygon.id = 'polygon-fallback';
    const noPath: DrawHandle = { featureId: polygon.id!, kind: 'vertex', index: 1, coordinates: [2, 0] };
    expect(geometryOf(moveHandle(polygon, noPath, [3, 1]), 'Polygon').coordinates[0][1]).toEqual([3, 1]);
    expect(geometryOf(insertMidpoint(polygon, { ...noPath, kind: 'midpoint' }), 'Polygon').coordinates[0])
      .toHaveLength(6);
    expect(geometryOf(removeVertex(polygon, noPath), 'Polygon').coordinates[0]).toHaveLength(4);
    expect(removeVertex(createFeature('polygon', [[0, 0], [2, 0], [1, 2]]), noPath)).toBeUndefined();
  });

  it('rebuilds circles from unclosed rings with the same step count', () => {
    const unclosedCircle: Feature = {
      type: 'Feature', id: 'unclosed-circle',
      geometry: { type: 'Polygon', coordinates: [createCircle([0, 0], [0, 1], 8)[0].slice(0, -1)] },
      properties: { drawType: 'circle', center: [0, 0], radius: lineDistance([[0, 0], [0, 1]]).total },
    };
    const rebuilt = moveFeature(unclosedCircle, [1, 0]);
    expect(rebuilt.properties?.center).toEqual([1, 0]);
    expect(geometryOf(rebuilt, 'Polygon').coordinates[0]).toHaveLength(9);
  });
});
