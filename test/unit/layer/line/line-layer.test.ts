import { Buffer } from '@luma.gl/core';
import { NullDevice } from '@luma.gl/core/test-utils';
import { describe, it, expect, vi } from 'vitest';
import { CartesianViewport, GlobeViewport, WebMercatorViewport } from '../../../../src/engine';
import { createLayer, type LineLayerSpec } from '../../../../src/layer/factory';
import { LineLayer } from '../../../../src/layer/line/line-layer';
import { tableFromGeoJSON } from '../../../../src/source/geojson';
import type { Viewport } from '../../../../src/engine/camera';

// 单位视口：经纬度数值即像素值
const identityViewport: Viewport = {
  width: 100,
  height: 100,
  dpr: 1,
  project: (lngLat) => [lngLat[0], lngLat[1]],
  unproject: (pixel) => [pixel[0], pixel[1]],
};

const lineString = tableFromGeoJSON({
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      geometry: {
        type: 'LineString',
        coordinates: [
          [10, 10],
          [90, 10],
        ],
      },
    },
  ],
});

const multiLineString = tableFromGeoJSON({
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      geometry: {
        type: 'MultiLineString',
        coordinates: [
          [
            [10, 80],
            [90, 80],
          ],
        ],
      },
    },
  ],
});

function bufferData(options: unknown): ArrayBuffer | ArrayBufferView | undefined {
  if (options instanceof ArrayBuffer || ArrayBuffer.isView(options)) return options;
  if (typeof options === 'object' && options !== null && 'data' in options) {
    const data = (options as { data?: unknown }).data;
    if (data instanceof ArrayBuffer || ArrayBuffer.isView(data)) return data;
  }
  return undefined;
}

