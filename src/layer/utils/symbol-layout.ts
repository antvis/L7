import type { Viewport } from '../../engine';

/** 屏幕坐标中的二维向量。 */
export type ScreenPair = readonly [number, number];

/** [left, top, right, bottom]，相对于符号锚点的 CSS 像素。 */
export type SymbolBounds = [number, number, number, number];

export function pickSymbol(
  positions: Float32Array,
  bounds: readonly (SymbolBounds | undefined)[],
  pixel: [number, number],
  viewport: Viewport,
  transforms?: Float32Array,
): number | null {
  let nearest: number | null = null;
  let nearestDistance = Infinity;
  for (let index = 0; index < bounds.length; index++) {
    const box = bounds[index];
    if (!box) continue;
    const coordinates: [number, number] = [positions[index * 2], positions[index * 2 + 1]];
    if ((viewport.projectDepth?.(coordinates) ?? 0) > 1) continue;
    const [x, y] = viewport.project(coordinates);
    const offset = index * 4;
    const dx = (pixel[0] - x) / viewport.dpr - (transforms?.[offset] ?? 0);
    const dy = (pixel[1] - y) / viewport.dpr - (transforms?.[offset + 1] ?? 0);
    const cosine = transforms?.[offset + 2] ?? 1;
    const sine = transforms?.[offset + 3] ?? 0;
    const localX = cosine * dx + sine * dy;
    const localY = -sine * dx + cosine * dy;
    const distance = dx * dx + dy * dy;
    if (localX >= box[0] && localY >= box[1] && localX <= box[2] && localY <= box[3] && distance < nearestDistance) {
      nearest = index;
      nearestDistance = distance;
    }
  }
  return nearest;
}
