import type { Feature, Position } from '../../../source';
import type { DrawConstraintOptions } from '../types';
import { geometryPaths } from './geometry';
import { lineDistance, polygonArea } from './measurement';

const EPSILON = 1e-10;

function samePoint(a: Position, b: Position): boolean {
  return Math.abs(a[0] - b[0]) < EPSILON && Math.abs(a[1] - b[1]) < EPSILON;
}

// Signed distance of c from the line through a and b. Comparing the raw cross
// product with EPSILON made the collinearity test depend on the segment
// lengths: for a shape about a meter across (1e-5 degrees), the cross product
// of any two of its edges is near 1e-10, so corners counted as lying on
// edges that don't reach them.
function orientation(a: Position, b: Position, c: Position): number {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const length = Math.hypot(dx, dy);
  if (length === 0) return 0;
  return (dx * (c[1] - a[1]) - dy * (c[0] - a[0])) / length;
}

function onSegment(a: Position, b: Position, point: Position): boolean {
  return point[0] >= Math.min(a[0], b[0]) - EPSILON && point[0] <= Math.max(a[0], b[0]) + EPSILON
    && point[1] >= Math.min(a[1], b[1]) - EPSILON && point[1] <= Math.max(a[1], b[1]) + EPSILON;
}

function segmentsIntersect(a: Position, b: Position, c: Position, d: Position): boolean {
  const abC = orientation(a, b, c);
  const abD = orientation(a, b, d);
  const cdA = orientation(c, d, a);
  const cdB = orientation(c, d, b);
  if (((abC > EPSILON && abD < -EPSILON) || (abC < -EPSILON && abD > EPSILON))
    && ((cdA > EPSILON && cdB < -EPSILON) || (cdA < -EPSILON && cdB > EPSILON))) return true;
  return (Math.abs(abC) <= EPSILON && onSegment(a, b, c))
    || (Math.abs(abD) <= EPSILON && onSegment(a, b, d))
    || (Math.abs(cdA) <= EPSILON && onSegment(c, d, a))
    || (Math.abs(cdB) <= EPSILON && onSegment(c, d, b));
}

type PointLocation = 'inside' | 'boundary' | 'outside';

interface Segment {
  start: Position;
  end: Position;
  pathIndex: number;
  segmentIndex: number;
}

function pointOnSegment(point: Position, start: Position, end: Position): boolean {
  return Math.abs(orientation(start, end, point)) <= EPSILON && onSegment(start, end, point);
}

function forEachRingSegment(ring: Position[], visit: (start: Position, end: Position) => void): void {
  for (let index = 1; index < ring.length; index++) visit(ring[index - 1], ring[index]);
  if (ring.length > 1 && !samePoint(ring[0], ring[ring.length - 1])) visit(ring[ring.length - 1], ring[0]);
}

function pointOnRing(point: Position, ring: Position[]): boolean {
  let onBoundary = false;
  forEachRingSegment(ring, (start, end) => {
    if (!onBoundary && pointOnSegment(point, start, end)) onBoundary = true;
  });
  return onBoundary;
}

function pointInRing(point: Position, ring: Position[]): boolean {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const a = ring[i];
    const b = ring[j];
    if ((a[1] > point[1]) !== (b[1] > point[1])
      && point[0] < (b[0] - a[0]) * (point[1] - a[1]) / (b[1] - a[1]) + a[0]) inside = !inside;
  }
  return inside;
}

function polygonsOf(feature: Feature): Position[][][] {
  if (feature.geometry.type === 'Polygon') return [feature.geometry.coordinates];
  if (feature.geometry.type === 'MultiPolygon') return feature.geometry.coordinates;
  return [];
}

function pointLocationInPolygon(point: Position, polygon: Position[][]): PointLocation {
  if (!polygon.length || !polygon[0].length) return 'outside';
  if (pointOnRing(point, polygon[0])) return 'boundary';
  if (!pointInRing(point, polygon[0])) return 'outside';
  for (const hole of polygon.slice(1)) {
    if (pointOnRing(point, hole)) return 'boundary';
    if (pointInRing(point, hole)) return 'outside';
  }
  return 'inside';
}

