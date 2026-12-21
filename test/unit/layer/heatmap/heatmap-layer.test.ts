import { NullDevice } from '@luma.gl/core/test-utils';
import { describe, it, expect, vi } from 'vitest';
import { GlobeViewport, WebMercatorViewport } from '../../../../src/engine';
import { HeatmapLayer } from '../../../../src/layer/heatmap/heatmap-layer';
import { tableFromGeoJSON } from '../../../../src/source/geojson';

const points = tableFromGeoJSON({
  type: 'FeatureCollection',
  features: [
    { type: 'Feature', geometry: { type: 'Point', coordinates: [116, 39] }, properties: { w: 2 } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [121, 31] }, properties: { w: 3 } },
  ],
});
const camera = { longitude: 116, latitude: 39, zoom: 3, bearing: 0, pitch: 0 };
const viewport = new WebMercatorViewport(camera, 400, 300);

describe('HeatmapLayer', () => {
  it('可构造，默认参数生效', () => {
    const layer = new HeatmapLayer(points);
    expect(layer.visible).toBe(true);
    expect(layer.pick()).toBeNull();
  });

  it('权重 accessor 求值', () => {
    // weights 经 resolveFloats 按要素求值（构造期完成，无 GPU 依赖）
    const layer = new HeatmapLayer(points, { weight: { field: 'w' } });
    expect(layer).toBeDefined();
  });

  it('visible: false 不参与渲染', () => {
    expect(new HeatmapLayer(points, { visible: false }).visible).toBe(false);
  });

  it.each([
    { kind: '函数', colorRamp: (low: string, high: string) => [low, high] },
    { kind: '对象', colorRamp: { colors: ['#000', '#fff'] } },
  ])('colorRamp 为$kind时提示需要颜色数组', ({ colorRamp }) => {
    // @ts-expect-error 模拟 JavaScript 调用方传入非数组色带
    expect(() => new HeatmapLayer(points, { colorRamp })).toThrow(/heatmap\.colorRamp.*array/);
  });

  it('colorRamp 至少需要两种颜色', () => {
    expect(() => new HeatmapLayer(points, { colorRamp: ['#000'] })).toThrow(/at least two colors/);
  });

  it('复用同尺寸的密度缓冲，仅在视口尺寸变化后重建', () => {
    const device = new NullDevice({});
    const layer = new HeatmapLayer(points, { weight: { field: 'w' }, radiusPixels: 16, intensity: 0.1, colorRamp: ['#000000', '#ff0000'] });
    const createFramebuffer = vi.spyOn(device, 'createFramebuffer');
    const pass = device.beginRenderPass({});
    try {
      layer.draw(pass, viewport);
      expect(createFramebuffer).not.toHaveBeenCalled();
      layer.build({ device, viewport, invalidate: () => {} });
      layer.draw(pass, viewport);
      const original = createFramebuffer.mock.results[0].value;
      const release = vi.spyOn(original, 'destroy');
      layer.draw(pass, new GlobeViewport(camera, 400, 300, 1));
      expect(createFramebuffer).toHaveBeenCalledTimes(1);
      expect(release).not.toHaveBeenCalled();

      layer.draw(pass, new WebMercatorViewport(camera, 400, 360));
      layer.draw(pass, new WebMercatorViewport(camera, 480, 360));
      expect(createFramebuffer.mock.calls.map(([{ width, height }]) => [width, height])).toEqual([[400, 300], [400, 360], [480, 360]]);
      expect(release).toHaveBeenCalledOnce();
      const releaseLast = vi.spyOn(createFramebuffer.mock.results[2].value, 'destroy');
      layer.destroy();
      expect(releaseLast).toHaveBeenCalledOnce();
      layer.draw(pass, viewport);
      expect(createFramebuffer).toHaveBeenCalledTimes(3);
    } finally {
      pass.end();
      layer.destroy();
      device.destroy();
    }
  });

  it('空输入不会分配离屏缓冲', () => {
    const device = new NullDevice({});
    const layer = new HeatmapLayer(tableFromGeoJSON({ type: 'FeatureCollection', features: [] }));
    const createFramebuffer = vi.spyOn(device, 'createFramebuffer');
    const pass = device.beginRenderPass({});
    try {
      layer.build({ device, viewport, invalidate: () => {} });
      layer.draw(pass, viewport);
      expect(createFramebuffer).not.toHaveBeenCalled();
    } finally {
      pass.end();
      layer.destroy();
      device.destroy();
    }
  });
});
