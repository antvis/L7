import { describe, it, expect, vi } from 'vitest';
import {
  isBasemapInstance,
  isGaodeInstance,
  isMapLibreInstance,
  resolveBasemap,
} from '../../../src/basemap/factory';
import { MapLibreCameraProvider } from '../../../src/basemap/maplibre';
import { projectionUniforms } from '../../../src/layer/utils/shader';

const maplibreLike = () => ({
  getCenter: () => ({ lng: 0, lat: 0 }),
  getZoom: () => 3,
  getBearing: () => 0,
  getPitch: () => 0,
  getContainer: () => ({}),
  on: () => {},
  off: () => {},
});

// 高德形状：旋转是 getRotation 而非 getBearing，事件为 mapmove 系
const amapLike = () => ({
  getCenter: () => ({ lng: 0, lat: 0 }),
  getZoom: () => 3,
  getPitch: () => 0,
  getRotation: () => 0,
  getContainer: () => ({}),
  on: () => {},
  off: () => {},
});

describe('底图实例形状判别', () => {
  it('maplibre 形状通过', () => {
    expect(isBasemapInstance(maplibreLike())).toBe(true);
    expect(isMapLibreInstance(maplibreLike())).toBe(true);
    expect(isGaodeInstance(maplibreLike())).toBe(false);
  });

  it('Mapbox GL 同族实例复用 MapLibreCameraProvider', async () => {
    const mapbox = maplibreLike();
    const resolved = await resolveBasemap({} as HTMLElement, mapbox);

    expect(resolved.instance).toBe(mapbox);
    expect(resolved.provider).toBeInstanceOf(MapLibreCameraProvider);
  });

  it('高德形状通过（getRotation 判别）', () => {
    expect(isBasemapInstance(amapLike())).toBe(true);
    expect(isGaodeInstance(amapLike())).toBe(true);
    expect(isMapLibreInstance(amapLike())).toBe(false);
  });

  it('CameraProvider 形状不通过', () => {
    const provider = {
      getCameraState: () => ({}),
      onCameraChange: () => {},
      offCameraChange: () => {},
    };
    expect(isBasemapInstance(provider)).toBe(false);
  });

  it('null / undefined / 原始值不通过', () => {
    expect(isBasemapInstance(null)).toBe(false);
    expect(isBasemapInstance(undefined)).toBe(false);
    expect(isBasemapInstance('map')).toBe(false);
  });
});

describe('统一相机', () => {
  it('转发 MapLibre 相机设置', async () => {
    const basemap = { ...maplibreLike(), jumpTo: vi.fn() };
    const { provider } = await resolveBasemap({} as HTMLElement, basemap);

    provider.setCameraState?.({ longitude: 120, latitude: 30, zoom: 8 });

    expect(basemap.jumpTo).toHaveBeenCalledWith({ center: [120, 30], zoom: 8, bearing: 0, pitch: 0 });
  });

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

  it('转发高德相机设置并保留 zoom 级差', async () => {
    const basemap = { ...amapLike(), setZoomAndCenter: vi.fn(), setRotation: vi.fn() };
    const { provider } = await resolveBasemap({} as HTMLElement, basemap);

    provider.setCameraState?.({ longitude: 120, latitude: 30, zoom: 8, bearing: 15 });

    expect(basemap.setZoomAndCenter).toHaveBeenCalledWith(9, [120, 30], true);
    expect(basemap.setRotation).toHaveBeenCalledWith(15, true);
  });
});
