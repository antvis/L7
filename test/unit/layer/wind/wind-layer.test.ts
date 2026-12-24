import { NullDevice } from '@luma.gl/core/test-utils';
import { Model } from '@luma.gl/engine';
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

const viewport = new WebMercatorViewport(
  { longitude: 116.5, latitude: 39.5, zoom: 5, bearing: 0, pitch: 0 },
  640,
  480,
);

describe('WindLayer', () => {
  it.each([
    { name: '默认读取 u/v 字段并通过 context 请求重绘', data, frames: 1 },
    { name: '空数据不请求重绘', data: tableFromGeoJSON({ type: 'FeatureCollection', features: [] }), frames: 0 },
  ])('$name', ({ data, frames }) => {
    const device = new NullDevice({});
    const layer = new WindLayer(data);
    const invalidate = vi.fn();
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

  it.each([
    { name: '有风时移动', u: 4, speedFactor: 10000, moves: true },
    { name: '静风时重新播种', u: 0, speedFactor: 10000, moves: false },
    { name: '移出风场时重新播种', u: 4, speedFactor: 1e8, moves: false },
  ])('$name', async ({ u, speedFactor, moves }) => {
    const device = new NullDevice({});
    const layer = new WindLayer(data, { u, v: 0, speedFactor, particleCount: 1 });
    const pass = device.beginRenderPass({});
    const createBuffer = vi.spyOn(device, 'createBuffer');
    const clock = vi.spyOn(performance, 'now').mockReturnValue(100);
    const invalidate = vi.fn();
    try {
      layer.build({ device, viewport, invalidate });
      const position = createBuffer.mock.results[0].value;
      const opacity = createBuffer.mock.results[1].value;
      const read = async (buffer: typeof position) => Array.from(new Float32Array((await buffer.readAsync()).buffer));
      const start = await read(position);
      layer.draw(pass, viewport);
      expect(await read(position)).toEqual(start);

      clock.mockReturnValue(150);
      layer.draw(pass, viewport);
      const next = await read(position);
      if (moves) {
        expect(next[0]).toBeGreaterThan(start[0]);
        expect(next[1]).toBe(start[1]);
        expect((await read(opacity))[0]).toBeGreaterThan(0);
        expect(next).toHaveLength(2);
      } else {
        expect(next).not.toEqual(start);
        expect(await read(opacity)).toEqual([0]);
      }
      expect(layer.pick()).toBeNull();
      layer.destroy();
      invalidate.mockClear();
      layer.draw(pass, viewport);
      expect(invalidate).not.toHaveBeenCalled();
    } finally {
      clock.mockRestore();
      pass.end();
      layer.destroy();
      device.destroy();
    }
  });

  it('在固定视口交替累积帧缓冲，移动相机时清除残影', () => {
    const device = new NullDevice({});
    const layer = new WindLayer(data, { particleCount: 1 });
    const drawModel = vi.spyOn(Model.prototype, 'draw');
    const beginPass = vi.spyOn(device, 'beginRenderPass');
    const mainPass = device.beginRenderPass({});
    const moved = new WebMercatorViewport(
      { longitude: 116.6, latitude: 39.5, zoom: 5, bearing: 0, pitch: 0 }, 640, 480,
    );
    try {
      layer.build({ device, viewport, invalidate: vi.fn() });
      layer.draw(mainPass, viewport);
      layer.draw(mainPass, viewport);
      layer.draw(mainPass, moved);

      const frames = beginPass.mock.calls.slice(1).map(([props]) => props?.framebuffer);
      expect(frames).toHaveLength(3);
      expect(frames[0]).toBeTruthy();
      expect(frames[1]).toBeTruthy();
      expect(frames[1]).not.toBe(frames[0]);
      expect(frames[2]).toBe(frames[0]);
      expect(drawModel.mock.contexts.filter((model) => model instanceof Model && model.id === 'wind-layer-fade')).toHaveLength(1);
    } finally {
      mainPass.end();
      layer.destroy();
      device.destroy();
      drawModel.mockRestore();
    }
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
