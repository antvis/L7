import { describe, it, expect, vi } from 'vitest';
import { NullDevice } from '@luma.gl/core/test-utils';
import { PolygonLayer } from '../../../../src/layer/polygon/polygon-layer';
import { tableFromGeoJSON } from '../../../../src/source/geojson';
import { CartesianViewport, GlobeViewport, WebMercatorViewport } from '../../../../src/engine';
import { GaodeViewport } from '../../../../src/basemap/gaode-viewport';
import type { Viewport } from '../../../../src/engine/camera';

vi.mock('../../../../src/layer/utils', async (importOriginal) => ({
  ...await importOriginal<typeof import('../../../../src/layer/utils')>(),
  loadImage: async () => ({ width: 2, height: 2, data: new Uint8Array(16) }),
}));

// 单位视口：经纬度数值即像素值
const identityViewport: Viewport = {
  width: 100,
  height: 100,
  dpr: 1,
  project: (lngLat) => [lngLat[0], lngLat[1]],
  unproject: (pixel) => [pixel[0], pixel[1]],
};

const square = (x: number, y: number, w: number): [number, number][] => [
  [x, y],
  [x + w, y],
  [x + w, y + w],
  [x, y + w],
  [x, y],
];

describe('PolygonLayer', () => {
  const data = tableFromGeoJSON({
    type: 'FeatureCollection',
    features: [
      { type: 'Feature', geometry: { type: 'Polygon', coordinates: [square(0, 0, 10)] } },
      { type: 'Feature', geometry: { type: 'Polygon', coordinates: [square(50, 50, 10)] } },
    ],
  });

  it('点在多边形内命中', () => {
    const layer = new PolygonLayer(data);
    expect(layer.pick([5, 5], identityViewport)).toBe(0);
    expect(layer.pick([55, 55], identityViewport)).toBe(1);
  });

  it('点在多边形外未命中', () => {
    const layer = new PolygonLayer(data);
    expect(layer.pick([20, 5], identityViewport)).toBeNull();
  });

  it('使用业务 ID 隐藏和恢复要素，保持行号', () => {
    const layer = new PolygonLayer(data, { featureId: (_, index) => `feature-${index}` });
    expect(layer.getFeatureId(0)).toBe('feature-0');
    expect(layer.hasStableFeatureId('feature-0')).toBe(true);
    expect(layer.hasStableFeatureId(0)).toBe(false);
    layer.setFeatureStates(new Map([['feature-0', { visible: false }]]));
    expect(layer.pick([5, 5], identityViewport)).toBeNull();
    expect(layer.pick([55, 55], identityViewport)).toBe(1);
    layer.setFeatureStates(new Map([['feature-0', null]]));
    expect(layer.pick([5, 5], identityViewport)).toBe(0);
  });

  it('洞内不命中（偶奇规则）', () => {
    const withHole = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [
        { type: 'Feature', geometry: { type: 'Polygon', coordinates: [square(0, 0, 10), square(2, 2, 4)] } },
      ],
    });
    const layer = new PolygonLayer(withHole);
    expect(layer.pick([5, 1], identityViewport)).toBe(0); // 环带
    expect(layer.pick([4, 4], identityViewport)).toBeNull(); // 洞内
  });

  it('MultiPolygon 可构造并拾取', () => {
    const multi = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          geometry: { type: 'MultiPolygon', coordinates: [[square(0, 0, 10)], [square(50, 50, 10)]] },
        },
      ],
    });
    const layer = new PolygonLayer(multi);
    expect(layer.pick([5, 5], identityViewport)).toBe(0);
    expect(layer.pick([55, 55], identityViewport)).toBe(0);
  });

  it('提供 elevation 时自动开启 3D 挤出', () => {
    const layer = new PolygonLayer(data, { elevation: 80 });
    expect(layer).toMatchObject({ extruded: true, elevations: Float32Array.of(80, 80) });
  });

  it('重叠挤出面优先拾取近处，隐藏或移动视口后更新命中', async () => {
    const overlapping = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [
        { geometry: { type: 'Polygon', coordinates: [square(0, 0, 10)] }, properties: { height: 80 } },
        { geometry: { type: 'Polygon', coordinates: [square(0, 0, 10)] }, properties: { height: 20 } },
      ],
    });
    const device = new NullDevice({});
    const camera = { longitude: 0, latitude: 0, zoom: 0, pitch: 0, bearing: 0 };
    const viewport = new CartesianViewport(camera, 100, 100, 1);
    const moved = new CartesianViewport({ ...camera, longitude: 20 }, 100, 100, 1);
    const layer = new PolygonLayer(overlapping, { elevation: { field: 'height' } });

    try {
      await layer.build({ device, viewport, invalidate: vi.fn() });
      const pixel = viewport.project([4, 5]);
      expect(layer.pickDepth(pixel, viewport)).toMatchObject({ featureIndex: 0 });
      layer.setFeatureStates(new Map([[0, { visible: false }]]));
      expect(layer.pick(pixel, viewport)).toBe(1);
      expect(layer.pick(pixel, moved)).toBeNull();
      expect(layer.pick(moved.project([4, 5]), moved)).toBe(1);
    } finally {
      layer.destroy();
      device.destroy();
    }
    expect(layer.pickDepth(viewport.project([4, 5]), viewport)).toBeUndefined();
  });

  it('为纹理填充和描边构建模型，隐藏要素时填充和描边都不可拾取', async () => {
    const device = new NullDevice({});
    const invalidate = vi.fn();
    const layer = new PolygonLayer(data, {
      fillPatternUrl: 'test.png', stroke: '#336699', strokeWidth: 6,
    });

    try {
      await layer.build({ device, viewport: identityViewport, invalidate });
      expect(layer.pick([5, 5], identityViewport)).toBe(0);
      expect(layer.pick([11, 5], identityViewport)).toBe(0);

      layer.setFeatureStates(new Map([[0, { visible: false }]]));
      expect(layer.pick([5, 5], identityViewport)).toBeNull();
      expect(layer.pick([11, 5], identityViewport)).toBeNull();
      expect(layer.pick([55, 55], identityViewport)).toBe(1);

      layer.setFeatureStates(new Map([[0, null]]));
      expect(layer.pick([11, 5], identityViewport)).toBe(0);
      expect(invalidate).toHaveBeenCalled();
    } finally {
      layer.destroy();
      device.destroy();
    }
  });

  it('包围盒预裁剪在倾斜旋转、经度环绕、球面跨日界线与不可逆视口下拾取一致', () => {
    const layer = new PolygonLayer(tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [
        { type: 'Feature', geometry: { type: 'Polygon', coordinates: [square(120, 30, 0.2)] } },
        { type: 'Feature', geometry: { type: 'Polygon', coordinates: [square(120.05, 30.05, 0.2)] } },
        { type: 'Feature', geometry: { type: 'Polygon', coordinates: [square(179, 10, 2)] } },
        { type: 'Feature', geometry: { type: 'Polygon', coordinates: [[[175, -5], [-175, -5], [-175, 5], [175, 5], [175, -5]]] } },
      ],
    }));

    const rotated = new WebMercatorViewport({ longitude: 120.1, latitude: 30.1, zoom: 11, bearing: 35, pitch: 0 }, 800, 600, 2);
    expect(layer.pick(rotated.project([120.02, 30.02]), rotated)).toBe(0);
    expect(layer.pick(rotated.project([120.1, 30.1]), rotated)).toBe(1);
    expect(layer.pick(rotated.project([121, 31]), rotated)).toBeNull();

    const pitched = new WebMercatorViewport({ longitude: 120.1, latitude: 30.1, zoom: 11, bearing: 35, pitch: 55 }, 800, 600, 2);
    expect(layer.pick(pitched.project([120.02, 30.02]), pitched)).toBe(0);
    expect(layer.pick(pitched.project([120.1, 30.1]), pitched)).toBe(1);
    expect(layer.pick(pitched.project([121, 31]), pitched)).toBeNull();

    const steepLayer = new PolygonLayer(tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [
        { type: 'Feature', geometry: { type: 'Polygon', coordinates: [[[-20, -70], [20, -70], [20, 70], [-20, 70], [-20, -70]]] } },
      ],
    }));
    const steep = new WebMercatorViewport({ longitude: 0, latitude: 0, zoom: 4, bearing: 0, pitch: 65 }, 800, 600, 1);
    expect(steepLayer.pick([265, 5], steep)).toBe(0);

    const wrapped = new WebMercatorViewport({ longitude: -179.5, latitude: 11, zoom: 5, bearing: 0, pitch: 0 }, 800, 600, 1, true);
    expect(layer.pick(wrapped.project([-179.5, 11]), wrapped)).toBe(2);
    const unwrapped = new WebMercatorViewport({ longitude: -179.5, latitude: 11, zoom: 5, bearing: 0, pitch: 0 }, 800, 600, 1, false);
    expect(layer.pick(unwrapped.project([-179.5, 11]), unwrapped)).toBeNull();

    const globe = new GlobeViewport({ longitude: 180, latitude: 0, zoom: 1, bearing: 0, pitch: 0 }, 400, 400, 1);
    expect(layer.pick(globe.project([179, 0]), globe)).toBe(3);
    expect(layer.pick(globe.project([-179, 0]), globe)).toBe(3);
    expect(layer.pick([2, 2], globe)).toBeNull();

    const nonInvertible: Viewport = { ...identityViewport, unproject: () => [NaN, NaN] };
    expect(new PolygonLayer(data).pick([5, 5], nonInvertible)).toBe(0);

    const nonlinear: Viewport = {
      ...identityViewport,
      project: ([x, y]) => [x, y + x * x / 2],
      unproject: ([x, y]) => [x, y - x * x / 2],
    };
    expect(new PolygonLayer(data).pick([5, 30], nonlinear)).toBe(0);

    const gaode = new GaodeViewport(
      { containerToLngLat: () => ({ lng: 0, lat: 0 }) },
      { longitude: 120.1, latitude: 30.1, zoom: 11, bearing: 0, pitch: 0 },
      800, 600, 1,
    );
    expect(layer.pick(gaode.project([120.02, 30.02]), gaode)).toBe(0);
  });
});
