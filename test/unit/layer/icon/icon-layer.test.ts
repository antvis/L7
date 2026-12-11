import { describe, it, expect } from 'vitest';
import { IconLayer } from '../../../../src/layer/icon/icon-layer';
import { tableFromGeoJSON } from '../../../../src/source/geojson';
import type { Viewport } from '../../../../src/engine/camera';
import { buildIconFrames } from '../../../../src/layer/utils/icon';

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
    { type: 'Feature', geometry: { type: 'Point', coordinates: [100, 0] } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [110, 0] } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [120, 0] } },
  ],
});

describe('IconLayer', () => {
  it('保留逐要素属性，不在 CPU 展开六份顶点', () => {
    const layer = new IconLayer(data, { iconUrl: 'x' });
    expect(layer.positions.length).toBe(3 * 2);
    expect(layer.sizes.length).toBe(3);
    expect(layer.colors.length).toBe(3 * 4);
  });

  it('纹理与图标布局准备前不会拾取', () => {
    const layer = new IconLayer(data, { iconUrl: 'x', getSize: 12 });
    expect(layer.pick([100, 0], identityViewport)).toBeNull();
    expect(layer.pick([100, 10], identityViewport)).toBeNull();
  });

  it('visible: false 不参与渲染', () => {
    expect(new IconLayer(data, { iconUrl: 'x', visible: false }).visible).toBe(false);
  });

  it('sprite atlas 解析逐要素 UV、宽高比和锚点', () => {
    const frames = buildIconFrames(
      ['pin', 'car'],
      {
        pin: { x: 0, y: 0, width: 32, height: 64, anchorX: 16, anchorY: 64 },
        car: { x: 32, y: 0, width: 64, height: 32 },
      },
      96,
      64,
    );
    expect(frames.uvRects[0]).toBe(0);
    expect(frames.uvRects[1]).toBe(0);
    expect(frames.uvRects[2]).toBeCloseTo(1 / 3);
    expect(frames.uvRects[3]).toBe(1);
    expect(Array.from(frames.layouts.slice(0, 3))).toEqual([0.5, 0.5, 1]);
    expect(Array.from(frames.layouts.slice(3, 6))).toEqual([2, 0.5, 0.5]);
  });

  it('iconAtlas 必须提供 iconMapping', () => {
    expect(() => new IconLayer(data, { iconAtlas: 'x' })).toThrow('iconMapping');
  });
});
