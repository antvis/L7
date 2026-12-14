import type { Viewport } from '../../engine';
import type { Point } from './geometry';
import { crossesWrapCut } from './line-stroke';

export function hitsTripTrail(
  path: Point[], times: number[], pixel: Point, viewport: Viewport,
  radius: number, current: number, loop: number, trail: number,
): boolean {
  if (path.length < 2) return false;
  const modulo = (time: number) => time - loop * Math.floor(time / loop);
  let a = viewport.project(path[0]);
  let depthA = viewport.projectDepth?.(path[0]) ?? 0;
  for (let index = 1; index < path.length; index++) {
    const b = viewport.project(path[index]);
    const depthB = viewport.projectDepth?.(path[index]) ?? 0;
    const x = b[0] - a[0];
    const y = b[1] - a[1];
    const length = Math.hypot(x, y);
    if (length > 0 && !crossesWrapCut(path[index - 1], path[index], viewport)) {
      const relativeX = pixel[0] - a[0];
      const relativeY = pixel[1] - a[1];
      const along = (relativeX * x + relativeY * y) / length;
      const across = (relativeX * y - relativeY * x) / length;
      const progress = Math.max(0, Math.min(1, along / length));
      const cap = (distance: number) => distance * distance + across * across <= radius * radius;
      const onStroke = along < 0 ? index === 1 && cap(along)
        : along > length ? index === path.length - 1 && cap(along - length)
        : Math.abs(across) <= radius;
      if (onStroke && depthA + (depthB - depthA) * progress <= 1) {
        // Keep the same interpolated time, moving caps, and loop seam as the fragment shader.
        const start = times[index - 1];
        const delta = times[index] - start;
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
    a = b;
    depthA = depthB;
  }
  return false;
}
