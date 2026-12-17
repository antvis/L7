import { assert } from '../../utils/assert';
import { parseColor } from '../../utils/color';
import type { CogImageData, CogRasterData } from './cog';

export type RasterAnalysis = {
  /** 灰度映射范围。归一化差值默认 [-1, 1]，其他运算默认 [0, 255]。 */
  domain?: [min: number, max: number];
  /** 可选色带：至少两个 #rgb/#rrggbb 颜色，按 domain 均匀插值，替代默认灰度。 */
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
  const ramp = analysis.colorRamp?.map((color) => {
    const [r, g, b] = parseColor(color);
    return [r, g, b] as const;
  });
  assert(!ramp || ramp.length >= 2, 'Raster analysis colorRamp needs at least two colors');
  const pixels = new Uint8Array(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    const value = rasterValue(analysis.operation, left[i], right?.[i], noData);
    if (value === null) continue;
    const offset = i * 4;
    if (ramp) {
      const t = Math.max(0, Math.min(1, (value - min) / (max - min))) * (ramp.length - 1);
      const index = Math.min(Math.floor(t), ramp.length - 2);
      const frac = t - index;
      const [r0, g0, b0] = ramp[index];
      const [r1, g1, b1] = ramp[index + 1];
      pixels[offset] = Math.round(255 * (r0 + (r1 - r0) * frac));
      pixels[offset + 1] = Math.round(255 * (g0 + (g1 - g0) * frac));
      pixels[offset + 2] = Math.round(255 * (b0 + (b1 - b0) * frac));
    } else {
      const gray = Math.round(255 * Math.max(0, Math.min(1, (value - min) / (max - min))));
      pixels[offset] = gray;
      pixels[offset + 1] = gray;
      pixels[offset + 2] = gray;
    }
    pixels[offset + 3] = 255;
  }
  return { bounds, width, height, pixels };
}
