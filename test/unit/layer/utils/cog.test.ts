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
import { getLoaderRegistry } from '../../../../src/loader';

describe('COG loader', () => {
  it('转换 RGB 并保留地理边界', async () => {
    const result = await loadCogImage('demo.tif', 2);
    expect(fromUrl).toHaveBeenLastCalledWith('demo.tif', { blockSize: 64 * 1024 }, undefined);
    expect(result.bounds).toEqual([100, 20, 104, 22]);
    expect(result.width).toBe(2);
    expect(Array.from(result.pixels)).toEqual([255, 0, 0, 255, 0, 255, 0, 255]);
  });

  it('读取第一波段并将 nodata 转为 0', async () => {
    const result = await loadCogTerrain('dem.tif', 2);
    expect(Array.from(result.elevations)).toEqual([10, 0]);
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

  it('选择最接近目标宽度的概览层，保留原图范围和 NoData', async () => {
    const base = { ...image, getWidth: () => 16, getHeight: () => 8, getBoundingBox: () => [90, 10, 106, 18] };
    const closest = {
      ...image,
      getGDALNoData: () => null,
      readRasters: vi.fn(async () => [Float32Array.of(7, -9999, 9, 1, 2, 3)]),
    };
    const smallest = { ...image, getWidth: () => 1, readRasters: vi.fn() };
    const getImage = vi.fn(async (index = 0) => [base, closest, smallest][index]);
    vi.mocked(fromUrl).mockResolvedValueOnce({ getImage, getImageCount: async () => 3 } as unknown as Awaited<ReturnType<typeof fromUrl>>);

    const signal = new AbortController().signal;
    const result = await loadCogRaster('overview.tif', 3, [0], signal);

    expect(getImage.mock.calls).toEqual([[], [1], [2]]);
    expect(closest.readRasters).toHaveBeenCalledWith({ samples: [0], width: 3, height: 2, resampleMethod: 'nearest', signal });
    expect(smallest.readRasters).not.toHaveBeenCalled();
    expect(result).toMatchObject({
      bounds: [90, 10, 106, 18], width: 3, height: 2, noData: -9999,
      bands: [Float32Array.of(7, -9999, 9, 1, 2, 3)],
    });
  });

  it('按原始分辨率读取时跳过概览层并保留 RGBA 的透明度', async () => {
    const base = {
      ...image,
      getWidth: () => 2,
      getHeight: () => 1,
      readRGB: vi.fn(async () => Uint8Array.of(1, 2, 3, 0, 4, 5, 6, 128)),
    };
    const getImageCount = vi.fn(async () => 1);
    vi.mocked(fromUrl).mockResolvedValueOnce({ getImage: async () => base, getImageCount } as unknown as Awaited<ReturnType<typeof fromUrl>>);

    const result = await loadCogImage('rgba.tif', 10);

    expect(getImageCount).not.toHaveBeenCalled();
    expect(result.pixels).toEqual(Uint8Array.of(1, 2, 3, 0, 4, 5, 6, 128));
  });

  it('拒绝无效的分段大小和未注册的 COG 加载器', async () => {
    await expect(loadCogImage('demo.tif', 2, undefined, 1.5)).rejects.toThrow('blockSize');
    const registry = getLoaderRegistry();
    const loader = registry.cog;
    try {
      delete registry.cog;
      await expect(loadCogImage('demo.tif', 2)).rejects.toThrow('@antv/l7/loaders/cog');
    } finally {
      registry.cog = loader;
    }
  });
});
