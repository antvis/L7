import type { Feature, FeatureId, Geometry, Position, SpatialPosition } from '../../../source';
import type { DrawGeometryMode } from '../types';
import { lineDistance } from './measurement';

const EARTH_RADIUS_METERS = 6_371_008.8;

export function toPosition(position: SpatialPosition): Position {
  return [position[0], position[1]];
}

function withXY(position: SpatialPosition, coordinates: Position): SpatialPosition {
  return position.length === 3
    ? [coordinates[0], coordinates[1], position[2]]
    : [coordinates[0], coordinates[1]];
}

function moveXY(position: Position, delta: Position): Position;
function moveXY(position: SpatialPosition, delta: Position): SpatialPosition;
function moveXY(position: SpatialPosition, delta: Position): SpatialPosition {
  return withXY(position, [position[0] + delta[0], position[1] + delta[1]]);
}

export interface DrawHandle {
  featureId: FeatureId;
  kind: 'vertex' | 'midpoint' | 'center' | 'radius';
  /** Vertex index. Multi-geometries also use coordPath. */
  index: number;
  /** GeoJSON coordinate path: optional part, optional ring, then vertex. */
  coordPath?: number[];
  coordinates: Position;
}

export function samePosition(a: Position, b: Position): boolean {
  return a[0] === b[0] && a[1] === b[1];
}

export function pixelDistance(start: Position, end: Position): number {
  return Math.hypot(start[0] - end[0], start[1] - end[1]);
}

export function segmentDistance(point: Position, start: Position, end: Position): number {
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  if (dx === 0 && dy === 0) return pixelDistance(point, start);
  const t = Math.max(0, Math.min(1, ((point[0] - start[0]) * dx + (point[1] - start[1]) * dy) / (dx * dx + dy * dy)));
  return pixelDistance(point, [start[0] + t * dx, start[1] + t * dy]);
}

export function insidePolygon(point: Position, ring: Position[]): boolean {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const a = ring[i];
    const b = ring[j];
    if ((a[1] > point[1]) !== (b[1] > point[1])
      && point[0] < (b[0] - a[0]) * (point[1] - a[1]) / (b[1] - a[1]) + a[0]) inside = !inside;
  }
  return inside;
}

export function sameGeometry(a: Feature, b: Feature): boolean {
  if (a.geometry.type !== b.geometry.type) return false;
  const aPaths = geometryPaths(a);
  const bPaths = geometryPaths(b);
  return aPaths.length === bPaths.length && aPaths.every((path, index) =>
    path.length === bPaths[index].length
    && path.every((position, positionIndex) => samePosition(position, bPaths[index][positionIndex])),
  );
}

export function closeRing(coordinates: Position[]): Position[] {
  if (!coordinates.length) return [];
  const ring = coordinates.map((position) => [...position] as Position);
  if (ring.length && !samePosition(ring[0], ring[ring.length - 1])) ring.push([...ring[0]]);
  return ring;
}

export function createRectangle(start: Position, end: Position): Position[][] {
  return [closeRing([
    start,
    [end[0], start[1]],
    end,
    [start[0], end[1]],
  ])];
}

function createCircleWithRadius(center: Position, radius: number, steps: number): Position[][] {
  const count = Math.max(3, Math.floor(steps));
  const angularDistance = radius / EARTH_RADIUS_METERS;
  const latitude = center[1] * Math.PI / 180;
  const ring: Position[] = [];
  for (let index = 0; index < count; index++) {
    const bearing = index * 2 * Math.PI / count;
    const nextLatitude = Math.asin(
      Math.sin(latitude) * Math.cos(angularDistance)
      + Math.cos(latitude) * Math.sin(angularDistance) * Math.cos(bearing),
    );
    const nextLongitude = center[0] * Math.PI / 180 + Math.atan2(
      Math.sin(bearing) * Math.sin(angularDistance) * Math.cos(latitude),
      Math.cos(angularDistance) - Math.sin(latitude) * Math.sin(nextLatitude),
    );
    ring.push([nextLongitude * 180 / Math.PI, nextLatitude * 180 / Math.PI]);
  }
  return [closeRing(ring)];
}

/** Uses a geodesic radius from the center to edge. */
export function createCircle(center: Position, edge: Position, steps = 64): Position[][] {
  return createCircleWithRadius(center, lineDistance([center, edge]).total, steps);
}

