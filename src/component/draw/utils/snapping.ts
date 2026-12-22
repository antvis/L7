import type { Feature, FeatureId, Position } from '../../../source';
import { toPosition } from './geometry';

export interface SnapProjection {
  project: (position: Position) => Position | null;
  unproject: (pixel: Position) => Position | null;
}

export interface SnapContext {
  features: Feature[];
  project: (position: Position) => Position | null;
  unproject?: (pixel: Position) => Position | null;
  toCoordinate: boolean;
  toLine: boolean;
  toMidpoint?: boolean;
  coordinateTolerance: number;
  lineTolerance: number;
  excludeId?: FeatureId;
  extraCoordinates?: Position[];
}

interface SnapCandidate {
  position: Position;
  distance: number;
}

function distance(a: Position, b: Position): number {
  return Math.hypot(a[0] - b[0], a[1] - b[1]);
}

function longitudeDelta(start: number, end: number): number {
  return ((end - start + 180) % 360 + 360) % 360 - 180;
}

function interpolatePosition(start: Position, end: Position, t: number): Position {
  return [
    start[0] + t * longitudeDelta(start[0], end[0]),
    start[1] + t * (end[1] - start[1]),
  ];
}

function nearestOnSegment(
  pixel: Position,
  start: Position,
  end: Position,
  startPixel: Position,
  endPixel: Position,
  unproject?: SnapProjection['unproject'],
): SnapCandidate | undefined {
  const dx = endPixel[0] - startPixel[0];
  const dy = endPixel[1] - startPixel[1];
  const lengthSquared = dx * dx + dy * dy;
  if (!lengthSquared) return undefined;
  const t = Math.max(0, Math.min(1, ((pixel[0] - startPixel[0]) * dx + (pixel[1] - startPixel[1]) * dy) / lengthSquared));
  const projected: Position = [startPixel[0] + t * dx, startPixel[1] + t * dy];
  const position = unproject ? unproject(projected) : interpolatePosition(start, end, t);
  if (!position) return undefined;
  return { position, distance: distance(pixel, projected) };
}

function visitCoordinates(feature: Feature, visit: (coordinates: Position[], closed: boolean) => void): void {
  const { geometry } = feature;
  if (geometry.type === 'Point') visit([toPosition(geometry.coordinates)], false);
  else if (geometry.type === 'MultiPoint') geometry.coordinates.forEach((position) => visit([toPosition(position)], false));
  else if (geometry.type === 'LineString') visit(geometry.coordinates.map(toPosition), false);
  else if (geometry.type === 'MultiLineString') geometry.coordinates.forEach((line) => visit(line.map(toPosition), false));
  else if (geometry.type === 'Polygon') geometry.coordinates.forEach((ring) => visit(ring, true));
  else geometry.coordinates.forEach((polygon) => polygon.forEach((ring) => visit(ring, true)));
}

/** Vertices take precedence over edges. Returns a geographic position; tolerances use CSS pixels. */
export function findSnapPosition(position: Position, pixel: Position, context: SnapContext): Position {
  let coordinate: SnapCandidate | undefined;
  let segment: SnapCandidate | undefined;
  const considerPoint = (candidate: Position, midpoint = false): void => {
    if (!context.toCoordinate && !midpoint) return;
    const projected = context.project(candidate);
    if (!projected) return;
    const result = { position: candidate, distance: distance(pixel, projected) };
    if (result.distance <= context.coordinateTolerance && (!coordinate || result.distance < coordinate.distance)) coordinate = result;
  };
  const considerSegment = (start: Position, end: Position): void => {
    if (!context.toLine && !context.toMidpoint) return;
    const startPixel = context.project(start);
    const endPixel = context.project(end);
    if (context.toMidpoint) {
      const midpoint = context.unproject
        ? startPixel && endPixel
          ? context.unproject([(startPixel[0] + endPixel[0]) / 2, (startPixel[1] + endPixel[1]) / 2])
          : null
        : interpolatePosition(start, end, 0.5);
      if (midpoint) considerPoint(midpoint, true);
    }
    if (!context.toLine || !startPixel || !endPixel) return;
    const result = nearestOnSegment(pixel, start, end, startPixel, endPixel, context.unproject);
    if (result && result.distance <= context.lineTolerance && (!segment || result.distance < segment.distance)) segment = result;
  };

  context.extraCoordinates?.forEach((position) => considerPoint(position));
  for (const feature of context.features) {
    if (context.excludeId !== undefined && feature.id === context.excludeId) continue;
    visitCoordinates(feature, (coordinates) => {
      coordinates.forEach((position) => considerPoint(position));
      for (let index = 1; index < coordinates.length; index++) considerSegment(coordinates[index - 1], coordinates[index]);
    });
  }
  return coordinate?.position ?? segment?.position ?? position;
}

function snapAngleInSpace(
  position: Position,
  anchor: Position,
  degree: number,
  backTracking: boolean,
  previousAnchor?: Position,
): Position {
  const dx = position[0] - anchor[0];
  const dy = position[1] - anchor[1];
  const length = Math.hypot(dx, dy);
  if (!length) return position;
  if (!backTracking && previousAnchor) {
    const previousDx = anchor[0] - previousAnchor[0];
    const previousDy = anchor[1] - previousAnchor[1];
    if (Math.hypot(previousDx, previousDy) > 0 && dx * previousDx + dy * previousDy < 0) return position;
  }
  const step = degree * Math.PI / 180;
  const angle = Math.round(Math.atan2(dy, dx) / step) * step;
  return [anchor[0] + Math.cos(angle) * length, anchor[1] + Math.sin(angle) * length];
}

/** Snap to an angle without changing distance. previousAnchor restricts backtracking. */
export function snapAngleToDegree(
  position: Position,
  anchor: Position,
  degree: number,
  backTracking = false,
  previousAnchor?: Position,
  projection?: SnapProjection,
): Position {
  if (degree <= 0) return position;
  if (projection) {
    const projectedPosition = projection.project(position);
    const projectedAnchor = projection.project(anchor);
    const projectedPrevious = previousAnchor ? projection.project(previousAnchor) : undefined;
    if (!projectedPosition || !projectedAnchor || (previousAnchor && !projectedPrevious)) return position;
    const snapped = snapAngleInSpace(
      projectedPosition,
      projectedAnchor,
      degree,
      backTracking,
      projectedPrevious ?? undefined,
    );
    return projection.unproject(snapped) ?? position;
  }
  const unwrappedPosition: Position = [
    anchor[0] + longitudeDelta(anchor[0], position[0]),
    position[1],
  ];
  const unwrappedPrevious = previousAnchor
    ? [anchor[0] + longitudeDelta(anchor[0], previousAnchor[0]), previousAnchor[1]] as Position
    : undefined;
  return snapAngleInSpace(unwrappedPosition, anchor, degree, backTracking, unwrappedPrevious);
}
