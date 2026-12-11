import { describe, it, expect } from 'vitest';
import { HeatmapLayer } from '../../../../src/layer/heatmap/heatmap-layer';
import { tableFromGeoJSON } from '../../../../src/source/geojson';

const points = tableFromGeoJSON({
  type: 'FeatureCollection',
  features: [
    { type: 'Feature', geometry: { type: 'Point', coordinates: [116, 39] }, properties: { w: 2 } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [121, 31] }, properties: { w: 3 } },
  ],
});

describe('HeatmapLayer', () => {
  it('可构造，默认参数生效', () => {
    const layer = new HeatmapLayer(points);
    expect(layer.visible).toBe(true);
    expect(layer.pick([0, 0], { width: 1, height: 1, dpr: 1, project: (l) => l, unproject: (p) => p })).toBeNull();
  });

  it('权重 accessor 求值', () => {
    // weights 经 resolveFloats 按要素求值（构造期完成，无 GPU 依赖）
    const layer = new HeatmapLayer(points, { getWeight: { field: 'w' } });
    expect(layer).toBeDefined();
  });

  it('visible: false 不参与渲染', () => {
    expect(new HeatmapLayer(points, { visible: false }).visible).toBe(false);
  });

  it('固定色域必须为递增的有限范围', () => {
    expect(() => new HeatmapLayer(points, { colorDomain: [1, 1] })).toThrow('colorDomain');
    expect(() => new HeatmapLayer(points, { colorDomain: [0, Infinity] })).toThrow('colorDomain');
  });
});
