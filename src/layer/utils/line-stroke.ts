import { GlobeViewport, WebMercatorViewport, type RenderViewport, type Viewport } from '../../engine';
import type { LinePosition } from '../../source/geojson';
import type { Point } from './geometry';
import { globePosition } from '../../utils/viewport';

export const LINE_WRAP_GLSL = /* glsl */ `
bool crossesWrapCut(vec2 a, vec2 b) {
  if (u_projection != 0.0 || !u_wrap_longitude) return false;
  float center = (u_center_world_x / 512.0 - 0.5) * 360.0;
  return floor((a.x - center) / 360.0 + 0.5) != floor((b.x - center) / 360.0 + 0.5);
}
`;

export function projectLinePosition(position: LinePosition, viewport: Viewport, scale = 1): Point {
  return position.length === 2 ? viewport.project(position) : viewport.project([position[0], position[1]], position[2] * scale);
}

export function projectLineDepth(position: LinePosition, viewport: Viewport, scale = 1): number {
  if (!viewport.projectDepth) return 0;
  return position.length === 2 ? viewport.projectDepth(position) : viewport.projectDepth([position[0], position[1]], position[2] * scale);
}

export function crossesWrapCut(a: LinePosition, b: LinePosition, viewport: Viewport): boolean {
  if (!(viewport instanceof WebMercatorViewport) || !viewport.wrapLongitude) return false;
  const center = (viewport.centerWorld[0] / 512 - 0.5) * 360;
  return Math.round((a[0] - center) / 360) !== Math.round((b[0] - center) / 360);
}

export const LINE_JOIN_GLSL = /* glsl */ `
float cross2(vec2 a, vec2 b) {
  return a.x * b.y - a.y * b.x;
}

vec2 lineJoin(vec2 incoming, vec2 outgoing, vec2 direction, float radius, float segmentLength, float side) {
  vec2 normal = vec2(direction.y, -direction.x);
  float incomingLength = length(incoming);
  float outgoingLength = length(outgoing);
  if (min(incomingLength, outgoingLength) < 1e-6) return normal * radius;
  vec2 from = incoming / incomingLength;
  vec2 to = outgoing / outgoingLength;
  if (dot(from, to) < -0.999) return normal * radius;
  vec2 tangent = normalize(from + to);
  vec2 miter = vec2(tangent.y, -tangent.x);
  float scale = radius / max(dot(miter, vec2(to.y, -to.x)), 0.25);
  // Only the inner corner can fold back past the opposite join. Clamp its
  // travel along this segment without narrowing either stroke.
  float along = dot(miter, direction) * scale;
  if (cross2(incoming, outgoing) * side < 0.0 && abs(along) > 0.5 * segmentLength) {
    return normal * radius + direction * (sign(along) * 0.5 * segmentLength);
  }
  return miter * scale;
}
`;

export type LineCap = 'butt' | 'square' | 'round';
export type LineJoin = 'miter' | 'bevel' | 'round';

export function isClosedPath(path: LinePosition[]): boolean {
  const last = path[path.length - 1];
  return path.length > 2 && path[0][0] === last[0] && path[0][1] === last[1] && (path[0][2] ?? 0) === (last[2] ?? 0);
}

/** Accumulated 3D segment lengths in local or Earth-centered coordinates. */
export function lineDistances(path: LinePosition[], viewport: Viewport): Float64Array {
  const distance = new Float64Array(path.length);
  const world = ([x, y, z = 0]: LinePosition) => {
    if (viewport.projection === 'cartesian') return [x, y, z / (viewport.metersPerUnit ?? 1)];
    const radius = 1 + z / 6371008.8;
    return globePosition([x, y]).map((axis) => axis * radius);
  };
  let previous = world(path[0]);
  for (let i = 1; i < path.length; i++) {
    const next = world(path[i]);
    distance[i] = distance[i - 1] + Math.hypot(next[0] - previous[0], next[1] - previous[1], next[2] - previous[2]);
    previous = next;
  }
  return distance;
}

