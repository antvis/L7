import { assert } from './assert';

/** Parses CSS colors (#rgb / #rrggbb / #rrggbbaa) into an RGBA 0-1 tuple. */
export function parseColor(
  color: string | [number, number, number, number],
): [number, number, number, number] {
  if (Array.isArray(color)) {
    assert(
      color.length === 4 && color.every((value) => Number.isFinite(value) && value >= 0 && value <= 1),
      'Color must be an RGBA tuple with values from 0 to 1',
    );
    return [...color];
  }
  assert(color.startsWith('#'), `Expected a hex color, got: ${color}`);
  let hex = color.slice(1);
  if (hex.length === 3) hex = hex.split('').map((c) => c + c).join('');
  assert((hex.length === 6 || hex.length === 8) && /^[0-9a-f]+$/i.test(hex), `Invalid hex color: ${color}`);
  return [
    parseInt(hex.slice(0, 2), 16) / 255,
    parseInt(hex.slice(2, 4), 16) / 255,
    parseInt(hex.slice(4, 6), 16) / 255,
    hex.length === 8 ? parseInt(hex.slice(6, 8), 16) / 255 : 1,
  ];
}
