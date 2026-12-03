import { describe, it, expect } from 'vitest';
import { TextLayer } from '../../../src/layer/text/text-layer';
import { tableFromGeoJSON } from '../../../src/source/geojson';
import type { Viewport } from '../../../src/engine/camera';

const identityViewport: Viewport = {
  width: 1000,
  height: 1000,
  dpr: 1,
  project: (lngLat) => [lngLat[0], lngLat[1]],
  unproject: (pixel) => [pixel[0], pixel[1]],
};

const data = tableFromGeoJSON({
  type: 'FeatureCollection',
  features: [
    { type: 'Feature', geometry: { type: 'Point', coordinates: [116, 39] }, properties: { name: '北京' } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [121, 31] }, properties: { name: '上海' } },
  ],
});

describe('TextLayer', () => {
  it('文本 accessor 求值与字符集收集（构造期纯 CPU，可脱离浏览器测试）', () => {
    const layer = new TextLayer(data, { text: (d) => d.properties.name as string });
    expect(layer.charSet).toEqual([...new Set('北京上海')]);
  });

  it('标注点可拾取', () => {
    const layer = new TextLayer(data, { text: (d) => d.properties.name as string, size: 14 });
    expect(layer.pick([116, 39], identityViewport)).toBe(0);
    expect(layer.pick([130, 45], identityViewport)).toBeNull();
  });

  it('visible: false 不参与渲染', () => {
    expect(new TextLayer(data, { text: 'x', visible: false }).visible).toBe(false);
  });
});