function pointLocationInPolygons(point: Position, polygons: Position[][][]): PointLocation {
  let onBoundary = false;
  for (const polygon of polygons) {
    const location = pointLocationInPolygon(point, polygon);
    if (location === 'inside') return 'inside';
    if (location === 'boundary') onBoundary = true;
  }
  return onBoundary ? 'boundary' : 'outside';
}

function segmentsOf(feature: Feature): Segment[] {
  const segments: Segment[] = [];
  const polygon = feature.geometry.type === 'Polygon' || feature.geometry.type === 'MultiPolygon';
  geometryPaths(feature).forEach((path, pathIndex) => {
    const add = (start: Position, end: Position, segmentIndex: number): void => {
      segments.push({ start, end, pathIndex, segmentIndex });
    };
    for (let index = 1; index < path.length; index++) add(path[index - 1], path[index], index - 1);
    if (polygon && path.length > 1 && !samePoint(path[0], path[path.length - 1])) {
      add(path[path.length - 1], path[0], path.length - 1);
    }
  });
  return segments;
}

function segmentsOverlap(start: Position, end: Position, otherStart: Position, otherEnd: Position): boolean {
  if (Math.abs(orientation(start, end, otherStart)) > EPSILON
    || Math.abs(orientation(start, end, otherEnd)) > EPSILON) return false;
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  const lengthSquared = dx * dx + dy * dy;
  if (lengthSquared <= EPSILON * EPSILON) return false;
  const project = (point: Position): number => ((point[0] - start[0]) * dx + (point[1] - start[1]) * dy) / lengthSquared;
  const first = project(otherStart);
  const second = project(otherEnd);
  const overlap = Math.min(1, Math.max(first, second)) - Math.max(0, Math.min(first, second));
  return overlap * Math.sqrt(lengthSquared) > EPSILON;
}

function sharesEndpoint(start: Position, end: Position, otherStart: Position, otherEnd: Position): boolean {
  return samePoint(start, otherStart) || samePoint(start, otherEnd)
    || samePoint(end, otherStart) || samePoint(end, otherEnd);
}

function intersectsBeyondSharedEndpoint(first: Segment, second: Segment): boolean {
  if (!segmentsIntersect(first.start, first.end, second.start, second.end)) return false;
  if (!sharesEndpoint(first.start, first.end, second.start, second.end)) return true;
  return segmentsOverlap(first.start, first.end, second.start, second.end);
}

export function hasSelfIntersection(feature: Feature): boolean {
  const paths = geometryPaths(feature);
  const segments = segmentsOf(feature);
  const polygon = feature.geometry.type === 'Polygon' || feature.geometry.type === 'MultiPolygon';
  for (let first = 0; first < segments.length; first++) {
    for (let second = first + 1; second < segments.length; second++) {
      const a = segments[first];
      const b = segments[second];
      if (a.pathIndex !== b.pathIndex) {
        if (intersectsBeyondSharedEndpoint(a, b)) return true;
        continue;
      }
      const path = paths[a.pathIndex];
      const segmentCount = path.length - 1 + (polygon && !samePoint(path[0], path[path.length - 1]) ? 1 : 0);
      const adjacent = b.segmentIndex === a.segmentIndex + 1
        || (a.segmentIndex === 0 && b.segmentIndex === segmentCount - 1
          && (polygon || samePoint(path[0], path[path.length - 1])));
      if (adjacent) {
        if (intersectsBeyondSharedEndpoint(a, b)) return true;
      } else if (segmentsIntersect(a.start, a.end, b.start, b.end)) return true;
    }
  }
  if (feature.geometry.type === 'MultiPolygon') {
    const polygons = feature.geometry.coordinates;
    for (let first = 0; first < polygons.length; first++) {
      for (let second = first + 1; second < polygons.length; second++) {
        const contained = polygons[first][0]?.some((point) => pointLocationInPolygon(point, polygons[second]) === 'inside')
          || polygons[second][0]?.some((point) => pointLocationInPolygon(point, polygons[first]) === 'inside');
        if (contained) return true;
      }
    }
  }
  return false;
}