export function sameLineProjection(previous: RenderViewport | undefined, next: RenderViewport): boolean {
  return previous !== undefined &&
    previous.width === next.width && previous.height === next.height && previous.dpr === next.dpr &&
    previous.projection === next.projection && previous.wrapLongitude === next.wrapLongitude &&
    previous.centerWorld[0] === next.centerWorld[0] &&
    (!(previous instanceof GlobeViewport) || !(next instanceof GlobeViewport) ||
      (previous.mercatorWeight === next.mercatorWeight &&
        (!previous.mercator || !next.mercator || sameLineProjection(previous.mercator, next.mercator)))) &&
    previous.viewProjectionMatrix.every((value, index) => value === next.viewProjectionMatrix[index]);
}

/** Reuse the same projected lengths for the dash phase and interpolation across each join. */
export function updateDashDistances(
  paths: LinePosition[][][], distances: Float32Array, dashArrays: readonly (readonly [number, number] | null)[], viewport: Viewport,
  scale = 1,
): void {
  let offset = 0;
  for (const [index, feature] of paths.entries()) {
    const dash = dashArrays[index];
    for (const path of feature) {
      if (path.length < 2) continue;
      if (!dash) {
        offset += (path.length - 1) * 2;
        continue;
      }
      const period = dash[0] + dash[1];
      let distance = 0;
      let start = projectLinePosition(path[0], viewport, scale);
      for (let index = 1; index < path.length; index++) {
        const end = projectLinePosition(path[index], viewport, scale);
        const length = crossesWrapCut(path[index - 1], path[index], viewport)
          ? 0 : Math.hypot(end[0] - start[0], end[1] - start[1]) / viewport.dpr;
        distances[offset++] = distance;
        distances[offset++] = length;
        distance = (distance + length) % period;
        start = end;
      }
    }
  }
}

// CPU counterpart of the shader join for picking the expanded stroke.
function lineJoin(incoming: Point, outgoing: Point, direction: Point, radius: number): Point {
  const incomingLength = Math.hypot(...incoming);
  const outgoingLength = Math.hypot(...outgoing);
  const normal: Point = [direction[1] * radius, -direction[0] * radius];
  if (Math.min(incomingLength, outgoingLength) < 1e-6) return normal;
  const fromX = incoming[0] / incomingLength;
  const fromY = incoming[1] / incomingLength;
  const toX = outgoing[0] / outgoingLength;
  const toY = outgoing[1] / outgoingLength;
  if (fromX * toX + fromY * toY < -0.999) return normal;
  const length = Math.hypot(fromX + toX, fromY + toY);
  const x = (fromY + toY) / length;
  const y = -(fromX + toX) / length;
  const scale = radius / Math.max(x * toY - y * toX, 0.25);
  return [x * scale, y * scale];
}

// The base's two vertices have the same path distance. Interpolate toward the opposite vertex.
function triangleProgress(pixel: Point, a: Point, b: Point, c: Point): number | undefined {
  const bx = b[0] - a[0];
  const by = b[1] - a[1];
  const cx = c[0] - a[0];
  const cy = c[1] - a[1];
  const px = pixel[0] - a[0];
  const py = pixel[1] - a[1];
  const area = bx * cy - by * cx;
  if (Math.abs(area) < 1e-6) return;
  const u = (px * cy - py * cx) / area;
  const v = (bx * py - by * px) / area;
  if (u >= 0 && v >= 0 && u + v <= 1) return v;
}

