import { NullDevice } from '@luma.gl/core/test-utils';
import { describe, it, expect, vi } from 'vitest';
import { TextLayer } from '../../../../src/layer/text/text-layer';
import { tableFromGeoJSON } from '../../../../src/source/geojson';
import type { Viewport } from '../../../../src/engine/camera';
import { pickSymbol, placeSymbolLayers, placeSymbols, type SymbolBounds } from '../../../../src/layer/utils/symbol-layout';

vi.mock('../../../../src/layer/text/atlas', async (importOriginal) => ({
  ...await importOriginal<typeof import('../../../../src/layer/text/atlas')>(),
  buildTextAtlas: (characters: string[]) => ({
    buffer: 0,
    width: 12,
    height: 12,
    texture: new Uint8Array(12 * 12 * 4),
    cells: new Map(characters.map((character) => [character, {
      x: 0, y: 0, width: 12, height: 12, glyphLeft: 0, glyphTop: 12, glyphHeight: 12, advance: 12,
    }])),
  }),
}));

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

  it('尝试备用锚点，并在标注间距扩大后恢复主锚点', async () => {
    const device = new NullDevice({});
    const points = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [
        { id: 'main', geometry: { type: 'Point', coordinates: [40, 40] }, properties: { name: 'AB' } },
        { id: 'nearby', geometry: { type: 'Point', coordinates: [36, 36] }, properties: { name: 'CD' } },
      ],
    });
    const layer = new TextLayer(points, {
      getText: { field: 'name' }, getSize: 24, getAnchor: [0, 0],
      anchorCandidates: [[1, 1]], getPriority: (_, index) => 1 - index,
    });
    const zoomed = {
      ...identityViewport,
      project: ([x, y]: [number, number]): [number, number] => [x * 8, y * 8],
    };

    try {
      await layer.build({ device, viewport: identityViewport, invalidate: () => {} });
      placeSymbolLayers([layer], identityViewport);
      expect(layer.pick([44, 44], identityViewport)).toBe(0);
      expect(layer.pick([20, 30], identityViewport)).toBe(1);

      placeSymbolLayers([layer], zoomed);
      expect(layer.pick([292, 292], zoomed)).toBe(1);
      expect(layer.pick([280, 280], zoomed)).toBeNull();
    } finally {
      layer.destroy();
      device.destroy();
    }
  });

  it('仅拾取足够长的沿线标注，重新投影后更新文字位置', async () => {
    const device = new NullDevice({});
    const lines = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [
        { geometry: { type: 'LineString', coordinates: [[100, 40], [20, 40]] } },
        { geometry: { type: 'LineString', coordinates: [[20, 80], [24, 80]] } },
      ],
    });
    const layer = new TextLayer(lines, { getText: 'AB', getSize: 24, placement: 'line', collision: true });
    const shifted = {
      ...identityViewport,
      project: ([x, y]: [number, number]): [number, number] => [x + 150, y + 25],
    };

    try {
      await layer.build({ device, viewport: identityViewport, invalidate: () => {} });
      expect(layer.pick([60, 40], identityViewport)).toBe(0);
      expect(layer.pick([22, 80], identityViewport)).toBeNull();
      expect(layer.pick([60, 40], shifted)).toBeNull();
      expect(layer.pick([210, 65], shifted)).toBe(0);
    } finally {
      layer.destroy();
      device.destroy();
    }
  });
});
