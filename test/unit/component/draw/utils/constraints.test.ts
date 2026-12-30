import { describe, expect, it } from 'vitest';
import { collection, createFeature, hasSelfIntersection, validateFeatureConstraints } from '../../../../../src/component/draw/utils';
import type { Feature } from '../../../../../src/source';

function feature<T extends Feature['geometry']>(geometry: T): Feature & { geometry: T } {
  return { type: 'Feature', geometry };
}

const boundary = feature({
  type: 'Polygon',
  coordinates: [[
    [0, 0], [10, 0], [10, 10], [0, 10], [0, 0],
  ], [
    [4, 4], [6, 4], [6, 6], [4, 6], [4, 4],
  ]],
});

describe('draw constraints', () => {
  it('detects self-intersecting lines and polygons without rejecting adjacent segments', () => {
    const crossingLine = feature({ type: 'LineString', coordinates: [[0, 0], [2, 2], [0, 2], [2, 0]] });
    const crossingPolygon = feature({
      type: 'Polygon', coordinates: [[[0, 0], [2, 2], [0, 2], [2, 0], [0, 0]]],
    });
    const rectangle = createFeature('rectangle', [[0, 0], [2, 2]]);
    expect(hasSelfIntersection(crossingLine)).toBe(true);
    expect(hasSelfIntersection(crossingPolygon)).toBe(true);
    expect(hasSelfIntersection(rectangle)).toBe(false);
    expect(validateFeatureConstraints(crossingLine, { allowSelfIntersection: false })).toBe('Shape intersects itself');
  });

  it('checks intersections across parts and rings while allowing shared endpoints', () => {
    const crossingParts = feature({
      type: 'MultiLineString',
      coordinates: [[[0, 0], [2, 2]], [[0, 2], [2, 0]]],
    });
    const sharedEndpoint = feature({
      type: 'MultiLineString',
      coordinates: [[[0, 0], [1, 1]], [[1, 1], [2, 0]]],
    });
    const overlappingParts = feature({
      type: 'MultiLineString',
      coordinates: [[[0, 0], [2, 0]], [[1, 0], [3, 0]]],
    });
    const crossingHole = feature({
      type: 'Polygon',
      coordinates: [
        [[0, 0], [10, 0], [10, 10], [0, 10], [0, 0]],
        [[2, -1], [3, -1], [3, 2], [2, 2], [2, -1]],
      ],
    });
    expect(hasSelfIntersection(crossingParts)).toBe(true);
    expect(hasSelfIntersection(sharedEndpoint)).toBe(false);
    expect(hasSelfIntersection(overlappingParts)).toBe(true);
    expect(hasSelfIntersection(crossingHole)).toBe(true);
    expect(hasSelfIntersection(boundary)).toBe(false);
  });

  it('rejects contained and overlapping MultiPolygon parts but allows point contact', () => {
    const containedParts = feature({
      type: 'MultiPolygon',
      coordinates: [
        [[[0, 0], [10, 0], [10, 10], [0, 10], [0, 0]]],
        [[[2, 2], [3, 2], [3, 3], [2, 3], [2, 2]]],
      ],
    });
    const touchingParts = feature({
      type: 'MultiPolygon',
      coordinates: [
        [[[0, 0], [2, 0], [2, 2], [0, 2], [0, 0]]],
        [[[2, 2], [4, 2], [4, 4], [2, 4], [2, 2]]],
      ],
    });
    expect(hasSelfIntersection(containedParts)).toBe(true);
    expect(validateFeatureConstraints(containedParts, { allowSelfIntersection: false })).toBe('Shape intersects itself');
    expect(hasSelfIntersection(touchingParts)).toBe(false);
  });

  it('validates length, area and circle radius limits', () => {
    const line = createFeature('line', [[0, 0], [1, 0]]);
    const polygon = createFeature('rectangle', [[0, 0], [1, 1]]);
    const circle = createFeature('circle', [[0, 0], [0, 1]]);
    expect(validateFeatureConstraints(line, { minLength: 1, maxLength: 1_000_000 })).toBeUndefined();
    expect(validateFeatureConstraints(line, { minLength: 1_000_000 })).toContain('Minimum length:');
    expect(validateFeatureConstraints(line, { maxLength: 1 })).toContain('Maximum length:');
    expect(validateFeatureConstraints(polygon, { minArea: 1 })).toBeUndefined();
    expect(validateFeatureConstraints(polygon, { minArea: 1e12 })).toContain('Minimum area:');
    expect(validateFeatureConstraints(polygon, { maxArea: 1 })).toContain('Maximum area:');
    expect(validateFeatureConstraints(circle, { minRadius: 1, maxRadius: 1_000_000 })).toBeUndefined();
    expect(validateFeatureConstraints(circle, { minRadius: 1_000_000 })).toContain('Minimum radius:');
    expect(validateFeatureConstraints(circle, { maxRadius: 1 })).toContain('Maximum radius:');
  });

  it('requires all coordinates and segments to stay inside the container and outside holes', () => {
    const inside = feature({ type: 'Point', coordinates: [2, 2] });
    const inHole = feature({ type: 'Point', coordinates: [5, 5] });
    const outside = feature({ type: 'Point', coordinates: [12, 2] });
    const crossingHole = feature({ type: 'LineString', coordinates: [[2, 5], [8, 5]] });
    expect(validateFeatureConstraints(inside, { containWithin: boundary.geometry })).toBeUndefined();
    expect(validateFeatureConstraints(inHole, { containWithin: boundary.geometry })).toBe('Outside drawing area');
    expect(validateFeatureConstraints(outside, { containWithin: boundary.geometry })).toBe('Outside drawing area');
    expect(validateFeatureConstraints(crossingHole, { containWithin: boundary.geometry })).toBe('Outside drawing area');
  });

  it('allows boundary contact but rejects segments passing through holes at vertices', () => {
    const outerBoundary = feature({ type: 'LineString', coordinates: [[0, 2], [0, 8]] });
    const holeBoundary = feature({ type: 'LineString', coordinates: [[4, 4], [6, 4]] });
    const outerBoundaryPoint = feature({ type: 'Point', coordinates: [0, 5] });
    const holeBoundaryPoint = feature({ type: 'Point', coordinates: [4, 5] });
    const tangentToHole = feature({ type: 'LineString', coordinates: [[2, 2], [4, 4], [2, 6]] });
    const throughHoleVertices = feature({ type: 'LineString', coordinates: [[2, 2], [8, 8]] });
    for (const valid of [outerBoundary, holeBoundary, outerBoundaryPoint, holeBoundaryPoint, tangentToHole]) {
      expect(validateFeatureConstraints(valid, { containWithin: boundary.geometry })).toBeUndefined();
    }
    expect(validateFeatureConstraints(throughHoleVertices, { containWithin: boundary.geometry })).toBe('Outside drawing area');
  });

  it('prevents polygon interiors from covering container holes', () => {
    const coveringHole = feature({
      type: 'Polygon',
      coordinates: [[[2, 2], [8, 2], [8, 8], [2, 8], [2, 2]]],
    });
    const excludingHole = feature({
      type: 'Polygon',
      coordinates: [
        [[2, 2], [8, 2], [8, 8], [2, 8], [2, 2]],
        [[4, 4], [6, 4], [6, 6], [4, 6], [4, 4]],
      ],
    });
    expect(validateFeatureConstraints(coveringHole, { containWithin: boundary.geometry })).toBe('Outside drawing area');
    expect(validateFeatureConstraints(excludingHole, { containWithin: boundary.geometry })).toBeUndefined();
  });

  it('rejects intersections with configured features', () => {
    const crossing = feature({ type: 'LineString', coordinates: [[-1, 2], [2, 2]] });
    const disjoint = feature({ type: 'LineString', coordinates: [[-2, -2], [-1, -1]] });
    expect(validateFeatureConstraints(crossing, { preventIntersectionWith: collection([boundary]) })).toBe('Intersects a restricted feature');
    expect(validateFeatureConstraints(disjoint, {
      preventIntersectionWith: { type: 'FeatureCollection', features: [boundary] },
    })).toBeUndefined();
  });

  it('detects symmetric containment, point contact and boundary contact', () => {
    const large = feature({
      type: 'Polygon',
      coordinates: [[[0, 0], [10, 0], [10, 10], [0, 10], [0, 0]]],
    });
    const small = feature({
      type: 'Polygon',
      coordinates: [[[2, 2], [3, 2], [3, 3], [2, 3], [2, 2]]],
    });
    const line = feature({ type: 'LineString', coordinates: [[0, 0], [2, 0]] });
    const pointOnLine = feature({ type: 'Point', coordinates: [1, 0] });
    const samePoint = feature({ type: 'Point', coordinates: [0, 0] });
    const points = feature({ type: 'MultiPoint', coordinates: [[5, 5], [1, 0]] });
    const touchingPolygon = feature({
      type: 'Polygon',
      coordinates: [[[10, 2], [12, 2], [12, 4], [10, 4], [10, 2]]],
    });
    const lineInHole = feature({ type: 'LineString', coordinates: [[4.5, 4.5], [5.5, 5.5]] });
    expect(validateFeatureConstraints(large, { preventIntersectionWith: collection([small]) })).toBe('Intersects a restricted feature');
    expect(validateFeatureConstraints(small, { preventIntersectionWith: collection([large]) })).toBe('Intersects a restricted feature');
    expect(validateFeatureConstraints(pointOnLine, { preventIntersectionWith: collection([line]) })).toBe('Intersects a restricted feature');
    expect(validateFeatureConstraints(line, { preventIntersectionWith: collection([pointOnLine]) })).toBe('Intersects a restricted feature');
    expect(validateFeatureConstraints(samePoint, { preventIntersectionWith: collection([line]) })).toBe('Intersects a restricted feature');
    expect(validateFeatureConstraints(points, { preventIntersectionWith: collection([line]) })).toBe('Intersects a restricted feature');
    expect(validateFeatureConstraints(large, { preventIntersectionWith: collection([touchingPolygon]) })).toBe('Intersects a restricted feature');
    expect(validateFeatureConstraints(lineInHole, { preventIntersectionWith: collection([boundary]) })).toBeUndefined();
  });

  it('supports MultiPolygon areas, containers and intersection targets', () => {
    const multiPolygon = feature({
      type: 'MultiPolygon',
      coordinates: [[[[0, 0], [2, 0], [2, 2], [0, 2], [0, 0]]]],
    });
    const inside = feature({ type: 'Point', coordinates: [1, 1] });
    expect(validateFeatureConstraints(multiPolygon, { minArea: 1 })).toBeUndefined();
    expect(validateFeatureConstraints(multiPolygon, { maxArea: 1 })).toContain('Maximum area:');
    expect(validateFeatureConstraints(inside, { containWithin: multiPolygon.geometry })).toBeUndefined();
    expect(validateFeatureConstraints(inside, { preventIntersectionWith: collection([multiPolygon]) })).toBe('Intersects a restricted feature');
  });

  it('closes unclosed polygon rings when checking self-intersections', () => {
    const unclosedBowtie = feature({ type: 'Polygon', coordinates: [[[0, 0], [2, 2], [0, 2], [2, 0]]] });
    expect(hasSelfIntersection(unclosedBowtie)).toBe(true);
    const unclosedSquare = feature({ type: 'Polygon', coordinates: [[[0, 0], [10, 0], [10, 10], [0, 10]]] });
    expect(hasSelfIntersection(unclosedSquare)).toBe(false);
  });

  it('handles containers whose holes are concave', () => {
    const container = feature({
      type: 'Polygon',
      coordinates: [
        [[0, 0], [100, 0], [100, 100], [0, 100], [0, 0]],
        [[10, 10], [40, 10], [40, 12], [14, 12], [14, 20], [10, 20]],
      ],
    });
    const farAway = feature({
      type: 'Polygon',
      coordinates: [[[20, 40], [30, 40], [30, 40], [30, 50], [20, 50], [20, 40]]],
    });
    expect(validateFeatureConstraints(farAway, { containWithin: container.geometry })).toBeUndefined();
    const degenerateContainer = feature({
      type: 'Polygon',
      coordinates: [
        [[0, 0], [100, 0], [100, 100], [0, 100], [0, 0]],
        [[70, 70], [80, 70], [80, 70], [70, 70]],
      ],
    });
    expect(validateFeatureConstraints(farAway, { containWithin: degenerateContainer.geometry })).toBeUndefined();
    const emptyHoleContainer = feature({
      type: 'Polygon',
      coordinates: [[[0, 0], [100, 0], [100, 100], [0, 100], [0, 0]], []],
    });
    expect(validateFeatureConstraints(farAway, { containWithin: emptyHoleContainer.geometry })).toBeUndefined();
    const crossingHole = feature({
      type: 'Polygon',
      coordinates: [[[16, 9], [24, 9], [24, 13], [16, 13], [16, 9]]],
    });
    expect(validateFeatureConstraints(crossingHole, { containWithin: container.geometry })).toBe('Outside drawing area');
    expect(validateFeatureConstraints(feature({ type: 'Point', coordinates: [12, 14] }), { containWithin: container.geometry }))
      .toBe('Outside drawing area');
  });

  it('allows boundary contact on containers with unclosed rings', () => {
    const unclosed = feature({ type: 'Polygon', coordinates: [[[0, 0], [10, 0], [10, 10], [0, 10]]] });
    expect(validateFeatureConstraints(feature({ type: 'Point', coordinates: [0, 5] }), { containWithin: unclosed.geometry }))
      .toBeUndefined();
    expect(validateFeatureConstraints(feature({ type: 'Point', coordinates: [12, 5] }), { containWithin: unclosed.geometry }))
      .toBe('Outside drawing area');
  });

  it('tolerates zero-length segments and detects foldback overlap', () => {
    const zeroLength = feature({ type: 'LineString', coordinates: [[0, 0], [0, 0], [1, 0]] });
    expect(hasSelfIntersection(zeroLength)).toBe(false);
    const foldback = feature({ type: 'LineString', coordinates: [[0, 0], [2, 0], [1, 0]] });
    expect(hasSelfIntersection(foldback)).toBe(true);
  });

  it('returns undefined without options', () => {
    const line = feature({ type: 'LineString', coordinates: [[0, 0], [1, 0]] });
    expect(validateFeatureConstraints(line)).toBeUndefined();
  });

  it('treats circle features without a numeric radius as radius zero and skips empty rings', () => {
    const circle = feature({ type: 'Polygon', coordinates: [[[0, 0], [1, 0], [1, 1], [0, 0]]] });
    circle.properties = { drawType: 'circle' };
    expect(validateFeatureConstraints(circle, { minRadius: 1 })).toBe('Minimum radius: 1 m');

    const empty = feature({ type: 'Polygon', coordinates: [[]] });
    expect(validateFeatureConstraints(empty, { preventIntersectionWith: collection([boundary]) })).toBeUndefined();
  });
  it('uses distances, not raw cross products, for shapes about a meter across', () => {
    // 1e-5 degrees is about 1.1 m, so the cross product of two edges is
    // near 1e-10 and used to fall under EPSILON.
    const parallelogram = feature({
      type: 'Polygon',
      coordinates: [[
        [116.391, 39.907], [116.39101, 39.907], [116.39103, 39.90701], [116.39102, 39.90701], [116.391, 39.907],
      ]],
    });
    expect(hasSelfIntersection(parallelogram)).toBe(false);
    expect(validateFeatureConstraints(parallelogram, { allowSelfIntersection: false })).toBeUndefined();

    const at = (x: number, y: number): [number, number] => [116.391 + x * 1e-5, 39.907 + y * 1e-5];
    const chevron = feature({
      type: 'Polygon',
      coordinates: [[at(0, 0), at(4, 0), at(4, 4), at(2, 1), at(0, 4), at(0, 0)]],
    });
    const acrossNotch = feature({ type: 'LineString', coordinates: [at(0.25, 0.25), at(2.25, 1.25)] });
    const belowNotch = feature({ type: 'LineString', coordinates: [at(0.25, 0.25), at(3.75, 0.75)] });
    expect(validateFeatureConstraints(acrossNotch, { containWithin: chevron.geometry })).toBe('Outside drawing area');
    expect(validateFeatureConstraints(belowNotch, { containWithin: chevron.geometry })).toBeUndefined();
  });
});
