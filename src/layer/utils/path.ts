import type { Viewport } from '../../engine';
import { distToSegmentSq } from '../line/distance';
import type { Point } from './geometry';
import { crossesWrapCut } from './line-stroke';

/** 屏幕线段和 GPU 一样，在球面地平线处切断。 */
export function hitsProjectedPath(path: Point[], pixel: Point, toleranceSq: number, viewport: Viewport): boolean {
  if (path.length < 2) return false;
  let a = viewport.project(path[0]);
  let aDepth = viewport.projectDepth?.(path[0]) ?? 0;
  for (let index = 1; index < path.length; index++) {
    const b = viewport.project(path[index]);
    const bDepth = viewport.projectDepth?.(path[index]) ?? 0;
    if ((aDepth <= 1 || bDepth <= 1) && !crossesWrapCut(path[index - 1], path[index], viewport)) {
      if (aDepth > 1 || bDepth > 1) {
        const t = (1 - aDepth) / (bDepth - aDepth);
        const edge: Point = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
        if (distToSegmentSq(pixel, aDepth > 1 ? edge : a, bDepth > 1 ? edge : b) <= toleranceSq) return true;
      } else if (distToSegmentSq(pixel, a, b) <= toleranceSq) {
        return true;
      }
    }
    a = b;
    aDepth = bDepth;
  }
  return false;
}
