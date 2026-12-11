import { WebMercatorViewport, type RenderViewport, type Viewport } from '../../engine';
import type { Point } from './geometry';

export const LINE_WRAP_GLSL = /* glsl */ `
bool crossesWrapCut(vec2 a, vec2 b) {
  if (u_projection != 0.0 || !u_wrap_longitude) return false;
  float center = (u_center_world_x / 512.0 - 0.5) * 360.0;
  return floor((a.x - center) / 360.0 + 0.5) != floor((b.x - center) / 360.0 + 0.5);
}
`;

export function crossesWrapCut(a: Point, b: Point, viewport: Viewport): boolean {
  if (!(viewport instanceof WebMercatorViewport) || !viewport.wrapLongitude) return false;
  const center = (viewport.centerWorld[0] / 512 - 0.5) * 360;
  return Math.round((a[0] - center) / 360) !== Math.round((b[0] - center) / 360);
}

export const LINE_JOIN_GLSL = /* glsl */ `
vec2 lineJoin(vec2 incoming, vec2 outgoing, vec2 direction, float radius) {
  vec2 normal = vec2(direction.y, -direction.x);
  float incomingLength = length(incoming);
  float outgoingLength = length(outgoing);
  float sharedLength = min(incomingLength, outgoingLength);
  if (sharedLength < 1e-6) return normal * radius;
  vec2 from = incoming / incomingLength;
  vec2 to = outgoing / outgoingLength;
  if (dot(from, to) < -0.999) return normal * radius;
  vec2 tangent = normalize(from + to);
  vec2 miter = vec2(tangent.y, -tangent.x);
  float scale = radius / max(dot(miter, vec2(to.y, -to.x)), 0.25);
  // Keep the join within the neighboring segments, including tightly spaced vertices.
  float limit = 0.5 * sharedLength / max(abs(dot(miter, to)), 1e-6);
  return miter * min(scale, limit);
}
`;

export function sameLineProjection(previous: RenderViewport | undefined, next: RenderViewport): boolean {
  return previous !== undefined &&
    previous.width === next.width && previous.height === next.height && previous.dpr === next.dpr &&
    previous.projection === next.projection && previous.wrapLongitude === next.wrapLongitude &&
    previous.centerWorld[0] === next.centerWorld[0] &&
    previous.viewProjectionMatrix.every((value, index) => value === next.viewProjectionMatrix[index]);
}

/** Reuse the same projected lengths for the dash phase and interpolation across each join. */
export function updateDashDistances(
  paths: Point[][][], distances: Float32Array, period: number, viewport: Viewport,
): void {
  let offset = 0;
  for (const feature of paths) {
    for (const path of feature) {
      if (path.length < 2) continue;
      let distance = 0;
      let start = viewport.project(path[0]);
      for (let index = 1; index < path.length; index++) {
        const end = viewport.project(path[index]);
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
  const sharedLength = Math.min(incomingLength, outgoingLength);
  const normal: Point = [direction[1] * radius, -direction[0] * radius];
  if (sharedLength < 1e-6) return normal;
  const fromX = incoming[0] / incomingLength;
  const fromY = incoming[1] / incomingLength;
  const toX = outgoing[0] / outgoingLength;
  const toY = outgoing[1] / outgoingLength;
  if (fromX * toX + fromY * toY < -0.999) return normal;
  const length = Math.hypot(fromX + toX, fromY + toY);
  const x = (fromY + toY) / length;
  const y = -(fromX + toX) / length;
  const scale = radius / Math.max(x * toY - y * toX, 0.25);
  const limit = 0.5 * sharedLength / Math.max(Math.abs(x * toX + y * toY), 1e-6);
  return [x * Math.min(scale, limit), y * Math.min(scale, limit)];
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
  path: Point[], pixel: Point, width: number, viewport: Viewport, dash?: readonly [number, number],
): boolean {
  const projected = path.map((position) => viewport.project(position));
  const radius = width * viewport.dpr * 0.5;
  const margin = 4 * Math.abs(radius);
  const period = dash ? dash[0] + dash[1] : 1;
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
    const previous = index > 0 && !crossesWrapCut(path[index - 1], path[index], viewport)
      ? projected[index - 1] : start;
    const next = index + 2 < projected.length && !crossesWrapCut(path[index + 1], path[index + 2], viewport)
      ? projected[index + 2] : end;
    const segment: Point = [dx, dy];
    const a = lineJoin([start[0] - previous[0], start[1] - previous[1]], segment, direction, radius);
    const b = lineJoin(segment, [next[0] - end[0], next[1] - end[1]], direction, radius);
    const startMinus: Point = [start[0] - a[0], start[1] - a[1]];
    const startPlus: Point = [start[0] + a[0], start[1] + a[1]];
    const endMinus: Point = [end[0] - b[0], end[1] - b[1]];
    const endPlus: Point = [end[0] + b[0], end[1] + b[1]];
    const first = triangleProgress(pixel, startMinus, startPlus, endMinus);
    const second = first === undefined ? triangleProgress(pixel, endMinus, endPlus, startPlus) : undefined;
    const progress = first ?? (second === undefined ? undefined : 1 - second);
    if (progress !== undefined && (!dash || (segmentOffset + progress * cssLength) % period < dash[0])) {
      const startDepth = viewport.projectDepth?.(path[index]) ?? 0;
      const endDepth = viewport.projectDepth?.(path[index + 1]) ?? 0;
      if (startDepth + (endDepth - startDepth) * progress <= 1) return true;
    }
  }
  return false;
}
