import { NullDevice } from '@luma.gl/core/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { GlobeViewport } from '../../../../src/engine';
import type { Viewport } from '../../../../src/engine/camera';
import { elevateArcPath, scaleArcPath } from '../../../../src/layer/utils/geodesic';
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

  it('uses the requested arc height between each pair of waypoints', () => {
    const path = elevateArcPath([[170, 10], [-170, 10], [-165, 15]], 2000);
    const elevations = path.map((position) => position[2] ?? 0);

    expect(elevations.filter((height) => height === 0)).toHaveLength(3);
    expect(elevations.filter((height) => height === 2000)).toHaveLength(2);
    expect(path[8][0]).toBeCloseTo(180);
    expect(path.at(-1)).toEqual([-165, 15]);
  });

  it('matches deck.gl v9.4 distances and sampled profiles at equal endpoint heights', () => {
    const short = scaleArcPath([[0, 0], [2, 0]], 1);
    const long = scaleArcPath([[0, 0], [20, 0]], 1);
    const dateLine = scaleArcPath([[170, 0], [-170, 0]], 1);
    const fraction = 13 / 49;
    const t = fraction ** 2 * (3 - 2 * fraction);
    const distance = 20 * Math.PI / 180 * 6_370_972;
    const expectedHeight = distance * Math.sqrt(t * (1 - t));

    expect(long).toHaveLength(50);
    expect(long[13][0]).toBeCloseTo(20 * t);
    expect(long[13][2]).toBeCloseTo(expectedHeight);
    expect(short[13][2]).toBeCloseTo(expectedHeight / 10);
    expect(dateLine[13][2]).toBeCloseTo(expectedHeight);
    expect(dateLine[13][0]).toBeCloseTo(170 + 20 * t);
    expect(dateLine[36][0]).toBeCloseTo(-170 - 20 * t);
  });

  it('matches deck.gl at unequal heights in both directions and interpolates linearly at zero scale', () => {
    const low: [number, number, number] = [0, 0, 400];
    const high: [number, number, number] = [0.01, 0, 1600];
    const ascending = scaleArcPath([low, high], 0.8);
    const descending = scaleArcPath([high, low], 0.8);
    const fraction = 19 / 49;
    const t = fraction ** 2 * (3 - 2 * fraction);
    const dh = 0.8 * 0.01 * Math.PI / 180 * 6_370_972;
    const expected = 400 + dh * Math.sqrt(t * (1 + (1200 / dh) ** 2 - t));

    expect(ascending[0]).toEqual(low);
    expect(ascending.at(-1)).toEqual(high);
    expect(ascending[19][2]).toBeCloseTo(expected);
    expect(descending[30][2]).toBeCloseTo(expected);
    expect(scaleArcPath([low, high], 0)[19][2]).toBeCloseTo(400 + 1200 * t);
  });

  it('keeps mixed 2D and 3D GeoJSON waypoints and resolves arcHeightScale per feature', () => {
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
    const layer = new ArcLayer(routes, { arcHeightScale: { field: 'scale' } });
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
    const layer = new ArcLayer(data, { arcHeight: 2000, strokeLinejoin: 'bevel' });
    const createBuffer = vi.spyOn(device, 'createBuffer');
    const positions = elevateArcPath([[10, 10], [90, 10]], 2000);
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
