import { describe, expect, it, vi } from 'vitest';

const image = {
  getWidth: () => 4,
  getHeight: () => 2,
  getBoundingBox: () => [100, 20, 104, 22],
  getGDALNoData: () => -9999,
  readRGB: vi.fn(async () => Uint8Array.from([255, 0, 0, 0, 255, 0])),
  readRasters: vi.fn(async () => Float32Array.from([10, -9999])),
};

vi.mock('geotiff', () => ({
  fromUrl: vi.fn(async () => ({
    getImage: async () => image,
    getImageCount: async () => 1,
  })),
}));

import { loadCogImage, loadCogTerrain } from '../../../../src/layer/utils/cog';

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
});
