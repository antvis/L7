import { describe, expect, it, vi } from 'vitest';
import { StandaloneCameraProvider } from '../../../src/basemap/standalone-provider';
import { GlobeViewport, CartesianViewport, WebMercatorViewport } from '../../../src/engine';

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

  it('cartesian 平面坐标视图拒绝切换到地理投影', () => {
    const camera = { longitude: 200, latitude: 120, zoom: 0, bearing: 0, pitch: 0 };
    const provider = new StandaloneCameraProvider(camera, 'cartesian');
    const onChange = vi.fn();
    provider.onCameraChange(onChange);

    expect(() => provider.setProjection('globe')).toThrow(/平面 XY 坐标/);
    expect(provider.createViewport(800, 480, 1)).toBeInstanceOf(CartesianViewport);
    expect(provider.getCameraState()).toEqual(camera);
    expect(onChange).not.toHaveBeenCalled();
  });
});
