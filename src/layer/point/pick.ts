import type { Viewport } from '../../engine';

/**
 * CPU picking: returns the feature index nearest to pixel or drawn on top.
 * radius takes a number for a uniform radius, or a Float32Array of per-feature diameters (both in CSS pixels).
 * v0 is O(n); GPU picking is left for a later iteration.
 */
export function pickPoint(
  positions: Float32Array,
  pixel: [number, number],
  viewport: Viewport,
  radius: number | Float32Array,
  shape: 'circle' | 'square' | 'diamond' = 'circle',
  isVisible?: (index: number) => boolean,
  order: 'nearest' | 'topmost' = 'nearest',
  elevations?: Float32Array,
  radiusScale = 1,
  strokeWidths?: Float32Array,
): number | null {
  let best = -1;
  let bestDist = Infinity;
  for (let offset = 0; offset < positions.length; offset += 2) {
    const i = order === 'topmost' ? positions.length - 2 - offset : offset;
    if (isVisible && !isVisible(i / 2)) continue;
    const r = (typeof radius === 'number' ? radius
      : radius[i / 2] * radiusScale / 2 + Math.max(2, (strokeWidths?.[i / 2] ?? 0) / 2)) * viewport.dpr;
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
    if (hit && order === 'topmost') return i / 2;
    if (hit && dist < bestDist) {
      best = i / 2;
      bestDist = dist;
    }
  }
  return best >= 0 ? best : null;
}
