import { NullDevice } from '@luma.gl/core/test-utils';
import { describe, it, expect, vi } from 'vitest';
import { buildTextAtlas } from '../../../../src/layer/text/atlas';
import { TextLayer } from '../../../../src/layer/text/text-layer';
import { tableFromGeoJSON, type FeatureCollection } from '../../../../src/source/geojson';
import type { Viewport } from '../../../../src/engine/camera';
import { projectLabelPath } from '../../../../src/layer/utils/path-label';
import { pickSymbol, placeSymbolLayers, placeSymbols, wrapText, type SymbolBounds } from '../../../../src/layer/utils/symbol-layout';

vi.mock('../../../../src/layer/text/atlas', async (importOriginal) => ({
  ...await importOriginal<typeof import('../../../../src/layer/text/atlas')>(),
  buildTextAtlas: vi.fn((characters: string[]) => ({
    buffer: 0,
    width: 12,
    height: 12,
    texture: new Uint8Array(12 * 12 * 4),
    cells: new Map(characters.map((character) => [character, {
      x: 0, y: 0, width: 12, height: 12, glyphLeft: 0, glyphTop: 12, glyphHeight: 12, advance: 12,
    }])),
  })),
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
  it('将文本字段映射得到的去重字符交给图集', async () => {
    const device = new NullDevice({});
    const layer = new TextLayer(data, { text: { field: 'name' } });
    try {
      await layer.build({ device, viewport: identityViewport, invalidate: () => {} });
      expect(buildTextAtlas).toHaveBeenLastCalledWith(['北', '京', '上', '海'], expect.any(Object));
    } finally {
      layer.destroy();
      device.destroy();
    }
  });

  it('字形布局准备前不会拾取', () => {
    const layer = new TextLayer(data, { text: { field: 'name' }, fontSize: 14 });
    expect(layer.pick([116, 39], identityViewport)).toBeNull();
    expect(layer.pick([130, 45], identityViewport)).toBeNull();
  });

  it('visible: false 不参与渲染', () => {
    expect(new TextLayer(data, { text: 'x', visible: false }).visible).toBe(false);
  });

  it('保留手动换行，先按词折行，再按字形拆分超长词', () => {
    expect(wrapText('   a bb c\r\n\nabcdef     z', 4, () => 1)).toEqual(['a bb', 'c', '', 'abcd', 'ef', 'z']);
    expect(wrapText('a bb c\r\nabcdef', Infinity, () => 1)).toEqual(['a bb c', 'abcdef']);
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
      text: { field: 'name' }, fontSize: 24, anchor: [0, 0],
      anchorCandidates: [[1, 1]], collisionPriority: (_, index) => 1 - index,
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
    const layer = new TextLayer(lines, { text: 'AB', fontSize: 24, placement: 'line', collision: true });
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

  it('同组同 ID 的标注一起避让，空文字与透明标注不占位置', async () => {
    const device = new NullDevice({});
    const places: FeatureCollection = {
      type: 'FeatureCollection',
      features: [
        { id: 'station', geometry: { type: 'Point', coordinates: [40, 40] }, properties: { name: 'AB', fill: '#333333' } },
        { id: 'transparent', geometry: { type: 'Point', coordinates: [40, 40] }, properties: { name: 'CD', fill: '#00000000' } },
        { id: 'empty', geometry: { type: 'Point', coordinates: [40, 40] }, properties: { name: '', fill: '#333333' } },
      ],
    };
    const placeTable = tableFromGeoJSON(places);
    const nearby = new TextLayer(placeTable, { id: 'nearby', text: { field: 'name', fallback: '' }, fill: { field: 'fill' }, collisionGroup: 'places', collisionPriority: 2 });
    const pair = new TextLayer(placeTable, { id: 'pair', text: 'XY', fill: { field: 'fill' }, collisionGroup: 'places', collisionPriority: 1 });
    const competitorTable = tableFromGeoJSON({ ...places, features: [{ ...places.features[0], id: 'competitor' }] });
    const competitor = new TextLayer(competitorTable, { id: 'competitor', text: 'Z', collisionGroup: 'places' });
    const layers = [competitor, nearby, pair];
    try {
      for (const layer of layers) await layer.build({ device, viewport: identityViewport, invalidate: () => {} });
      expect(nearby.getCollisionSymbols!(identityViewport).map(({ featureId }) => featureId)).toEqual(['station']);
      placeSymbolLayers([competitor], identityViewport);
      expect(competitor.pick([40, 40], identityViewport)).toBe(0);
      placeSymbolLayers(layers, identityViewport);
      expect(nearby.pick([40, 40], identityViewport)).toBe(0);
      expect(pair.pick([40, 40], identityViewport)).toBe(0);
      expect(competitor.pick([40, 40], identityViewport)).toBeNull();
    } finally {
      for (const layer of layers) layer.destroy();
      device.destroy();
    }
  });
});

describe('projectLabelPath', () => {
  const viewport = { ...identityViewport, width: 200, height: 200, dpr: 2 };

  it('按 CSS 像素取最长可见路径，并将标注居中在裁剪后的线段上', () => {
    const label = projectLabelPath([
      [[0, 20], [120, 20]],
      [[-80, 40], [320, 40]],
      [[0, -2], [200, -2]],
    ], 40, viewport)!;

    expect(label.at(0)).toMatchObject({ x: expect.closeTo(30), y: 20 });
    expect(label.at(40)).toMatchObject({ x: expect.closeTo(70), y: 20 });
  });

  it('反向路径上的标注仍从左向右排布，并在跨线段时插值深度', () => {
    const label = projectLabelPath([[[160, 40], [80, 40], [80, 40], [20, 40]]], 50, {
      ...viewport, projectDepth: ([x]) => x / 200,
    })!;

    expect(label.at(0)).toMatchObject({ x: 20, y: 20, cos: 1 });
    expect(label.at(50)).toMatchObject({ x: 70, y: 20, cos: 1 });
    expect(label.at(50).depth).toBeCloseTo(0.7);
    expect(label.at(0).depth).toBeCloseTo(0.2);
  });

  it('视野背面的线段会断开路径，标注不能跨越两段短线', () => {
    expect(projectLabelPath([[[10, 40], [30, 40], [60, 40], [90, 40], [110, 40]]], 18, {
      ...viewport, projectDepth: ([x]) => x === 60 ? 2 : 0,
    })).toBeUndefined();
  });
});
