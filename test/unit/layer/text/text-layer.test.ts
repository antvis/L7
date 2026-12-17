import { Model } from '@luma.gl/engine';
import { NullDevice } from '@luma.gl/core/test-utils';
import { describe, it, expect, vi } from 'vitest';
import { WebMercatorViewport } from '../../../../src/engine';
import { buildTextAtlas } from '../../../../src/layer/text/atlas';
import { TextLayer } from '../../../../src/layer/text/text-layer';
import { tableFromGeoJSON, type FeatureCollection } from '../../../../src/source/geojson';
import type { Viewport } from '../../../../src/engine/camera';
import { placeSymbolLayers } from '../../../../src/layer/utils/symbol-layout';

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

  it('includes background padding in bounds and only picks the visible label after collision', async () => {
    const device = new NullDevice({});
    const layer = new TextLayer(data, {
      text: 'A', fontSize: 24, background: { color: '#235', padding: [10, 5] },
      collisionGroup: 'badges', collisionPriority: (_, index) => -index,
    });
    try {
      await layer.build({ device, viewport: identityViewport, invalidate: vi.fn() });
      const [symbol] = layer.getCollisionSymbols!(identityViewport);
      const [left, top, right, bottom] = symbol.bounds;
      expect([right - left, bottom - top]).toEqual([32, 22]);
      placeSymbolLayers([layer], identityViewport);
      const [x, y] = symbol.position;
      expect(layer.pick([x + right - 1, y + (top + bottom) / 2], identityViewport)).toBe(0);
      expect(layer.pick([x + right + 1, y + (top + bottom) / 2], identityViewport)).toBeNull();
    } finally {
      layer.destroy();
      device.destroy();
    }
  });

  it('draws the configured label border and stops drawing after destroy', async () => {
    const device = new NullDevice({});
    const viewport = new WebMercatorViewport({ longitude: 116, latitude: 39, zoom: 4, bearing: 0, pitch: 0 }, 400, 300);
    const pass = device.beginRenderPass({});
    const draw = vi.spyOn(Model.prototype, 'draw');
    const layer = new TextLayer(data, {
      text: 'A', background: { color: '#234', borderColor: '#ff0000', borderRadius: 7, borderWidth: 2 },
    });
    try {
      layer.draw(pass, viewport);
      expect(draw).not.toHaveBeenCalled();
      await layer.build({ device, viewport, invalidate: vi.fn() });
      layer.draw(pass, viewport);
      expect(draw).toHaveBeenCalledOnce();
      expect(draw.mock.contexts[0]).toMatchObject({
        props: { uniforms: { u_background_border_color: [1, 0, 0, 1], u_background_shape: [7, 2] } },
      });
      layer.destroy();
      layer.draw(pass, viewport);
      expect(draw).toHaveBeenCalledOnce();
    } finally {
      pass.end();
      layer.destroy();
      device.destroy();
      draw.mockRestore();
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