export function featureMode(feature: Feature): DrawGeometryMode {
  const drawType = feature.properties?.drawType;
  if (drawType === 'rectangle' || drawType === 'circle') return drawType;
  if (feature.geometry.type === 'Point' || feature.geometry.type === 'MultiPoint') return 'point';
  if (feature.geometry.type === 'LineString' || feature.geometry.type === 'MultiLineString') return 'line';
  return 'polygon';
}

export function createFeature(
  mode: DrawGeometryMode,
  coordinates: Position[],
  properties: Record<string, unknown> = {},
): Feature {
  let geometry: Geometry;
  if (mode === 'point') geometry = { type: 'Point', coordinates: [...coordinates[0]] };
  else if (mode === 'line') geometry = { type: 'LineString', coordinates: coordinates.map((p) => [...p] as Position) };
  else if (mode === 'rectangle') geometry = { type: 'Polygon', coordinates: createRectangle(coordinates[0], coordinates[1]) };
  else if (mode === 'circle') geometry = { type: 'Polygon', coordinates: createCircle(coordinates[0], coordinates[1]) };
  else geometry = { type: 'Polygon', coordinates: [closeRing(coordinates)] };
  const nextProperties: Record<string, unknown> = { ...properties, drawType: mode };
  if (mode === 'circle') {
    nextProperties.center = [...coordinates[0]];
    nextProperties.radius = lineDistance(coordinates).total;
  }
  return { type: 'Feature', geometry, properties: nextProperties };
}

/** Splits single and multi-geometries into shared point, line, or ring paths. */
export function geometryPaths(feature: Feature): Position[][] {
  const { geometry } = feature;
  if (geometry.type === 'Point') return [[toPosition(geometry.coordinates)]];
  if (geometry.type === 'MultiPoint') return geometry.coordinates.map((position) => [toPosition(position)]);
  if (geometry.type === 'LineString') return [geometry.coordinates.map(toPosition)];
  if (geometry.type === 'MultiLineString') return geometry.coordinates.map((line) => line.map(toPosition));
  if (geometry.type === 'Polygon') return geometry.coordinates;
  return geometry.coordinates.flatMap((polygon) => polygon);
}

export function getHandles(feature: Feature, includeMidpoints: boolean): DrawHandle[] {
  const id = feature.id!;
  const mode = featureMode(feature);
  if (mode === 'circle') {
    const ring = (feature.geometry as Extract<Geometry, { type: 'Polygon' }>).coordinates[0];
    const center = (feature.properties?.center as Position | undefined) ?? ring[0];
    return [
      { featureId: id, kind: 'center', index: 0, coordinates: [...center] },
      { featureId: id, kind: 'radius', index: 1, coordinates: [...ring[0]] },
    ];
  }
  if (mode === 'point') {
    if (feature.geometry.type === 'Point') {
      return [{ featureId: id, kind: 'vertex', index: 0, coordPath: [], coordinates: toPosition(feature.geometry.coordinates) }];
    }
    if (feature.geometry.type === 'MultiPoint') {
      return feature.geometry.coordinates.map((position, index) => ({
        featureId: id, kind: 'vertex', index, coordPath: [index], coordinates: toPosition(position),
      }));
    }
  }
  if (mode === 'line') {
    const paths = feature.geometry.type === 'LineString'
      ? [feature.geometry.coordinates]
      : feature.geometry.type === 'MultiLineString' ? feature.geometry.coordinates : [];
    const multi = feature.geometry.type === 'MultiLineString';
    const handles: DrawHandle[] = [];
    paths.forEach((coordinates, part) => {
      const path = (index: number): number[] => multi ? [part, index] : [index];
      coordinates.forEach((position, index) => handles.push({
        featureId: id, kind: 'vertex', index, coordPath: path(index), coordinates: toPosition(position),
      }));
      if (includeMidpoints) {
        for (let index = 0; index < coordinates.length - 1; index++) {
          handles.push({
            featureId: id, kind: 'midpoint', index, coordPath: path(index),
            coordinates: midpoint(toPosition(coordinates[index]), toPosition(coordinates[index + 1])),
          });
        }
      }
    });
    return handles;
  }
  const polygons = feature.geometry.type === 'Polygon'
    ? [feature.geometry.coordinates]
    : feature.geometry.type === 'MultiPolygon' ? feature.geometry.coordinates : [];
  const multi = feature.geometry.type === 'MultiPolygon';
  if (mode === 'rectangle') {
    const vertices = polygons[0][0].slice(0, -1);
    return [0, 2].map((index) => ({
      featureId: id, kind: 'vertex', index, coordPath: [0, index], coordinates: [...vertices[index]],
    }));
  }
  const handles: DrawHandle[] = [];
  polygons.forEach((rings, part) => {
    rings.forEach((ring, ringIndex) => {
      const vertices = ring.slice(0, -1);
      const path = (index: number): number[] => multi ? [part, ringIndex, index] : [ringIndex, index];
      vertices.forEach((position, index) => handles.push({
        featureId: id, kind: 'vertex', index, coordPath: path(index), coordinates: [...position],
      }));
      if (includeMidpoints) {
        for (let index = 0; index < vertices.length; index++) {
          handles.push({
            featureId: id, kind: 'midpoint', index, coordPath: path(index),
            coordinates: midpoint(vertices[index], vertices[(index + 1) % vertices.length]),
          });
        }
      }
    });
  });
  return handles;
}

