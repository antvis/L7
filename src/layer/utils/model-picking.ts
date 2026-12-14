import type { Matrix4 } from '@math.gl/core/matrix';

export function hitsModelBounds(
  inverse: Matrix4, x: number, y: number, [min, max]: [number[], number[]],
): boolean {
  const near = inverse.transform([x, y, -1, 1]);
  const far = inverse.transform([x, y, 1, 1]);
  let entry = 0;
  let exit = 1;
  for (let axis = 0; axis < 3; axis++) {
    const start = near[axis] / near[3];
    const delta = far[axis] / far[3] - start;
    if (Math.abs(delta) < 1e-10) {
      if (start < min[axis] || start > max[axis]) return false;
      continue;
    }
    const a = (min[axis] - start) / delta;
    const b = (max[axis] - start) / delta;
    entry = Math.max(entry, Math.min(a, b));
    exit = Math.min(exit, Math.max(a, b));
    if (entry > exit) return false;
  }
  return true;
}