function pointIntersectsFeature(point: Position, feature: Feature): boolean {
  const polygons = polygonsOf(feature);
  if (polygons.length && pointLocationInPolygons(point, polygons) !== 'outside') return true;
  for (const path of geometryPaths(feature)) {
    if (path.some((position) => samePoint(point, position))) return true;
  }
  return segmentsOf(feature).some((segment) => pointOnSegment(point, segment.start, segment.end));
}

function intersectsFeature(feature: Feature, other: Feature): boolean {
  for (const path of geometryPaths(feature)) {
    if (path.some((position) => pointIntersectsFeature(position, other))) return true;
  }
  for (const path of geometryPaths(other)) {
    if (path.some((position) => pointIntersectsFeature(position, feature))) return true;
  }
  const segments = segmentsOf(feature);
  const otherSegments = segmentsOf(other);
  return segments.some((segment) => otherSegments.some((otherSegment) =>
    segmentsIntersect(segment.start, segment.end, otherSegment.start, otherSegment.end)));
}

function intersectionParameters(start: Position, end: Position, otherStart: Position, otherEnd: Position): number[] {
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  const otherDx = otherEnd[0] - otherStart[0];
  const otherDy = otherEnd[1] - otherStart[1];
  const denominator = dx * otherDy - dy * otherDx;
  // Compare the sine of the angle between the segments, not the raw cross
  // product, which shrinks with the square of their lengths.
  if (Math.abs(denominator) > EPSILON * Math.hypot(dx, dy) * Math.hypot(otherDx, otherDy)) {
    const offsetX = otherStart[0] - start[0];
    const offsetY = otherStart[1] - start[1];
    const t = (offsetX * otherDy - offsetY * otherDx) / denominator;
    const u = (offsetX * dy - offsetY * dx) / denominator;
    if (t >= -EPSILON && t <= 1 + EPSILON && u >= -EPSILON && u <= 1 + EPSILON) {
      return [Math.max(0, Math.min(1, t))];
    }
    return [];
  }
  if (Math.abs(orientation(start, end, otherStart)) > EPSILON
    || Math.abs(orientation(start, end, otherEnd)) > EPSILON) return [];
  const lengthSquared = dx * dx + dy * dy;
  if (lengthSquared <= EPSILON * EPSILON) return [];
  const parameters: number[] = [];
  for (const point of [otherStart, otherEnd]) {
    if (!pointOnSegment(point, start, end)) continue;
    const t = ((point[0] - start[0]) * dx + (point[1] - start[1]) * dy) / lengthSquared;
    parameters.push(Math.max(0, Math.min(1, t)));
  }
  return parameters;
}

function segmentWithinPolygons(
  start: Position,
  end: Position,
  containerSegments: Segment[],
  polygons: Position[][][],
): boolean {
  if (samePoint(start, end)) return pointLocationInPolygons(start, polygons) !== 'outside';
  const parameters = [0, 1];
  for (const segment of containerSegments) {
    parameters.push(...intersectionParameters(start, end, segment.start, segment.end));
  }
  parameters.sort((a, b) => a - b);
  const unique = parameters.filter((value, index) => index === 0 || Math.abs(value - parameters[index - 1]) > EPSILON);
  for (let index = 1; index < unique.length; index++) {
    const middle = (unique[index - 1] + unique[index]) / 2;
    const point: Position = [start[0] + (end[0] - start[0]) * middle, start[1] + (end[1] - start[1]) * middle];
    if (pointLocationInPolygons(point, polygons) === 'outside') return false;
  }
  return true;
}