describe('LineLayer', () => {
  it('resamples a straight line when switching to globe and restores its flat geometry', () => {
    const device = new NullDevice({});
    const camera = { longitude: 50, latitude: 10, zoom: 1, bearing: 0, pitch: 0 };
    const flat = new WebMercatorViewport(camera, 400, 300, 1);
    const globe = new GlobeViewport(camera, 400, 300, 1);
    const layer = new LineLayer(lineString, { strokeLinejoin: 'round', strokeLinecap: 'round' });
    const buffers = vi.spyOn(device, 'createBuffer');
    const pass = device.beginRenderPass({});
    try {
      layer.build({ device, viewport: flat, invalidate: vi.fn() });
      const lengths = () => buffers.mock.calls.map(([options]) =>
        typeof options === 'number' ? options : bufferData(options)?.byteLength);
      const flatLengths = lengths();
      expect(layer.pick(flat.project([50, 10]), flat)).toBe(0);

      buffers.mockClear();
      layer.draw(pass, globe);
      expect(Math.max(...lengths().filter((length) => length !== undefined))).toBeGreaterThan(
        Math.max(...flatLengths.filter((length) => length !== undefined)),
      );
      expect(layer.pick(globe.project([50, 10]), globe)).toBe(0);
      buffers.mockClear();
      layer.draw(pass, globe);
      expect(buffers).not.toHaveBeenCalled();

      layer.draw(pass, flat);
      expect(lengths()).toEqual(flatLengths);
    } finally {
      pass.end();
      layer.destroy();
      device.destroy();
    }
  });

  it.each([0, 300_000])('picks a great-circle path at its midpoint elevation (%s meters)', (elevation) => {
    const viewport = new GlobeViewport({ longitude: 12, latitude: 55, zoom: 2, bearing: 0, pitch: 0 }, 800, 600, 1);
    const route = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [{ geometry: { type: 'LineString', coordinates: [[-30, 45, elevation], [30, 45, elevation]] } }],
    });
    const layer = new LineLayer(route, { curve: 'great-circle', strokeWidth: 4, pickable: true });
    const latitude = Math.atan(Math.tan(Math.PI / 4) / Math.cos(Math.PI / 6)) * 180 / Math.PI;
    expect(layer.pick(viewport.project([0, latitude], elevation), viewport)).toBe(0);
    expect(layer.pick(viewport.project([0, 45], elevation), viewport)).toBeNull();
  });

  it('restarts the stroke gradient on each subpath and uses local 3D distance', () => {
    const device = new NullDevice({});
    const viewport = new CartesianViewport({ longitude: 0, latitude: 0, zoom: 0, bearing: 0, pitch: 0 }, 400, 300, 1, 2);
    const data = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [{ geometry: { type: 'MultiLineString', coordinates: [
        [[0, 0, 0], [10, 0, 0], [10, 0, 60]],
        [[0, 10], [40, 10]],
      ] } }],
    });
    const layer = new LineLayer(data, { stroke: '#f00', strokeEnd: '#00f' });
    const buffers = vi.spyOn(device, 'createBuffer');
    try {
      layer.build({ device, viewport, invalidate: vi.fn() });
      const attributes = buffers.mock.calls.map(([args]) => bufferData(args) ?? null);
      expect(attributes).toContainEqual(new Float32Array([0, 0.25, 0.25, 1, 0, 1]));

      const start = attributes.findIndex((attribute) => attribute instanceof Float32Array &&
        attribute.length === 12 && attribute[0] === 1 && attribute[1] === 0 && attribute[2] === 0 && attribute[3] === 1);
      const end = attributes.findIndex((attribute) => attribute instanceof Float32Array &&
        attribute.length === 12 && attribute[0] === 0 && attribute[1] === 0 && attribute[2] === 1 && attribute[3] === 1);
      const startWrite = vi.spyOn(buffers.mock.results[start].value, 'write');
      const endWrite = vi.spyOn(buffers.mock.results[end].value, 'write');
      layer.setFeatureHighlights(new Map([[0, { stroke: '#0f0' }]]));
      const green = new Float32Array([0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1]);
      expect(startWrite).toHaveBeenCalledWith(green, 0);
      expect(endWrite).toHaveBeenCalledWith(green, 0);
    } finally {
      layer.destroy();
      device.destroy();
    }
  });

  it('仅在启用动画时持续重绘', () => {
    const device = new NullDevice({});
    const viewport = new GlobeViewport({ longitude: 50, latitude: 10, zoom: 1, bearing: 0, pitch: 0 }, 400, 300, 1);
    const invalidate = vi.fn();
    const pass = device.beginRenderPass({});
    const animated = new LineLayer(lineString, { strokeAnimation: { duration: 4000 } });
    const still = new LineLayer(lineString);
    try {
      animated.build({ device, viewport, invalidate });
      still.build({ device, viewport, invalidate });
      still.draw(pass, viewport);
      expect(invalidate).not.toHaveBeenCalled();
      animated.draw(pass, viewport);
      expect(invalidate).toHaveBeenCalledOnce();
    } finally {
      pass.end();
      animated.destroy();
      still.destroy();
      device.destroy();
    }
  });

  it('拾取球面竖线时使用当前帧的高度倍率', () => {
    const device = new NullDevice({});
    const viewport = new GlobeViewport({ longitude: 0, latitude: 0, zoom: 0, bearing: 0, pitch: 0 }, 400, 300, 1);
    const data = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [{ geometry: { type: 'LineString', coordinates: [[35, 0, 0], [35, 0, 3_000_000]] } }],
    });
    const layer = new LineLayer(data, {
      strokeWidth: 4,
      strokeLinecap: 'round',
      transitions: { elevationScale: { from: 0, duration: 1000 } },
    });
    const now = vi.spyOn(performance, 'now').mockReturnValue(0);
    const pass = device.beginRenderPass({});
    const low = viewport.project([35, 0], 700_000);
    const high = viewport.project([35, 0], 2_500_000);
    try {
      layer.build({ device, viewport, invalidate: vi.fn() });
      layer.draw(pass, viewport);
      expect(layer.pick(low, viewport)).toBeNull();
      now.mockReturnValue(500);
      layer.draw(pass, viewport);
      expect(layer.pick(low, viewport)).toBe(0);
      expect(layer.pick(high, viewport)).toBeNull();
      now.mockReturnValue(1000);
      layer.draw(pass, viewport);
      expect(layer.pick(high, viewport)).toBe(0);
    } finally {
      now.mockRestore();
      pass.end();
      layer.destroy();
      device.destroy();
    }
  });

  it('LineString 可构造并拾取', () => {
    const layer = new LineLayer(lineString, { strokeWidth: 4 });
    expect(layer.pick([50, 12], identityViewport)).toBe(0);
    expect(layer.pick([50, 8], identityViewport)).toBe(0);
  });

  it('MultiLineString 可构造并拾取', () => {
    const layer = new LineLayer(multiLineString, { strokeWidth: 4 });
    expect(layer.pick([50, 78], identityViewport)).toBe(0);
  });

  it('超出容差未命中', () => {
    const layer = new LineLayer(lineString, { strokeWidth: 4 });
    expect(layer.pick([50, 30], identityViewport)).toBeNull();
  });

  it('线宽参与容差：粗线更易命中', () => {
    const thin = new LineLayer(lineString, { strokeWidth: 1 });
    const thick = new LineLayer(lineString, { strokeWidth: 20 });
    expect(thin.pick([50, 15], identityViewport)).toBeNull();
    expect(thick.pick([50, 15], identityViewport)).toBe(0);
  });

  it('visible: false 不参与渲染', () => {
    const layer = new LineLayer(lineString, { visible: false });
    expect(layer.visible).toBe(false);
  });

  it('虚线在折点延续，并在 MultiLineString 的下一条路径重置', () => {
    const data = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [{
        geometry: {
          type: 'MultiLineString',
          coordinates: [
            [[10, 10], [27, 10], [27, 10], [27, 30]],
            [[40, 40], [60, 40]],
          ],
        },
      }],
    });
    const layer = new LineLayer(data, { strokeDasharray: [5, 5], strokeWidth: 1.5 });
    expect(layer.pick([27, 12], identityViewport)).toBeNull();
    expect(layer.pick([27, 15], identityViewport)).toBe(0);
    expect(layer.pick([42, 40], identityViewport)).toBe(0);
    expect(layer.pick([47, 40], identityViewport)).toBeNull();
  });

  it('要求虚线的线段与间隔长度均为正有限值', () => {
    expect(() => new LineLayer(lineString, { strokeDasharray: [0, 5] })).toThrow(RangeError);
    expect(() => new LineLayer(lineString, { strokeDasharray: [5, Infinity] })).toThrow(RangeError);
  });

  const routes = {
    type: 'FeatureCollection',
    features: [
      { id: 'route', geometry: { type: 'LineString', coordinates: [[10, 20], [90, 20]] }, properties: { pattern: [4, 6] } },
      { id: 'route', geometry: { type: 'LineString', coordinates: [[10, 40], [90, 40]] }, properties: { pattern: null } },
      { id: 'other', geometry: { type: 'LineString', coordinates: [[10, 60], [90, 60]] }, properties: { pattern: [8, 2] } },
    ],
  } satisfies Extract<LineLayerSpec['data'], { type: 'FeatureCollection' }>;

  it('虚线字段映射经过 JSON 往返后仍逐要素取值，空值使用实线', async () => {
    const spec: LineLayerSpec = {
      id: 'routes', type: 'line', data: routes,
      strokeDasharray: { field: 'pattern', fallback: null },
    };
    const layer = await createLayer(JSON.parse(JSON.stringify(spec)) as LineLayerSpec);

    expect(layer.pick!([12, 20], identityViewport)).toBe(0);
    expect(layer.pick!([16, 20], identityViewport)).toBeNull();
    expect(layer.pick!([16, 40], identityViewport)).toBe(1);
    expect(layer.pick!([16, 60], identityViewport)).toBe(2);
    expect(layer.pick!([19, 60], identityViewport)).toBeNull();
  });

  it('虚线回调可按属性和行号在同一图层混合实线与不同虚线', () => {
    const layer = new LineLayer(tableFromGeoJSON(routes), {
      strokeDasharray: ({ properties }, index) => properties.pattern ? [4 + index * 2, 6 - index * 2] : null,
    });

    expect(layer.pick([16, 20], identityViewport)).toBeNull();
    expect(layer.pick([16, 40], identityViewport)).toBe(1);
    expect(layer.pick([16, 60], identityViewport)).toBe(2);
    expect(layer.pick([19, 60], identityViewport)).toBeNull();
  });

  it('隐藏和恢复同一业务 ID 的所有线要素，保留其他线的拾取', () => {
    const layer = new LineLayer(tableFromGeoJSON(routes));
    expect(layer.getFeatureId(1)).toBe('route');
    layer.setFeatureStates(new Map([['route', { visible: false }], ['missing', { visible: false }]]));

    expect(layer.pick([30, 20], identityViewport)).toBeNull();
    expect(layer.pick([30, 40], identityViewport)).toBeNull();
    expect(layer.pick([30, 60], identityViewport)).toBe(2);

    layer.setFeatureStates(new Map([['route', null]]));
    expect(layer.pick([30, 20], identityViewport)).toBe(0);
    expect(layer.pick([30, 40], identityViewport)).toBe(1);
  });

  it('相机缩放后更新虚线距离缓冲，相同视口的下一帧复用缓冲', () => {
    const device = new NullDevice({});
    const createBuffer = vi.spyOn(device, 'createBuffer');
    const layer = new LineLayer(lineString, { strokeDasharray: [4, 6] });
    const camera = { longitude: 50, latitude: 10, zoom: 0, bearing: 0, pitch: 0 };
    const viewport = new WebMercatorViewport(camera, 640, 480);
    const zoomed = new WebMercatorViewport({ ...camera, zoom: 1 }, 640, 480);

    try {
      layer.build({ device, viewport, invalidate: () => {} });
      const index = createBuffer.mock.calls.findIndex(([options]) =>
        'usage' in options && options.usage === (Buffer.VERTEX | Buffer.COPY_DST) &&
        options.data instanceof Float32Array && options.data.length === 2);
      expect(index).toBeGreaterThanOrEqual(0);
      const write = vi.spyOn(createBuffer.mock.results[index].value, 'write');
      const render = (view: WebMercatorViewport) => {
        const pass = device.beginRenderPass({});
        layer.draw(pass, view);
        pass.end();
      };

      render(viewport);
      expect(write).toHaveBeenCalledTimes(1);
      const distance = (write.mock.calls[0][0] as Float32Array)[1];
      render(new WebMercatorViewport(camera, 640, 480));
      expect(write).toHaveBeenCalledTimes(1);
      render(zoomed);
      expect(write).toHaveBeenCalledTimes(2);
      expect((write.mock.calls[1][0] as Float32Array)[1]).toBeCloseTo(distance * 2);
    } finally {
      layer.destroy();
      device.destroy();
    }
  });
});
