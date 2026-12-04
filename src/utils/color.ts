/** 解析 CSS 颜色（#rgb / #rrggbb / #rrggbbaa）为 RGBA 0-1 元组。 */
export function parseColor(
  color: string | [number, number, number, number],
): [number, number, number, number] {
  if (Array.isArray(color)) {
    if (
      color.length !== 4 ||
      color.some((value) => !Number.isFinite(value) || value < 0 || value > 1)
    ) {
      throw new Error(`Unsupported color: ${JSON.stringify(color)}`);
    }
    return [...color];
  }
  if (!color.startsWith('#')) throw new Error(`Unsupported color: ${color}`);
  let hex = color.slice(1);
  if (hex.length === 3) hex = hex.split('').map((c) => c + c).join('');
  if ((hex.length !== 6 && hex.length !== 8) || !/^[0-9a-f]+$/i.test(hex)) {
    throw new Error(`Unsupported color: ${color}`);
  }
  return [
    parseInt(hex.slice(0, 2), 16) / 255,
    parseInt(hex.slice(2, 4), 16) / 255,
    parseInt(hex.slice(4, 6), 16) / 255,
    hex.length === 8 ? parseInt(hex.slice(6, 8), 16) / 255 : 1,
  ];
}
