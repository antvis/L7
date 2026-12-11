import type { Viewport } from '../../engine';
import type { Point } from './geometry';

interface LabelSegment {
  start: Point;
  depth: number;
  endDepth: number;
  dx: number;
  dy: number;
  length: number;
  offset: number;
}

function visibleRange(start: Point, dx: number, dy: number, viewport: Viewport): [number, number] | undefined {
  let from = 0;
  let to = 1;
  for (const [direction, distance] of [
    [-dx, start[0]], [dx, viewport.width / viewport.dpr - start[0]],
    [-dy, start[1]], [dy, viewport.height / viewport.dpr - start[1]],
  ]) {
    if (direction < 0) from = Math.max(from, distance / direction);
    else if (direction > 0) to = Math.min(to, distance / direction);
    else if (distance < 0) return;
  }
  return from < to ? [from, to] : undefined;
}

/** Center a label on the longest visible part of the projected paths. */
export function projectLabelPath(paths: Point[][], width: number, viewport: Viewport) {
  let best: { anchor: Point; segments: LabelSegment[]; length: number } | undefined;
  for (const path of paths) {
    const points = path.map((point) => {
      const [x, y] = viewport.project(point);
      return { screen: [x / viewport.dpr, y / viewport.dpr] as Point, depth: viewport.projectDepth?.(point) ?? 0 };
    });
    let segments: LabelSegment[] = [];
    let length = 0;
    let first = 0;
    const finish = (current: typeof best) => {
      if (length >= width && segments.length && (!current || length > current.length)) {
        current = { anchor: path[first], segments, length };
      }
      segments = [];
      length = 0;
      return current;
    };
    for (let index = 1; index < points.length; index++) {
      const start = points[index - 1];
      const end = points[index];
      if (start.depth > 1 || end.depth > 1) {
        best = finish(best);
        first = index;
        continue;
      }
      const dx = end.screen[0] - start.screen[0];
      const dy = end.screen[1] - start.screen[1];
      const distance = Math.hypot(dx, dy);
      if (!Number.isFinite(distance) || distance < 1e-6) continue;
      const range = visibleRange(start.screen, dx, dy, viewport);
      if (!range) {
        best = finish(best);
        first = index;
        continue;
      }
      const [from, to] = range;
      const fraction = to - from;
      const depthChange = end.depth - start.depth;
      segments.push({
        start: [start.screen[0] + dx * from, start.screen[1] + dy * from],
        depth: start.depth + depthChange * from,
        endDepth: start.depth + depthChange * to,
        dx: dx * fraction, dy: dy * fraction, length: distance * fraction, offset: length,
      });
      length += distance * fraction;
      if (to < 1) {
        best = finish(best);
        first = index;
      }
    }
    best = finish(best);
  }
  if (!best) return;
  const { anchor, segments, length } = best;
  const middle = segments.find((segment) => segment.offset + segment.length >= length / 2)!;
  const reversed = middle.dx < 0 || (middle.dx === 0 && middle.dy > 0);
  let index = reversed ? segments.length - 1 : 0;
  return {
    anchor,
    at(advance: number) {
      const distance = (length - width) / 2 + (reversed ? width - advance : advance);
      while (index > 0 && distance < segments[index].offset) index--;
      while (index < segments.length - 1 && distance > segments[index].offset + segments[index].length) index++;
      const { start, depth, endDepth, dx, dy, length: size, offset } = segments[index];
      const fraction = (distance - offset) / size;
      const sign = reversed ? -1 : 1;
      return { x: start[0] + dx * fraction, y: start[1] + dy * fraction, cos: sign * dx / size, sin: sign * dy / size,
        depth: depth + (endDepth - depth) * fraction };
    },
  };
}