function ringInteriorPoint(ring: Position[]): Position | undefined {
  const vertices = ring.length > 1 && samePoint(ring[0], ring[ring.length - 1]) ? ring.slice(0, -1) : ring;
  if (!vertices.length) return undefined;
  const center: Position = [
    vertices.reduce((sum, point) => sum + point[0], 0) / vertices.length,
    vertices.reduce((sum, point) => sum + point[1], 0) / vertices.length,
  ];
  if (pointInRing(center, ring) && !pointOnRing(center, ring)) return center;
  const latitudes = [...new Set(vertices.map((point) => point[1]))].sort((a, b) => a - b);
  for (let index = 1; index < latitudes.length; index++) {
    const y = (latitudes[index - 1] + latitudes[index]) / 2;
    const intersections: number[] = [];
    forEachRingSegment(ring, (start, end) => {
      if ((start[1] > y) !== (end[1] > y)) {
        intersections.push(start[0] + (end[0] - start[0]) * (y - start[1]) / (end[1] - start[1]));
      }
    });
    intersections.sort((a, b) => a - b);
    for (let intersection = 1; intersection < intersections.length; intersection += 2) {
      const left = intersections[intersection - 1];
      const right = intersections[intersection];
      if (right - left <= EPSILON) continue;
      const point: Position = [(left + right) / 2, y];
      if (pointInRing(point, ring) && !pointOnRing(point, ring)) return point;
    }
  }
  return undefined;
}

function containedBy(feature: Feature, container: Feature): boolean {
  const polygons = polygonsOf(container);
  if (!polygons.length) return true;
  for (const path of geometryPaths(feature)) {
    if (path.some((position) => pointLocationInPolygons(position, polygons) === 'outside')) return false;
  }
  const containerSegments = segmentsOf(container);
  for (const segment of segmentsOf(feature)) {
    if (!segmentWithinPolygons(segment.start, segment.end, containerSegments, polygons)) return false;
  }
  const featurePolygons = polygonsOf(feature);
  if (featurePolygons.length) {
    for (const polygon of polygons) {
      for (const hole of polygon.slice(1)) {
        const interior = ringInteriorPoint(hole);
        const samples = interior ? [interior] : [];
        for (let index = 0; index < hole.length; index++) {
          samples.push(hole[index]);
          if (index > 0) {
            samples.push([
              (hole[index - 1][0] + hole[index][0]) / 2,
              (hole[index - 1][1] + hole[index][1]) / 2,
            ]);
          }
        }
        if (samples.some((point) => pointLocationInPolygons(point, featurePolygons) === 'inside')) return false;
      }
    }
  }
  return true;
}

/** Returns the first constraint violation, or undefined if valid. */
export function validateFeatureConstraints(feature: Feature, options?: DrawConstraintOptions): string | undefined {
  if (!options) return undefined;
  if (options.allowSelfIntersection === false && hasSelfIntersection(feature)) return 'Shape intersects itself';

  if (feature.geometry.type === 'LineString' || feature.geometry.type === 'MultiLineString') {
    const length = geometryPaths(feature).reduce((sum, path) => sum + lineDistance(path).total, 0);
    if (options.minLength !== undefined && length < options.minLength) return `Minimum length: ${options.minLength} m`;
    if (options.maxLength !== undefined && length > options.maxLength) return `Maximum length: ${options.maxLength} m`;
  }
  if (feature.geometry.type === 'Polygon' || feature.geometry.type === 'MultiPolygon') {
    const area = feature.geometry.type === 'Polygon'
      ? polygonArea(feature.geometry.coordinates)
      : feature.geometry.coordinates.reduce((sum, polygon) => sum + polygonArea(polygon), 0);
    if (options.minArea !== undefined && area < options.minArea) return `Minimum area: ${options.minArea} m²`;
    if (options.maxArea !== undefined && area > options.maxArea) return `Maximum area: ${options.maxArea} m²`;
  }
  if (feature.properties?.drawType === 'circle') {
    const radius = typeof feature.properties.radius === 'number' ? feature.properties.radius : 0;
    if (options.minRadius !== undefined && radius < options.minRadius) return `Minimum radius: ${options.minRadius} m`;
    if (options.maxRadius !== undefined && radius > options.maxRadius) return `Maximum radius: ${options.maxRadius} m`;
  }
  if (options.containWithin && !containedBy(feature, { geometry: options.containWithin })) return 'Outside drawing area';
  if (options.preventIntersectionWith?.features.some((other) => intersectsFeature(feature, other))) return 'Intersects a restricted feature';
  return undefined;
}
