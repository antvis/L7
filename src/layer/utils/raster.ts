import { assert } from '../../utils/assert';
import { parseColor } from '../../utils/color';
import type { CogImageData, CogRasterData } from './cog';

export type RasterAnalysis = {
  /** Grayscale mapping range. Defaults to [-1, 1] for normalized differences, [0, 255] otherwise. */
  domain?: [min: number, max: number];
  /** Optional color ramp: at least two #rgb/#rrggbb colors, evenly interpolated over the domain, replacing the default grayscale. */
  colorRamp?: string[];
} & (
  | { operation: 'band'; bands: [number] }
  | {
    operation: 'add' | 'subtract' | 'multiply' | 'divide' | 'normalizedDifference';
    bands: [number, number];
  }
);

export function rasterValue(
  operation: RasterAnalysis['operation'], left: number, right: number, noData?: number | null,
): number | null {
  if (!Number.isFinite(left) || left === noData) return null;
  if (operation === 'band') return left;
  if (!Number.isFinite(right) || right === noData) return null;
  let value: number;
  switch (operation) {
    case 'add': value = left + right; break;
    case 'subtract': value = left - right; break;
    case 'multiply': value = left * right; break;
    case 'divide': value = left / right; break;
    case 'normalizedDifference': value = (left - right) / (left + right); break;
  }
  return Number.isFinite(value) ? value : null;
}

export function renderRaster(raster: CogRasterData, analysis: RasterAnalysis): CogImageData {
  const { bounds, width, height, bands: [left, right], noData } = raster;
  const [min, max] = analysis.domain ?? (analysis.operation === 'normalizedDifference' ? [-1, 1] : [0, 255]);
  assert(min < max, 'Raster analysis domain must be strictly increasing');
  const ramp = analysis.colorRamp?.map(parseColor);
  assert(!ramp || ramp.length >= 2, 'Raster analysis colorRamp needs at least two colors');
  const pixels = new Uint8Array(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    const value = rasterValue(analysis.operation, left[i], right?.[i], noData);
    if (value === null) continue;
    const offset = i * 4;
    const normalized = Math.max(0, Math.min(1, (value - min) / (max - min)));
    if (ramp) {
      const t = normalized * (ramp.length - 1);
      const index = Math.min(Math.floor(t), ramp.length - 2);
      const frac = t - index;
      const start = ramp[index];
      const end = ramp[index + 1];
      for (let channel = 0; channel < 3; channel++) {
        pixels[offset + channel] = Math.round(255 * (start[channel] + (end[channel] - start[channel]) * frac));
      }
    } else {
      pixels.fill(Math.round(255 * normalized), offset, offset + 3);
    }
    pixels[offset + 3] = 255;
  }
  return { bounds, width, height, pixels };
}