export function hitsStrokePath(
  path: LinePosition[], pixel: Point, width: number, viewport: Viewport, dash?: readonly [number, number],
  cap: LineCap = 'butt', join: LineJoin = 'miter', scale = 1,
): boolean {
  const projected = path.map((position) => projectLinePosition(position, viewport, scale));
  const radius = width * viewport.dpr * 0.5;
  const margin = 4 * Math.abs(radius);
  const period = dash ? dash[0] + dash[1] : 1;
  const closed = isClosedPath(path);
  let offset = 0;
  for (let index = 0; index < projected.length - 1; index++) {
    if (crossesWrapCut(path[index], path[index + 1], viewport)) continue;
    const start = projected[index];
    const end = projected[index + 1];
    const dx = end[0] - start[0];
    const dy = end[1] - start[1];
    const length = Math.hypot(dx, dy);
    const cssLength = length / viewport.dpr;
    const segmentOffset = offset;
    offset = (offset + cssLength) % period;
    if (length < 1e-6) continue;
    if (
      pixel[0] < Math.min(start[0], end[0]) - margin ||
      pixel[0] > Math.max(start[0], end[0]) + margin ||
      pixel[1] < Math.min(start[1], end[1]) - margin ||
      pixel[1] > Math.max(start[1], end[1]) + margin
    ) continue;
    const direction: Point = [dx / length, dy / length];
    const previousIndex = index > 0 ? index - 1 : closed ? projected.length - 2 : -1;
    const nextIndex = index + 2 < projected.length ? index + 2 : closed ? 1 : -1;
    const previous = previousIndex >= 0 && !crossesWrapCut(path[previousIndex], path[index], viewport)
      ? projected[previousIndex] : start;
    const next = nextIndex >= 0 && !crossesWrapCut(path[index + 1], path[nextIndex], viewport)
      ? projected[nextIndex] : end;
    const segment: Point = [dx, dy];
    const incoming: Point = [start[0] - previous[0], start[1] - previous[1]];
    const outgoing: Point = [next[0] - end[0], next[1] - end[1]];
    const a = lineJoin(incoming, segment, direction, radius);
    const b = lineJoin(segment, outgoing, direction, radius);
    const startTurn = incoming[0] * dy - incoming[1] * dx;
    const endTurn = dx * outgoing[1] - dy * outgoing[0];
    const normal: Point = [direction[1] * radius, -direction[0] * radius];
    const corner = (center: Point, offset: Point, turn: number, side: number): Point => {
      const v = join !== 'miter' && turn * side > 0 ? normal : offset;
      const along = v[0] * direction[0] + v[1] * direction[1];
      if (turn * side < 0 && Math.abs(along) > 0.5 * length) {
        const limit = Math.sign(along) * 0.5 * length;
        return [center[0] + side * (normal[0] + direction[0] * limit), center[1] + side * (normal[1] + direction[1] * limit)];
      }
      return [center[0] + side * v[0], center[1] + side * v[1]];
    };
    const startMinus = corner(start, a, startTurn, -1);
    const startPlus = corner(start, a, startTurn, 1);
    const endMinus = corner(end, b, endTurn, -1);
    const endPlus = corner(end, b, endTurn, 1);
    const first = triangleProgress(pixel, startMinus, startPlus, endMinus);
    const second = first === undefined ? triangleProgress(pixel, endMinus, endPlus, startPlus) : undefined;
    let progress = first ?? (second === undefined ? undefined : 1 - second);
    if (progress === undefined && cap !== 'butt') {
      for (const [center, endPosition] of [[start, 0], [end, 1]] as const) {
        if ((endPosition === 0 ? previousIndex >= 0 : nextIndex >= 0)) continue;
        const x = pixel[0] - center[0];
        const y = pixel[1] - center[1];
        const along = (x * direction[0] + y * direction[1]) * (endPosition === 0 ? -1 : 1);
        const across = x * direction[1] - y * direction[0];
        if (along >= 0 && along <= radius && Math.abs(across) <= radius &&
            (cap === 'square' || Math.hypot(x, y) <= radius)) progress = endPosition;
      }
    }
    if (progress === undefined && join !== 'miter' && startTurn !== 0) {
      const side = Math.sign(startTurn);
      const from = Math.atan2(-incoming[0] * side, incoming[1] * side);
      const to = Math.atan2(-dx * side, dy * side);
      const sweep = Math.atan2(Math.sin(to - from), Math.cos(to - from));
      const inner = corner(start, a, startTurn, -side);
      const steps = join === 'round' ? 8 : 1;
      for (let step = 0; step < steps; step++) {
        const at = (fraction: number): Point => [
          start[0] + Math.cos(from + sweep * fraction) * radius,
          start[1] + Math.sin(from + sweep * fraction) * radius,
        ];
        if (triangleProgress(pixel, inner, at(step / steps), at((step + 1) / steps)) !== undefined) progress = 0;
      }
    }
    if (progress !== undefined && (!dash || (segmentOffset + progress * cssLength) % period < dash[0])) {
      const startDepth = projectLineDepth(path[index], viewport, scale);
      const endDepth = projectLineDepth(path[index + 1], viewport, scale);
      if (startDepth + (endDepth - startDepth) * progress <= 1) return true;
    }
  }
  return false;
}
