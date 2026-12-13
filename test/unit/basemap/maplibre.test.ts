import { describe, expect, it } from 'vitest';
import { MapLibreCameraProvider } from '../../../src/basemap/maplibre';
import { projectionUniforms } from '../../../src/layer/utils/shader';
import { maplibreLike } from '../fixtures/utils';

describe('MapLibreCameraProvider', () => {
  it('MapLibre 关闭世界副本时保留跨日期变更线的两端', () => {
    const basemap = { ...maplibreLike(), getCenter: () => ({ lng: 15, lat: 0 }) };
    const wrapped = new MapLibreCameraProvider(basemap).createViewport(800, 480, 1);
    const singleWorld = new MapLibreCameraProvider({ ...basemap, getRenderWorldCopies: () => false })
      .createViewport(800, 480, 1);

    expect(wrapped.project([-179, 0])[0]).toBeGreaterThan(400);
    expect(singleWorld.project([-179, 0])[0]).toBeLessThan(400);
  });

  it.each([
    { demo: 'MultiLineString', lng: -93, lat: 40, zoom: 3.3, seam: 87 },
    { demo: 'MultiPolygon', lng: 126, lat: 0, zoom: 3.5, seam: -54 },
  ])('MapLibre 关闭世界副本时 $demo 的短边不会横跨地图', ({ lng, lat, zoom, seam }) => {
    const basemap = {
      ...maplibreLike(),
      getCenter: () => ({ lng, lat }),
      getZoom: () => zoom,
    };
    const wrapped = new MapLibreCameraProvider(basemap).createViewport(800, 480, 1);
    const singleWorld = new MapLibreCameraProvider({ ...basemap, getRenderWorldCopies: () => false })
      .createViewport(800, 480, 1);

    const left: [number, number] = [seam - 1, lat];
    const right: [number, number] = [seam + 1, lat];
    expect(Math.abs(wrapped.project(right)[0] - wrapped.project(left)[0])).toBeGreaterThan(800);
    expect(singleWorld.project(right)[0] - singleWorld.project(left)[0])
      .toBeCloseTo(singleWorld.worldSize * 2 / 360);
    expect(projectionUniforms(wrapped).u_wrap_longitude).toBe(true);
    expect(projectionUniforms(singleWorld).u_wrap_longitude).toBe(false);
  });
});
