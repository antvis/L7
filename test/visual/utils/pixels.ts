import type { PNG } from 'pngjs';

export function isMagenta(image: PNG, [x, y]: [number, number]): boolean {
  const i = (Math.round(y) * image.width + Math.round(x)) * 4;
  return image.data[i] > 245 && image.data[i + 1] < 10 && image.data[i + 2] > 245;
}
