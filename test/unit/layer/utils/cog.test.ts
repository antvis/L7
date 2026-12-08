import { describe, expect, it, vi } from 'vitest';

const image = {
  getWidth: () => 4,
  getHeight: () => 2,
  getBoundingBox: () => [100, 20, 104, 22],
  getGDALNoData: () => -9999,
  readRGB: vi.fn(async () => Uint8Array.from([255, 0, 0, 0, 255, 0])),
  readRasters: vi.fn(async ({ interleave }: { interleave?: boolean }) => interleave
    ? Float32Array.from([10, -9999])
    : [Float32Array.from([30, -9999]), Float32Array.from([10, 5])]),
};

vi.mock('geotiff', () => ({
  fromUrl: vi.fn(async () => ({
    getImage: async () => image,
    getImageCount: async () => 1,
  })),
}));

import '../../../../src/loader/cog';
import { loadCogImage, loadCogRaster, loadCogTerrain } from '../../../../src/layer/utils/cog';
import { rasterValue, renderRaster } from '../../../../src/layer/utils/raster';

describe('COG loader', () => {
  it('转换 RGB 并保留地理边界', async () => {
    const result = await loadCogImage('demo.tif', 2);
    expect(result.bounds).toEqual([100, 20, 104, 22]);
    expect(result.width).toBe(2);
    expect([...result.pixels]).toEqual([255, 0, 0, 255, 0, 255, 0, 255]);
  });

  it('读取第一波段并将 nodata 转为 0', async () => {
    const result = await loadCogTerrain('dem.tif', 2);
    expect([...result.elevations]).toEqual([10, 0]);
  });

  it('按指定顺序读取原始波段并显示归一化差值，保留 nodata 透明度', async () => {
    const result = await loadCogRaster('multispectral.tif', 2, [3, 1]);
    expect(image.readRasters).toHaveBeenLastCalledWith(expect.objectContaining({
      samples: [3, 1], width: 2, height: 1, resampleMethod: 'nearest',
    }));
    expect(result.bands.map((band) => Array.from(band))).toEqual([[30, -9999], [10, 5]]);
    const imageData = renderRaster(result, { operation: 'normalizedDifference', bands: [3, 1] });
    expect([...imageData.pixels]).toEqual([191, 191, 191, 255, 0, 0, 0, 0]);
  });

  it('计算波段四则运算，并处理除数为零的像元', () => {
    expect(rasterValue('band', 8, NaN)).toBe(8);
    expect(rasterValue('add', 8, 2)).toBe(10);
    expect(rasterValue('subtract', 8, 2)).toBe(6);
    expect(rasterValue('multiply', 8, 2)).toBe(16);
    expect(rasterValue('divide', 8, 2)).toBe(4);
    expect(rasterValue('divide', 8, 0)).toBeNull();
    expect(rasterValue('normalizedDifference', 0, 0)).toBeNull();
  });
});