export function moveFeature(feature: Feature, delta: Position): Feature {
  const next = structuredClone(feature);
  const { geometry } = next;
  const center = feature.properties?.center;
  const radius = feature.properties?.radius;
  if (featureMode(feature) === 'circle' && geometry.type === 'Polygon'
    && Array.isArray(center) && center.length >= 2
    && typeof radius === 'number' && Number.isFinite(radius)) {
    const ring = geometry.coordinates[0] ?? [];
    const closed = ring.length > 1 && samePosition(ring[0], ring[ring.length - 1]);
    const steps = Math.max(3, ring.length - (closed ? 1 : 0));
    const movedCenter = toPosition(moveXY(center as Position, delta));
    geometry.coordinates = createCircleWithRadius(movedCenter, radius, steps);
    next.properties!.center = movedCenter;
    return next;
  }
  if (geometry.type === 'Point') geometry.coordinates = moveXY(geometry.coordinates, delta);
  else if (geometry.type === 'MultiPoint') geometry.coordinates = geometry.coordinates.map((position) => moveXY(position, delta));
  else if (geometry.type === 'LineString') geometry.coordinates = geometry.coordinates.map((position) => moveXY(position, delta));
  else if (geometry.type === 'MultiLineString') {
    geometry.coordinates = geometry.coordinates.map((line) => line.map((position) => moveXY(position, delta)));
  } else if (geometry.type === 'Polygon') {
    geometry.coordinates = geometry.coordinates.map((ring) => ring.map((position) => moveXY(position, delta)));
  } else {
    geometry.coordinates = geometry.coordinates.map((polygon) => polygon.map((ring) => ring.map((position) => moveXY(position, delta))));
  }
  if (Array.isArray(next.properties?.center)) next.properties.center = moveXY(next.properties.center as Position, delta);
  return next;
}

export function moveHandle(feature: Feature, handle: DrawHandle, position: Position, steps = 64): Feature {
  const next = structuredClone(feature);
  const mode = featureMode(next);
  const path = handle.coordPath ?? [handle.index];
  if (mode === 'point') {
    if (next.geometry.type === 'MultiPoint') {
      next.geometry.coordinates[path[0]] = withXY(next.geometry.coordinates[path[0]], position);
    } else if (next.geometry.type === 'Point') next.geometry.coordinates = withXY(next.geometry.coordinates, position);
    return next;
  }
  if (mode === 'circle') {
    const center = next.properties?.center as Position;
    if (handle.kind === 'center') return moveFeature(next, [position[0] - center[0], position[1] - center[1]]);
    next.geometry = { type: 'Polygon', coordinates: createCircle(center, position, steps) };
    next.properties!.radius = lineDistance([center, position]).total;
    return next;
  }
  if (mode === 'rectangle') {
    const ring = (next.geometry as Extract<Geometry, { type: 'Polygon' }>).coordinates[0];
    const opposite = ring[handle.index === 0 ? 2 : 0];
    const start = handle.index === 0 ? position : opposite;
    const end = handle.index === 0 ? opposite : position;
    next.geometry = { type: 'Polygon', coordinates: createRectangle(start, end) };
    return next;
  }
  if (mode === 'line') {
    if (next.geometry.type === 'MultiLineString') {
      const line = next.geometry.coordinates[path[0]];
      line[path[1]] = withXY(line[path[1]], position);
    } else if (next.geometry.type === 'LineString') {
      next.geometry.coordinates[handle.index] = withXY(next.geometry.coordinates[handle.index], position);
    }
    return next;
  }
  if (next.geometry.type === 'MultiPolygon') {
    const ring = next.geometry.coordinates[path[0]][path[1]];
    ring[path[2]] = [...position];
    ring[ring.length - 1] = [...ring[0]];
  } else if (next.geometry.type === 'Polygon') {
    const ringIndex = path.length > 1 ? path[0] : 0;
    const vertexIndex = handle.index;
    const ring = next.geometry.coordinates[ringIndex];
    ring[vertexIndex] = [...position];
    ring[ring.length - 1] = [...ring[0]];
  }
  return next;
}

