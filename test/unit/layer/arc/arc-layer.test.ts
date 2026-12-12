import { describe, expect, it } from 'vitest';
import type { Viewport } from '../../../../src/engine/camera';
import { elevateArcPath } from '../../../../src/layer/utils/geodesic';
import { ArcLayer } from '../../../../src/layer/arc/arc-layer';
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

  it('沿大圆路径拾取', () => {
    const layer = new ArcLayer(data, { strokeWidth: 4 });
    expect(layer.pick([50, 10], identityViewport)).toBe(0);
    expect(layer.pick([50, 1], identityViewport)).toBeNull();
  });
});
