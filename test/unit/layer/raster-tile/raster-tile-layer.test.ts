import type { Device, RenderPass } from '@luma.gl/core';
import { afterEach, describe, it, expect, vi } from 'vitest';
import type { WebMercatorViewport } from '../../../../src/engine';
import { RasterTileLayer } from '../../../../src/layer/raster-tile/raster-tile-layer';

class MockImage {
  static latest: MockImage;
  onload: (() => void) | null = null;
  onerror: (() => void) | null = null;
  crossOrigin = '';
  src = '';

  constructor() {
    MockImage.latest = this;
  }
}

afterEach(() => vi.unstubAllGlobals());

describe('RasterTileLayer', () => {
  it('空模板构造期报错', () => {
    expect(() => new RasterTileLayer({ data: [] })).toThrow();
  });

  it('visible: false 不参与渲染', () => {
    expect(
      new RasterTileLayer({ data: 'https://a/{z}/{x}/{y}', visible: false }).visible,
    ).toBe(false);
  });

  it('移出视口再返回时复用尚未完成的瓦片请求', () => {
    vi.stubGlobal('Image', MockImage);
    const layer = new RasterTileLayer({ data: 'https://a/{z}/{x}/{y}' });
    let longitude = 0;
    const viewport = {
      zoom: 3, width: 512, height: 512, unproject: () => [longitude, 0],
    } as unknown as WebMercatorViewport;
    const renderPass = {} as RenderPass;
    layer.build({ device: {} as Device, viewport, invalidate: vi.fn() });
    try {
      layer.draw(renderPass, viewport);
      const firstRequest = MockImage.latest;
      const url = firstRequest.src;

      longitude = 160;
      layer.draw(renderPass, viewport);
      const lastRequest = MockImage.latest;
      expect(lastRequest).not.toBe(firstRequest);
      expect(firstRequest.src).toBe(url);

      longitude = 0;
      layer.draw(renderPass, viewport);
      expect(MockImage.latest).toBe(lastRequest);
    } finally {
      layer.destroy();
    }
  });

  it('销毁时取消瓦片请求，重建后重新加载', async () => {
    vi.stubGlobal('Image', MockImage);
    const layer = new RasterTileLayer({ data: 'https://a/{z}/{x}/{y}' });
    const viewport = {
      zoom: 0,
      width: 512,
      height: 512,
      unproject: () => [0, 0],
    } as unknown as WebMercatorViewport;

    const context = { device: {} as Device, viewport, invalidate: vi.fn() };
    layer.build(context);
    layer.draw({} as RenderPass, viewport);
    expect(MockImage.latest.src).toBe('https://a/0/0/0');

    layer.destroy();
    await Promise.resolve();
    expect(MockImage.latest.src).toBe('');

    layer.build(context);
    layer.draw({} as RenderPass, viewport);
    expect(MockImage.latest.src).toBe('https://a/0/0/0');
    layer.destroy();
  });
});