export function insertMidpoint(feature: Feature, handle: DrawHandle): Feature {
  const next = structuredClone(feature);
  const path = handle.coordPath ?? [handle.index];
  if (next.geometry.type === 'MultiLineString') {
    next.geometry.coordinates[path[0]].splice(path[1] + 1, 0, [...handle.coordinates]);
  } else if (next.geometry.type === 'LineString') {
    next.geometry.coordinates.splice(handle.index + 1, 0, [...handle.coordinates]);
  } else if (next.geometry.type === 'MultiPolygon') {
    next.geometry.coordinates[path[0]][path[1]].splice(path[2] + 1, 0, [...handle.coordinates]);
  } else if (next.geometry.type === 'Polygon') {
    const ringIndex = path.length > 1 ? path[0] : 0;
    const vertexIndex = handle.index;
    next.geometry.coordinates[ringIndex].splice(vertexIndex + 1, 0, [...handle.coordinates]);
  }
  return next;
}

export function removeVertex(feature: Feature, handle: DrawHandle): Feature | undefined {
  const next = structuredClone(feature);
  const path = handle.coordPath ?? [handle.index];
  if (next.geometry.type === 'MultiPoint') {
    if (next.geometry.coordinates.length <= 1) return undefined;
    next.geometry.coordinates.splice(path[0], 1);
    return next;
  }
  if (next.geometry.type === 'MultiLineString') {
    const line = next.geometry.coordinates[path[0]];
    if (line.length <= 2) return undefined;
    line.splice(path[1], 1);
    return next;
  }
  if (next.geometry.type === 'LineString') {
    if (next.geometry.coordinates.length <= 2) return undefined;
    next.geometry.coordinates.splice(handle.index, 1);
    return next;
  }
  if (next.geometry.type === 'MultiPolygon' && featureMode(next) === 'polygon') {
    const ring = next.geometry.coordinates[path[0]][path[1]];
    if (ring.length <= 4) return undefined;
    ring.splice(path[2], 1);
    ring[ring.length - 1] = [...ring[0]];
    return next;
  }
  if (next.geometry.type === 'Polygon' && featureMode(next) === 'polygon') {
    const ringIndex = path.length > 1 ? path[0] : 0;
    const vertexIndex = handle.index;
    const ring = next.geometry.coordinates[ringIndex];
    if (ring.length <= 4) return undefined;
    ring.splice(vertexIndex, 1);
    ring[ring.length - 1] = [...ring[0]];
    return next;
  }
  return undefined;
}

export function midpoint(start: Position, end: Position): Position {
  return [(start[0] + end[0]) / 2, (start[1] + end[1]) / 2];
}

export function featureAnchor(feature: Feature): Position {
  if (feature.geometry.type === 'Point') return toPosition(feature.geometry.coordinates);
  if (feature.geometry.type === 'MultiPoint') {
    const points = feature.geometry.coordinates;
    return points.reduce<Position>((sum, position) => [
      sum[0] + position[0] / points.length,
      sum[1] + position[1] / points.length,
    ], [0, 0]);
  }
  if (feature.geometry.type === 'LineString') {
    return toPosition(feature.geometry.coordinates[feature.geometry.coordinates.length - 1]);
  }
  if (feature.geometry.type === 'MultiLineString') {
    const line = feature.geometry.coordinates[feature.geometry.coordinates.length - 1];
    return toPosition(line[line.length - 1]);
  }
  const polygons = feature.geometry.type === 'Polygon' ? [feature.geometry.coordinates] : feature.geometry.coordinates;
  const vertices = polygons.flatMap((polygon) => polygon[0].slice(0, -1));
  return vertices.reduce<Position>((sum, position) => [
    sum[0] + position[0] / vertices.length,
    sum[1] + position[1] / vertices.length,
  ], [0, 0]);
}

export function geometryBounds(feature: Feature): [number, number, number, number] {
  const bounds: [number, number, number, number] = [Infinity, Infinity, -Infinity, -Infinity];
  for (const path of geometryPaths(feature)) {
    for (const position of path) {
      bounds[0] = Math.min(bounds[0], position[0]);
      bounds[1] = Math.min(bounds[1], position[1]);
      bounds[2] = Math.max(bounds[2], position[0]);
      bounds[3] = Math.max(bounds[3], position[1]);
    }
  }
  return bounds;
}
