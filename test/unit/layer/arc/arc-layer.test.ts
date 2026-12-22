import { NullDevice } from '@luma.gl/core/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { GlobeViewport } from '../../../../src/engine';
import type { Viewport } from '../../../../src/engine/camera';
import { scaleArcPath } from '../../../../src/layer/utils/geodesic';
import { ArcLayer } from '../../../../src/layer/arc/arc-layer';
import { readLinePaths } from '../../../../src/layer/utils/geometry';
import { tableFromGeoJSON } from '../../../../src/source/geojson';

const identityViewport: Viewport = {
  width: 100,
  height: 100,
  dpr: 1,
  project: (lngLat) => [lngLat[0], lngLat[1]],
  unproject: (pixel) => [pixel[0], pixel[1]],
};

const data = tableFromGeoJSON({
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

describe('ArcLayer', () => {
  it('使用独立类名和默认 id', () => {
    const layer = new ArcLayer(data);
    expect(layer.id).toBe('arc-layer');
  });

  it('keeps mixed 2D and 3D GeoJSON waypoints and resolves arcHeight per feature', () => {
    const points: [[number, number], [number, number, number]] = [[0, 0], [0.1, 0, 100]];
    const routes = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [
        { geometry: { type: 'LineString', coordinates: points }, properties: { scale: 0.5 } },
        { geometry: { type: 'MultiLineString', coordinates: [points] }, properties: { scale: 1 } },
      ],
    });
    expect(readLinePaths(routes)).toEqual([
      [[[0, 0, 0], [0.1, 0, 100]]],
      [[[0, 0, 0], [0.1, 0, 100]]],
    ]);
    const layer = new ArcLayer(routes, { arcHeight: { field: 'scale' } });
    const viewport = {
      ...identityViewport,
      project: ([longitude]: [number, number], z = 0): [number, number] => [longitude * 1000, z / 100],
    };
    const lng = 0.05;
    expect(layer.pick(viewport.project([lng, 0], 2780), viewport)).toBe(0);
    expect(layer.pick(viewport.project([lng, 0], 5560), viewport)).toBe(1);
  });

  it('沿大圆路径拾取', () => {
    const layer = new ArcLayer(data, { strokeWidth: 4 });
    expect(layer.pick([50, 10], identityViewport)).toBe(0);
    expect(layer.pick([50, 1], identityViewport)).toBeNull();
  });

  it('uploads sampled endpoint and neighboring elevations to the arc model', () => {
    const device = new NullDevice({});
    const viewport = new GlobeViewport({ longitude: 50, latitude: 10, zoom: 1, bearing: 0, pitch: 0 }, 400, 300, 1);
    const layer = new ArcLayer(data, { arcHeight: 0.25, strokeLinejoin: 'bevel' });
    const createBuffer = vi.spyOn(device, 'createBuffer');
    // 0.25 可被 float32 精确表示：实现侧经 resolveFloats 量化后与这里的期望计算完全一致。
    const positions = scaleArcPath([[10, 10], [90, 10]], 0.25);
    const heights = positions.map((point) => point[2] ?? 0);
    const expected = Float32Array.from(heights.slice(0, -1).flatMap((height, i) =>
      [height, heights[i + 1], heights[i - 1] ?? height, heights[i + 2] ?? heights[i + 1]],
    ));

    try {
      layer.build({ device, viewport, invalidate: vi.fn() });
      expect(createBuffer).toHaveBeenCalledWith({ data: expected });
    } finally {
      layer.destroy();
      device.destroy();
    }
  });
});
