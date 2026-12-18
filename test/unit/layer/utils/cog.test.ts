import { fromUrl } from 'geotiff';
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
import { renderRaster } from '../../../../src/layer/utils/raster';

describe('COG loader', () => {
  it('转换 RGB 并保留地理边界', async () => {
    const result = await loadCogImage('demo.tif', 2);
    expect(fromUrl).toHaveBeenLastCalledWith('demo.tif', { blockSize: 64 * 1024 }, undefined);
    expect(result.bounds).toEqual([100, 20, 104, 22]);
    expect(result.width).toBe(2);
    expect([...result.pixels]).toEqual([255, 0, 0, 255, 0, 255, 0, 255]);
  });

  it('读取第一波段并将 nodata 转为 0', async () => {
    const result = await loadCogTerrain('dem.tif', 2);
    expect([...result.elevations]).toEqual([10, 0]);
  });

  it('按指定顺序读取原始波段并显示归一化差值，保留 nodata 透明度', async () => {
    const result = await loadCogRaster('multispectral.tif', 2, [3, 1], undefined, 256 * 1024);
    expect(fromUrl).toHaveBeenLastCalledWith('multispectral.tif', { blockSize: 256 * 1024 }, undefined);
    expect(image.readRasters).toHaveBeenLastCalledWith(expect.objectContaining({
      samples: [3, 1], width: 2, height: 1, resampleMethod: 'nearest',
    }));
    expect(result.bands.map((band) => Array.from(band))).toEqual([[30, -9999], [10, 5]]);
    const imageData = renderRaster(result, { operation: 'normalizedDifference', bands: [3, 1] });
    expect([...imageData.pixels]).toEqual([191, 191, 191, 255, 0, 0, 0, 0]);
  });
});
