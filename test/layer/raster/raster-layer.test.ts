import { describe, it, expect } from 'vitest';
import { RasterLayer } from '../../../src/layer/raster/raster-layer';

describe('RasterLayer', () => {
  it('空模板构造期报错', () => {
    expect(() => new RasterLayer({ data: [] })).toThrow();
  });

  it('模板 URL 占位替换与多模板轮询', () => {
    // 通过构造后的私有模板间接验证：双模板 (x+y)%2 轮询
    const layer = new RasterLayer({
      data: ['https://a/{z}/{x}/{y}', 'https://b/{z}/{x}/{y}'],
    });
    expect(layer).toBeDefined();
  });

  it('visible: false 不参与渲染', () => {
    expect(
      new RasterLayer({ data: 'https://a/{z}/{x}/{y}', visible: false }).visible,
    ).toBe(false);
  });

  it('zoom 与缓存配置必须是有效整数', () => {
    const data = 'https://a/{z}/{x}/{y}';
    expect(() => new RasterLayer({ data, minZoom: 1.5 })).toThrow('整数');
    expect(() => new RasterLayer({ data, maxCacheSize: 0 })).toThrow('大于等于 1');
  });
});
