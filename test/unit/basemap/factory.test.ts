import { describe, it, expect } from 'vitest';
import {
  isBasemapInstance,
  isGaodeInstance,
  isMapLibreInstance,
  resolveBasemap,
} from '../../../src/basemap/factory';
import { MapLibreCameraProvider } from '../../../src/basemap/maplibre';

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
