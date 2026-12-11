import { setImmediate } from 'node:timers/promises';
import { NullDevice } from '@luma.gl/core/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { WebMercatorViewport } from '../../../../src/engine';
import { TerrainTileLayer } from '../../../../src/layer/terrain-tile';
import { loadImage } from '../../../../src/layer/utils';

vi.mock('../../../../src/layer/utils', async (importOriginal) => ({
  ...await importOriginal<typeof import('../../../../src/layer/utils')>(),
  loadImage: vi.fn(),
}));

describe('TerrainTileLayer', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
    vi.resetAllMocks();
  });

  it.each([false, true])('loads, draws and queries a Terrarium tile with imagery set to %s', async (withImagery) => {
    const device = new NullDevice({});
    const layer = new TerrainTileLayer({
      data: '/dem/{z}/{x}/{y}.png',
      image: withImagery ? '/imagery/{z}/{y}/{x}.png' : undefined,
      centerOnTerrain: true,
      maxZoom: 0,
    });
    const view = new WebMercatorViewport({ longitude: 7, latitude: 46, zoom: 1, bearing: 0, pitch: 30 }, 400, 300);
    const dem = { width: 2, height: 2, naturalWidth: 2, naturalHeight: 2 } as HTMLImageElement;
    const pixels = new Uint8ClampedArray([128, 42, 0, 255, 128, 42, 0, 255, 128, 42, 0, 255, 128, 42, 0, 255]);
    const canvasContext = {
      canvas: { width: 0, height: 0 },
      clearRect: vi.fn(),
      drawImage: vi.fn(),
      getImageData: vi.fn(() => ({ width: 2, height: 2, data: pixels })),
    };
    vi.mocked(loadImage).mockResolvedValue(dem);
    vi.stubGlobal('document', { createElement: () => ({ getContext: () => canvasContext }) });
    const requestFrame = vi.fn<typeof requestAnimationFrame>().mockReturnValue(1);
    vi.stubGlobal('requestAnimationFrame', requestFrame);
    vi.stubGlobal('cancelAnimationFrame', vi.fn());
    const invalidate = vi.fn();
    const pass = device.beginRenderPass({});
    try {
      layer.build({ device, viewport: view, invalidate });
      layer.draw(pass, view);
      expect(layer.queryElevation([7, 46])).toBeNull();
      await setImmediate();
      expect(vi.mocked(loadImage).mock.calls.map(([url]) => url)).toEqual(
        withImagery ? ['/dem/0/0/0.png', '/imagery/0/0/0.png'] : ['/dem/0/0/0.png'],
      );
      expect(canvasContext.drawImage).toHaveBeenCalledWith(dem, 0, 0);
      expect(invalidate).toHaveBeenCalled();
      layer.draw(pass, view);
      expect(requestFrame).toHaveBeenCalledOnce();
      requestFrame.mock.calls[0][0](0);
      layer.draw(pass, view);
      expect(layer.queryElevation([7, 46])).toBeCloseTo(42);
      expect(layer.queryElevation([367, 46])).toBeCloseTo(42);
      invalidate.mockClear();
      layer.setElevationScale(0);
      layer.draw(pass, view);
      layer.setElevationScale(0);
      expect(invalidate).toHaveBeenCalledOnce();
      expect(layer.queryElevation([7, 46])).toBeCloseTo(42);
      expect(layer.pick()).toBeNull();
    } finally {
      pass.end();
      layer.destroy();
      device.destroy();
    }
    expect(layer.queryElevation([7, 46])).toBeNull();
  });

  it('waits before retrying a failed tile and cancels the retry on destroy', async () => {
    vi.useFakeTimers();
    const device = new NullDevice({});
    const pass = device.beginRenderPass({});
    const view = new WebMercatorViewport({ longitude: 7, latitude: 46, zoom: 1, bearing: 0, pitch: 0 }, 400, 300);
    const layer = new TerrainTileLayer({ data: '/dem/{z}/{x}/{y}.png', maxZoom: 0 });
    const invalidate = vi.fn();
    vi.mocked(loadImage).mockRejectedValue(new Error('DEM unavailable'));
    try {
      layer.build({ device, viewport: view, invalidate });
      layer.draw(pass, view);
      await vi.advanceTimersByTimeAsync(4999);
      layer.draw(pass, view);
      expect(loadImage).toHaveBeenCalledOnce();
      invalidate.mockClear();
      await vi.advanceTimersByTimeAsync(1);
      expect(invalidate).toHaveBeenCalledOnce();
      layer.draw(pass, view);
      expect(loadImage).toHaveBeenCalledTimes(2);
      await vi.advanceTimersByTimeAsync(0);
      invalidate.mockClear();
    } finally {
      layer.destroy();
      pass.end();
      device.destroy();
    }
    await vi.advanceTimersByTimeAsync(5000);
    expect(invalidate).not.toHaveBeenCalled();
  });
});
