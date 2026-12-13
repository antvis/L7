import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { StandaloneCameraProvider } from '../../../src/basemap/standalone-provider';
import { GlobeViewport, SimpleViewport, WebMercatorViewport } from '../../../src/engine';

describe('StandaloneCameraProvider', () => {
  it('在 globe 和 Mercator 间往返时保留相机，并只在投影变化时通知', () => {
    const camera = { longitude: 120, latitude: 30, zoom: 4, bearing: 20, pitch: 10 };
    const provider = new StandaloneCameraProvider(camera, 'globe');
    const onChange = vi.fn();
    provider.onCameraChange(onChange);

    provider.setProjection('globe');
    expect(onChange).not.toHaveBeenCalled();

    provider.setProjection('mercator');
    expect(provider.createViewport(800, 480, 1)).toBeInstanceOf(WebMercatorViewport);
    expect(provider.getCameraState()).toEqual(camera);

    provider.setProjection('globe');
    expect(provider.createViewport(800, 480, 1)).toBeInstanceOf(GlobeViewport);
    expect(provider.getCameraState()).toEqual(camera);
    expect(onChange.mock.calls).toEqual([[camera], [camera]]);
  });

  it.each([-1, 1])('切到 Mercator 时限制极区中心纬度（方向 %i）', (sign) => {
    const camera = { longitude: 120, latitude: sign * 90, zoom: 4, bearing: 20, pitch: 10 };
    const provider = new StandaloneCameraProvider(camera, 'globe');
    expect(provider.getCameraState().latitude).toBe(sign * 90);

    provider.setProjection('mercator');

    expect(provider.getCameraState()).toEqual({ ...camera, latitude: sign * 85.05112878 });
  });

  it('simple 平面坐标视图拒绝切换到地理投影', () => {
    const camera = { longitude: 200, latitude: 120, zoom: 0, bearing: 0, pitch: 0 };
    const provider = new StandaloneCameraProvider(camera, 'simple');
    const onChange = vi.fn();
    provider.onCameraChange(onChange);

    expect(() => provider.setProjection('globe')).toThrow(/平面 XY 坐标/);
    expect(() => provider.flyTo({ zoom: 1 }, () => [800, 480, 1])).toThrow(/仅支持 L7 内置经纬度视图/);
    expect(provider.createViewport(800, 480, 1)).toBeInstanceOf(SimpleViewport);
    expect(provider.getCameraState()).toEqual(camera);
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe('StandaloneCameraProvider flight', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['performance', 'setTimeout', 'clearTimeout'] });
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) =>
      setTimeout(() => callback(performance.now()), 16));
    vi.stubGlobal('cancelAnimationFrame', clearTimeout);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it('advances a globe-to-Mercator flight and publishes its final camera', async () => {
    const camera = { longitude: 0, latitude: 0, zoom: 2, bearing: 0, pitch: 0 };
    const provider = new StandaloneCameraProvider(camera, 'globe', false);
    const onChange = vi.fn();
    provider.onCameraChange(onChange);
    try {
      const flight = provider.flyTo({
        longitude: 190, latitude: 90, zoom: 8, pitch: 90, projection: 'mercator', duration: 64,
      }, () => [800, 480, 1]);
      vi.advanceTimersByTime(16);
      expect(provider.createViewport(800, 480, 1)).toBeInstanceOf(GlobeViewport);
      expect(onChange).toHaveBeenCalledOnce();
      expect(provider.getCameraState()).not.toEqual(camera);

      vi.advanceTimersByTime(64);
      await expect(flight).resolves.toBe(true);
      expect(provider.createViewport(800, 480, 1)).toBeInstanceOf(WebMercatorViewport);
      expect(provider.getCameraState()).toEqual({
        longitude: 180, latitude: 85.05112878, zoom: 8, bearing: 0, pitch: 85,
      });
    } finally {
      provider.destroy();
    }
  });

  it('interrupts camera flight when the caller sets a new camera', async () => {
    const camera = { longitude: 0, latitude: 0, zoom: 2, bearing: 0, pitch: 0 };
    const provider = new StandaloneCameraProvider(camera, 'none');
    const onChange = vi.fn();
    provider.onCameraChange(onChange);
    try {
      const flight = provider.flyTo({ zoom: 10, duration: 64 }, () => [800, 480, 1]);
      vi.advanceTimersByTime(16);
      expect(provider.createViewport(800, 480, 1)).toBeInstanceOf(WebMercatorViewport);
      provider.setCameraState({ zoom: 4 });
      await expect(flight).resolves.toBe(false);
      onChange.mockClear();
      vi.advanceTimersByTime(64);
      expect(onChange).not.toHaveBeenCalled();
      expect(provider.getCameraState()).toEqual({ ...camera, zoom: 4 });

      await expect(provider.flyTo({ projection: 'globe', duration: 0 }, () => [800, 480, 1])).resolves.toBe(true);
      expect(provider.createViewport(800, 480, 1)).toBeInstanceOf(GlobeViewport);
    } finally {
      provider.destroy();
    }
  });

  it.each([0.25, 0.75])('round-trips visible coordinates during projection blending (%s)', (weight) => {
    const camera = { longitude: 20, latitude: 30, zoom: 4, bearing: 12, pitch: 5 };
    const mercator = new WebMercatorViewport(camera, 800, 480, 1);
    const view = new GlobeViewport(camera, 800, 480, 1, mercator, weight, true);
    const coordinate: [number, number] = [20.5, 29.5];
    const projected = view.project(coordinate);
    const recovered = view.unproject(projected);

    expect(recovered[0]).toBeCloseTo(coordinate[0], 3);
    expect(recovered[1]).toBeCloseTo(coordinate[1], 3);
    expect(view.unproject([-1e8, -1e8])).toEqual([NaN, NaN]);
  });
});
