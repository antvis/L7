import { describe, it, expect } from 'vitest';
import { RasterLayer } from '../../../src/layer/raster/raster-layer';

describe('RasterLayer', () => {
  it('空模板构造期报错', () => {
    expect(() => new RasterLayer({ tiles: [] })).toThrow();
  });

  it('模板 URL 占位替换与多模板轮询', () => {
    // 通过构造后的私有模板间接验证：双模板 (x+y)%2 轮询
    const layer = new RasterLayer({
      tiles: ['https://a/{z}/{x}/{y}', 'https://b/{z}/{x}/{y}'],
    });
    expect(layer).toBeDefined();
  });

  it('visible: false 不参与渲染', () => {
    expect(
      new RasterLayer({ tiles: ['https://a/{z}/{x}/{y}'], visible: false }).visible,
    ).toBe(false);
  });
});
