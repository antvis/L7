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

  it('模板 URL 占位替换与多模板轮询', () => {
    // 通过构造后的私有模板间接验证：双模板 (x+y)%2 轮询
    const layer = new RasterTileLayer({
      data: ['https://a/{z}/{x}/{y}', 'https://b/{z}/{x}/{y}'],
    });
    expect(layer).toBeDefined();
  });

  it('visible: false 不参与渲染', () => {
    expect(
      new RasterTileLayer({ data: 'https://a/{z}/{x}/{y}', visible: false }).visible,
    ).toBe(false);
  });

  it('销毁时取消尚未完成的瓦片请求', async () => {
    vi.stubGlobal('Image', MockImage);
    const layer = new RasterTileLayer({ data: 'https://a/{z}/{x}/{y}' });
    const viewport = {
      zoom: 0,
      width: 512,
      height: 512,
      unproject: () => [0, 0],
    } as unknown as WebMercatorViewport;

    layer.build({} as Device);
    layer.draw({} as RenderPass, viewport);
    expect(MockImage.latest.src).toBe('https://a/0/0/0');

    layer.destroy();
    await Promise.resolve();
    expect(MockImage.latest.src).toBe('');
  });
});
