import { WebMercatorViewport, type Viewport } from '../../engine';
import type { Point } from './geometry';
import { crossesWrapCut } from './line-stroke';
import { meshVertexClip } from './mesh-pick';

function clippedPixel(
  a: ReturnType<typeof meshVertexClip>, b: ReturnType<typeof meshVertexClip>, t: number, viewport: Viewport,
): Point {
  const w = a[3] + (b[3] - a[3]) * t;
  const x = (a[0] + (b[0] - a[0]) * t) / w;
  const y = (a[1] + (b[1] - a[1]) * t) / w;
  return [(x + 1) * viewport.width / 2, (1 - y) * viewport.height / 2];
}

export function hitsTripTrail(
  path: Point[], times: number[], pixel: Point, viewport: Viewport,
  radius: number, current: number, loop: number, trail: number,
): boolean {
  if (path.length < 2) return false;
  const modulo = (time: number) => time - loop * Math.floor(time / loop);
  const mercator = viewport instanceof WebMercatorViewport && viewport.pitch !== 0 ? viewport : undefined;
  let previous = viewport.project(path[0]);
  let previousDepth = viewport.projectDepth?.(path[0]) ?? 0;
  let previousClip = mercator && meshVertexClip(mercator, path[0], 0);
  for (let index = 1; index < path.length; index++) {
    let a = previous;
    let b = viewport.project(path[index]);
    const depthA = previousDepth;
    const depthB = viewport.projectDepth?.(path[index]) ?? 0;
    const clipA = previousClip;
    const clipB = mercator && meshVertexClip(mercator, path[index], 0);
    previous = b;
    previousDepth = depthB;
    previousClip = clipB;
    if (crossesWrapCut(path[index - 1], path[index], viewport)) continue;
    let start = times[index - 1];
    let end = times[index];
    let startCap = index === 1;
    let endCap = index === path.length - 1;
    if (clipA && clipB) {
      const nearA = clipA[2] + clipA[3];
      const nearB = clipB[2] + clipB[3];
      if (nearA < 0 && nearB < 0) continue;
      if (nearA < 0 || nearB < 0) {
        const t = nearA / (nearA - nearB);
        const clipped = clippedPixel(clipA, clipB, t, viewport);
        const time = start + (end - start) * t;
        if (nearA < 0) {
          a = clipped;
          start = time;
          startCap = false;
        } else {
          b = clipped;
          end = time;
          endCap = false;
        }
      }
    }
    const x = b[0] - a[0];
    const y = b[1] - a[1];
    const length = Math.hypot(x, y);
    if (length > 0) {
      const relativeX = pixel[0] - a[0];
      const relativeY = pixel[1] - a[1];
      const along = (relativeX * x + relativeY * y) / length;
      const across = (relativeX * y - relativeY * x) / length;
      const progress = Math.max(0, Math.min(1, along / length));
      const cap = (distance: number) => distance * distance + across * across <= radius * radius;
      const onStroke = along < 0 ? startCap && cap(along)
        : along > length ? endCap && cap(along - length)
        : Math.abs(across) <= radius;
      if (onStroke && depthA + (depthB - depthA) * progress <= 1) {
        // Keep the same interpolated time, moving caps, and loop seam as the fragment shader.
        const delta = end - start;
        const duration = Math.max(delta, 1e-6);
        const head = (current - start) / duration;
        const headDistance = along - head * length;
        if (head >= 0 && head <= 1 && headDistance > 0) {
          if (cap(headDistance)) return true;
        } else {
          const tail = (modulo(current - start) - trail) / duration;
          const tailDistance = along - tail * length;
          if (tail >= 0 && tail < 1 && tailDistance < radius) {
            if (tailDistance >= 0 || cap(tailDistance)) return true;
          } else if (modulo(current - start - progress * delta) <= trail) {
            return true;
          }
        }
      }
    }
  }
  return false;
}
