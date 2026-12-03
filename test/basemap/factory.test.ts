import { describe, it, expect } from 'vitest';
import { isBasemapInstance } from '../../src/basemap/factory';

const maplibreLike = () => ({
  getCenter: () => ({ lng: 0, lat: 0 }),
  getZoom: () => 3,
  getBearing: () => 0,
  getPitch: () => 0,
  getContainer: () => ({}),
  on: () => {},
  off: () => {},
});

// 高德形状：getCenter/getZoom/getPitch/getContainer/on/off 都有，但旋转是 getRotation 而非 getBearing
const amapLike = () => ({
  getCenter: () => ({ lng: 0, lat: 0 }),
  getZoom: () => 3,
  getPitch: () => 0,
  getRotation: () => 0,
  getContainer: () => ({}),
  on: () => {},
  off: () => {},
});

describe('isBasemapInstance', () => {
  it('maplibre 形状通过', () => {
    expect(isBasemapInstance(maplibreLike())).toBe(true);
  });

  it('高德形状（无 getBearing）不通过——构造期拒绝而非运行期静默半坏', () => {
    expect(isBasemapInstance(amapLike())).toBe(false);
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
