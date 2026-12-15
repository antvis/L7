import type { Viewport } from '../../engine';

/**
 * CPU 拾取：返回距离 pixel 最近的要素索引，超出半径未命中返回 null。
 * radius 传数值为统一半径（物理像素），传 Float32Array 为逐要素尺寸（px）。
 * v0 O(n)，GPU 拾取留待迭代。
 */
export function pickNearest(
  positions: Float32Array,
  pixel: [number, number],
  viewport: Viewport,
  radius: number | Float32Array,
  shape: 'circle' | 'square' | 'diamond' = 'circle',
  elevations?: Float32Array,
  radiusScale = 1,
): number | null {
  let best = -1;
  let bestDist = Infinity;
  for (let i = 0; i < positions.length; i += 2) {
    const r =
      (typeof radius === 'number' ? radius : radius[i / 2] * radiusScale / 2 + 2) * viewport.dpr;
    const coordinates: [number, number] = [positions[i], positions[i + 1]];
    const elevation = elevations?.[i / 2];
    if ((viewport.projectDepth?.(coordinates, elevation) ?? 0) > 1) continue;
    const [x, y] = viewport.project(coordinates, elevation);
    const dx = x - pixel[0];
    const dy = y - pixel[1];
    const dist = dx * dx + dy * dy;
    const hit = shape === 'square' ? Math.max(Math.abs(dx), Math.abs(dy)) <= r
      : shape === 'diamond' ? Math.abs(dx) + Math.abs(dy) <= r
      : dist <= r * r;
    if (hit && dist < bestDist) {
      best = i / 2;
      bestDist = dist;
    }
  }
  return best >= 0 ? best : null;
}
