import { assert } from '../../utils/assert';
import type { CogImageData, CogRasterData } from './cog';

export type RasterAnalysis = {
  /** 灰度映射范围。归一化差值默认 [-1, 1]，其他运算默认 [0, 255]。 */
  domain?: [min: number, max: number];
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
  const pixels = new Uint8Array(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    const value = rasterValue(analysis.operation, left[i], right?.[i], noData);
    if (value === null) continue;
    const gray = Math.round(255 * Math.max(0, Math.min(1, (value - min) / (max - min))));
    const offset = i * 4;
    pixels[offset] = gray;
    pixels[offset + 1] = gray;
    pixels[offset + 2] = gray;
    pixels[offset + 3] = 255;
  }
  return { bounds, width, height, pixels };
}
