import { NullDevice } from '@luma.gl/core/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { WebMercatorViewport } from '../../../../src/engine';
import { WindLayer } from '../../../../src/layer/wind/wind-layer';
import { tableFromGeoJSON } from '../../../../src/source/geojson';

const data = tableFromGeoJSON({
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [116, 39] },
      properties: { u: 4, v: 2, speed: 5 },
    },
    {
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [117, 39] },
      properties: { u: -3, v: 1, speed: 3 },
    },
    {
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [116, 40] },
      properties: { u: 2, v: 2, speed: 3 },
    },
    {
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [117, 40] },
      properties: { u: 3, v: 1, speed: 3 },
    },
  ],
});

describe('WindLayer', () => {
  it.each([
    { name: '默认读取 u/v 字段并通过 context 请求重绘', data, frames: 1 },
    { name: '空数据不请求重绘', data: tableFromGeoJSON({ type: 'FeatureCollection', features: [] }), frames: 0 },
  ])('$name', ({ data, frames }) => {
    const device = new NullDevice({});
    const layer = new WindLayer(data);
    const invalidate = vi.fn();
    const viewport = new WebMercatorViewport(
      { longitude: 116.5, latitude: 39.5, zoom: 5, bearing: 0, pitch: 0 },
      640,
      480,
    );
    expect(layer.id).toBe('wind-layer');
    expect(layer.visible).toBe(true);
    expect(layer.pickable).toBe(false);
    layer.build({ device, viewport, invalidate });
    const renderPass = device.beginRenderPass({});
    layer.draw(renderPass, viewport);
    renderPass.end();
    expect(invalidate).toHaveBeenCalledTimes(frames);
    layer.destroy();
    device.destroy();
  });

  it('支持声明式粒子样式通道', () => {
    expect(
      new WindLayer(data, {
        strokeWidth: { field: 'speed', scale: { type: 'linear', range: [1, 4] } },
        stroke: '#ff0000',
      }),
    ).toBeDefined();
  });

  it('visible: false 不参与渲染', () => {
    expect(new WindLayer(data, { visible: false }).visible).toBe(false);
  });
});
