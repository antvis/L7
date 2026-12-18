import { NullDevice } from '@luma.gl/core/test-utils';
import { describe, expect, it } from 'vitest';
import { GaodeViewport } from '../../../../src/basemap/gaode-viewport';
import { GlobeViewport, WebMercatorViewport } from '../../../../src/engine';
import { CogLayer } from '../../../../src/layer/cog';
import type { CogImageData, CogRasterData } from '../../../../src/layer/utils/cog';

const image: CogImageData = {
  bounds: [100, 20, 110, 30], width: 1, height: 1, pixels: new Uint8Array([255, 0, 0, 255]),
};
const raster: CogRasterData = {
  bounds: [100, 20, 110, 30], width: 2, height: 2,
  bands: [[10, 30, -9999, 50], [5, 10, 10, 0]], noData: -9999,
};
const camera = { longitude: 105, latitude: 25, zoom: 2, pitch: 0, bearing: 0 };
const viewport = new WebMercatorViewport(camera, 400, 300);

describe('CogLayer', () => {
  it('支持已解码的 RGBA 栅格', () => {
    const layer = new CogLayer({
      data: {
        bounds: [100, 20, 110, 30],
        width: 1,
        height: 1,
        pixels: new Uint8Array([255, 0, 0, 255]),
      },
    });
    expect(layer.id).toBe('cog-layer');
    expect(layer.pickable).toBe(false);
  });

  it('查询覆盖范围、等价经度和边缘像元，切换投影后保留结果', async () => {
    const device = new NullDevice({});
    const layer = new CogLayer({ data: image, bounds: [-185, 20, -175, 30] });
    try {
      expect(layer.queryPixel([180, 25])).toBeNull();
      await layer.build({ device, viewport, invalidate: () => {} });
      const pixel = { row: 0, column: 0, rgba: [255, 0, 0, 255] };
      expect(layer.queryPixel([-175, 20])).toEqual(pixel);
      expect(layer.queryPixel([180, 25])).toEqual(pixel);
      for (const point of [[160, 25], [180, 19], [180, 31]] as const) {
        expect(layer.queryPixel([...point])).toBeNull();
      }
      const pass = device.beginRenderPass({});
      layer.draw(pass, viewport);
      layer.draw(pass, new GlobeViewport(camera, 400, 300, 1));
      pass.end();
      expect(layer.queryPixel([180, 25])).toEqual(pixel);
      layer.destroy();
      expect(layer.queryPixel([180, 25])).toBeNull();
    } finally {
      layer.destroy();
      device.destroy();
    }
  });

  it('查询原始波段和运算结果，无数据和除零像元保持透明', async () => {
    const device = new NullDevice({});
    const singleBand = new CogLayer({ data: raster });
    const ratio = new CogLayer({ data: raster, analysis: { operation: 'divide', bands: [0, 1], domain: [0, 4] } });
    try {
      const context = { device, viewport, invalidate: () => {} };
      await singleBand.build(context);
      await ratio.build(context);
      expect(singleBand.queryPixel([102, 27])).toEqual({ column: 0, row: 0, rgba: [10, 10, 10, 255], bands: [10], value: 10 });
      expect(ratio.queryPixel([109, 28])).toEqual({ column: 1, row: 0, rgba: [191, 191, 191, 255], bands: [30, 10], value: 3 });
      expect(ratio.queryPixel([102, 21])).toMatchObject({ rgba: [0, 0, 0, 0], bands: [-9999, 10], value: null });
      expect(ratio.queryPixel([109, 21])).toMatchObject({ rgba: [0, 0, 0, 0], bands: [50, 0], value: null });
    } finally {
      singleBand.destroy();
      ratio.destroy();
      device.destroy();
    }
  });

  it('将高德拾取坐标转换为 WGS84 后查询栅格', async () => {
    const device = new NullDevice({});
    const layer = new CogLayer({
      coordinateSystem: 'wgs84',
      data: { bounds: [116.4, 39.89, 116.42, 39.92], width: 2, height: 1, bands: [[10, 20]] },
    });
    try {
      await layer.build({ device, viewport: new GaodeViewport({}, camera, 400, 300, 1), invalidate: () => {} });
      expect(layer.queryPixel([116.4136, 39.9056])).toMatchObject({ column: 0, value: 10 });
      await layer.build({ device, viewport, invalidate: () => {} });
      expect(layer.queryPixel([116.4136, 39.9056])).toMatchObject({ column: 1, value: 20 });
    } finally {
      layer.destroy();
      device.destroy();
    }
  });

  it('色带按 domain 插值点亮像元，无色带时保持灰度', async () => {
    const device = new NullDevice({});
    const glow = new CogLayer({
      data: raster,
      analysis: { operation: 'band', bands: [0], domain: [0, 50], colorRamp: ['#000000', '#ff8000', '#ffffff'] },
    });
    try {
      await glow.build({ device, viewport, invalidate: () => {} });
      // 值 10 → t=0.2，乘以段数 2 后落在黑-橙段 40% 处 → (102, 51, 0)。
      expect(glow.queryPixel([102, 27])).toMatchObject({ rgba: [102, 51, 0, 255], value: 10 });
      // 值 30 → t=0.6，乘以段数 2 后落在橙-白段 20% 处 → (255, 153, 51)。
      expect(glow.queryPixel([108, 27])).toMatchObject({ rgba: [255, 153, 51, 255], value: 30 });
      const plain = new CogLayer({ data: raster, analysis: { operation: 'band', bands: [0] } });
      try {
        await plain.build({ device, viewport, invalidate: () => {} });
        expect(plain.queryPixel([102, 27])).toMatchObject({ rgba: [10, 10, 10, 255] });
      } finally {
        plain.destroy();
      }
    } finally {
      glow.destroy();
      device.destroy();
    }
  });

  it('拒绝超出范围的波段、RGBA 像元运算和已取消的构建', async () => {
    const device = new NullDevice({});
    const context = { device, viewport, invalidate: () => {} };
    try {
      const invalidBand = new CogLayer({ data: raster, analysis: { operation: 'band', bands: [3] } });
      await expect(invalidBand.build(context)).rejects.toThrow('Raster analysis band index is out of range');
      const rgbaAnalysis = new CogLayer({ data: image, analysis: { operation: 'band', bands: [0] } });
      await expect(rgbaAnalysis.build(context)).rejects.toThrow('Raster analysis requires a COG URL or raw band data');
      const aborted = new CogLayer({ data: image });
      const reason = new Error('aborted');
      await expect(aborted.build(context, AbortSignal.abort(reason))).rejects.toBe(reason);
      expect(aborted.queryPixel([105, 25])).toBeNull();
    } finally {
      device.destroy();
    }
  });
});
