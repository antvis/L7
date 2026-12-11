import { describe, it, expect } from 'vitest';
import { TextLayer } from '../../../../src/layer/text/text-layer';
import { tableFromGeoJSON } from '../../../../src/source/geojson';
import type { Viewport } from '../../../../src/engine/camera';
import { pickSymbol, placeSymbols, type SymbolBounds } from '../../../../src/layer/utils/symbol-layout';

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
    const layer = new TextLayer(data, { getText: { field: 'name' } });
    expect(layer.charSet).toEqual([...new Set('北京上海')]);
  });

  it('字形布局准备前不会拾取', () => {
    const layer = new TextLayer(data, { getText: { field: 'name' }, getSize: 14 });
    expect(layer.pick([116, 39], identityViewport)).toBeNull();
    expect(layer.pick([130, 45], identityViewport)).toBeNull();
  });

  it('visible: false 不参与渲染', () => {
    expect(new TextLayer(data, { getText: 'x', visible: false }).visible).toBe(false);
  });

  it('避让按优先顺序放置，重叠失败的符号无法拾取', () => {
    const positions = new Float32Array([32, 32, 48, 32, 90, 32]);
    const bounds: SymbolBounds[] = [[-5, -6, 4, 6], [-14, -6, 5, 6], [-5, -6, 5, 6]];
    const viewport = { ...identityViewport, dpr: 2 };
    const placed = placeSymbols(positions, bounds, [1, 0, 2], viewport);
    expect(placed[0]).toBeUndefined();
    expect(placed[1]).toBe(bounds[1]);
    expect(placed[2]).toBe(bounds[2]);
    expect(pickSymbol(positions, placed, [24, 32], viewport)).toBe(1);
    const reversed = placeSymbols(positions, bounds, [0, 1, 2], viewport);
    expect(reversed[1]).toBeUndefined();
    expect(pickSymbol(positions, reversed, [48, 32], viewport)).toBeNull();
  });
});
