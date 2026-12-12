import { describe, it, expect, vi } from 'vitest';
import type { Device } from '@luma.gl/core';
import { NullDevice } from '@luma.gl/core/test-utils';
import { PolygonLayer } from '../../../../src/layer/polygon/polygon-layer';
import { tableFromGeoJSON } from '../../../../src/source/geojson';
import type { Viewport } from '../../../../src/engine/camera';
import { buildPolygonMesh, containsProjectedRing } from '../../../../src/layer/utils/polygon';
import { FeatureStyles } from '../../../../src/layer/utils/feature-styles';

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
    layer.setFeatureStates(new Map([['feature-0', { visible: false }]]));
    expect(layer.pick([5, 5], identityViewport)).toBeNull();
    expect(layer.pick([55, 55], identityViewport)).toBe(1);
    layer.setFeatureStates(new Map([['feature-0', null]]));
    expect(layer.pick([5, 5], identityViewport)).toBe(0);
  });

  it('仅写入覆盖颜色的缓冲范围，清除时恢复默认颜色', () => {
    const write = vi.fn((values: Float32Array, start: number) => ({ values: Array.from(values), start }));
    const createBuffer = vi.fn(() => ({ write }));
    const device = { createBuffer } as unknown as Device;
    const styles = new FeatureStyles(data, undefined, new Float32Array([1, 0, 0, 0.5, 0, 1, 0, 0.5]), 0.5);
    styles.build(device, new Uint32Array([0, 2, 3]));
    styles.set(new Map([[1, { fill: '#0000ff', visible: false }]]), 'fill');
    styles.set(new Map([[1, null]]), 'fill');
    expect(createBuffer).toHaveBeenCalledTimes(1);
    expect(write.mock.results.map(({ value }) => value)).toEqual([
      { values: [0, 0, 1, -1], start: 32 },
      { values: [0, 1, 0, 0.5], start: 32 },
    ]);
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

  it('挤出多边形生成顶面与四面侧墙', () => {
    const mesh = buildPolygonMesh([[[square(0, 0, 10)]]], [120], true);
    expect(mesh.positions).toHaveLength(30 * 3);
    expect(mesh.shades).toHaveLength(30);
    expect(Math.max(...mesh.positions.filter((_, index) => index % 3 === 2))).toBe(120);
  });

  it('未闭合环正确挤出，负高程保持在地面', () => {
    const ring = square(0, 0, 10).slice(0, -1);
    const elevated = buildPolygonMesh([[[ring]]], [12], true);
    const belowGround = buildPolygonMesh([[[ring]]], [-1], true);
    expect(elevated.positions).toHaveLength(30 * 3);
    expect(belowGround.positions).toHaveLength(6 * 3);
    expect(belowGround.positions.filter((_, index) => index % 3 === 2)).toEqual(new Float32Array(6));
  });

  it('球面环拾取使用经纬度，退化环不命中', () => {
    const globe = { ...identityViewport, projection: 'globe' } as const;
    expect(containsProjectedRing(square(0, 0, 10), [5, 5], globe)).toBe(true);
    expect(containsProjectedRing([[0, 0], [1, 1]], [0, 0], globe)).toBe(false);
  });

  it('提供 elevation 时自动开启 3D 挤出', () => {
    const layer = new PolygonLayer(data, { elevation: 80 });
    expect(layer).toMatchObject({ extruded: true, elevations: Float32Array.of(80, 80) });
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
});
