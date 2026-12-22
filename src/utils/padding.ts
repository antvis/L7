/** Expand CSS pixel padding to [top, right, bottom, left]. */
export function parseCSSPadding(padding: number | number[] = 0): [number, number, number, number] {
  const [top = 0, right = top, bottom = top, left = right] = typeof padding === 'number' ? [padding] : padding;
  return [top, right, bottom, left];
}
