import type { Viewport } from '../../engine';
import { distToSegmentSq } from '../line/distance';
import type { LinePosition } from '../../source/geojson';
import type { Point } from './geometry';
import { crossesWrapCut, projectLineDepth, projectLinePosition } from './line-stroke';

/** Screen-space segments are cut at the globe horizon, same as the GPU. */
export function hitsProjectedPath(path: LinePosition[], pixel: Point, toleranceSq: number, viewport: Viewport, scale = 1): boolean {
  if (path.length < 2) return false;
  let a = projectLinePosition(path[0], viewport, scale);
  let aDepth = projectLineDepth(path[0], viewport, scale);
  for (let index = 1; index < path.length; index++) {
    const b = projectLinePosition(path[index], viewport, scale);
    const bDepth = projectLineDepth(path[index], viewport, scale);
    if ((aDepth <= 1 || bDepth <= 1) && (a[0] !== b[0] || a[1] !== b[1] || scale !== 0) &&
        !crossesWrapCut(path[index - 1], path[index], viewport)) {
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
