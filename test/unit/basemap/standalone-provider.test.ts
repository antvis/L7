import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { StandaloneCameraProvider } from '../../../src/basemap/standalone-provider';
import { GlobeViewport, CartesianViewport, WebMercatorViewport, type RenderViewport } from '../../../src/engine';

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

  it('isolates the globe offset from camera inputs and snapshots', () => {
    const provider = new StandaloneCameraProvider(
      { longitude: 0, latitude: 0, zoom: 0, pitch: 0, bearing: 0 }, 'globe',
    );
    const input: [number, number] = [30, -20];
    const onChange = vi.fn();
    provider.onCameraChange(onChange);

    provider.setCameraState({ globeOffset: input });
    const snapshot = provider.getCameraState().globeOffset as [number, number];
    input[0] = 0;
    snapshot[1] = 0;

    expect(provider.getCameraState().globeOffset).toEqual([30, -20]);
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ globeOffset: [30, -20] }));
  });

  it.each([-1, 1])('切到 Mercator 时限制极区中心纬度（方向 %i）', (sign) => {
    const camera = { longitude: 120, latitude: sign * 90, zoom: 4, bearing: 20, pitch: 10 };
    const provider = new StandaloneCameraProvider(camera, 'globe');
    expect(provider.getCameraState().latitude).toBe(sign * 90);

    provider.setProjection('mercator');

    expect(provider.getCameraState()).toEqual({ ...camera, latitude: sign * 85.05112878 });
  });

  it('cartesian 平面坐标视图拒绝切换到地理投影', () => {
    const camera = { longitude: 200, latitude: 120, zoom: 0, bearing: 0, pitch: 0 };
    const provider = new StandaloneCameraProvider(camera, 'cartesian');
    const onChange = vi.fn();
    provider.onCameraChange(onChange);

    expect(() => provider.setProjection('globe')).toThrow('Cartesian views cannot switch to a geographic projection');
    expect(() => provider.flyTo({ zoom: 1 }, () => [800, 480, 1])).toThrow('flyTo requires a built-in geographic view');
    expect(provider.createViewport(800, 480, 1)).toBeInstanceOf(CartesianViewport);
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

  it('prepares a Mercator route and preloads an instant destination without interrupting the flight', async () => {
    const camera = { longitude: 0, latitude: 0, zoom: 2, bearing: 0, pitch: 0 };
    const provider = new StandaloneCameraProvider(camera, 'none');
    const getSize = () => [800, 480, 1] as const;
    const onChange = vi.fn();
    const prepare = vi.fn<(views: readonly RenderViewport[]) => void>();
    provider.onCameraChange(onChange);

    const flight = provider.flyTo({ longitude: 90, zoom: 6, duration: 64 }, getSize, prepare);
    expect(prepare).toHaveBeenCalledOnce();
    const [route] = prepare.mock.calls[0];
    expect(route.length).toBeGreaterThan(2);
    expect(route.every((view) => view instanceof WebMercatorViewport)).toBe(true);
    expect(route[0].zoom).toBe(camera.zoom);
    expect(route.at(-1)?.zoom).toBe(6);
    expect(provider.getCameraState()).toEqual(camera);
    expect(onChange).not.toHaveBeenCalled();

    vi.advanceTimersByTime(16);
    const inFlight = provider.getCameraState();
    expect(inFlight).not.toEqual(camera);
    prepare.mockClear();
    await expect(provider.flyTo({ projection: 'globe', zoom: 1, duration: 0, preloadOnly: true }, getSize, prepare)).resolves.toBe(true);
    expect(prepare).toHaveBeenCalledExactlyOnceWith([expect.any(GlobeViewport)]);
    expect(provider.getCameraState()).toEqual(inFlight);
    vi.advanceTimersByTime(64);
    await expect(flight).resolves.toBe(true);

    prepare.mockClear();
    await expect(provider.flyTo({ projection: 'globe', zoom: 1, duration: 0 }, getSize, prepare)).resolves.toBe(true);
    expect(prepare).not.toHaveBeenCalled();
    expect(provider.createViewport(...getSize())).toBeInstanceOf(GlobeViewport);
  });

  it('advances a globe-to-Mercator flight and publishes its final camera', async () => {
    const camera = { longitude: 0, latitude: 0, zoom: 2, bearing: 0, pitch: 0 };
    const provider = new StandaloneCameraProvider(camera, 'globe', false);
    const onChange = vi.fn();
    const prepare = vi.fn<(views: readonly RenderViewport[]) => void>();
    provider.onCameraChange(onChange);
    try {
      const flight = provider.flyTo({
        longitude: 190, latitude: 90, zoom: 8, pitch: 90, projection: 'mercator', duration: 64,
      }, () => [800, 480, 1], prepare);
      const [route] = prepare.mock.calls[0];
      expect(route[0]).toBeInstanceOf(GlobeViewport);
      expect(route.some((view) => view instanceof GlobeViewport && view.mercator)).toBe(true);
      expect(route.at(-1)).toBeInstanceOf(WebMercatorViewport);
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
});
