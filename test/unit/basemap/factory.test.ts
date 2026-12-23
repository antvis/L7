import { describe, it, expect, vi } from 'vitest';
import {
  isBasemapInstance,
  isGaodeInstance,
  isMapLibreInstance,
  resolveBasemap,
} from '../../../src/basemap/factory';
import { MapLibreCameraProvider } from '../../../src/basemap/maplibre';
import { StandaloneCameraProvider } from '../../../src/basemap/standalone-provider';
import { TencentCameraProvider } from '../../../src/basemap/tencent';
import { CartesianViewport, GlobeViewport, WebMercatorViewport } from '../../../src/engine';
import { maplibreLike } from '../fixtures/utils';
import { getBasemapContainer } from '../../../src/utils/basemap';
import type { GlobeLightingOptions, MapInput } from '../../../src/basemap';

// 高德形状：旋转是 getRotation 而非 getBearing，事件为 mapmove 系
const amapLike = () => ({
  getCenter: () => ({ lng: 0, lat: 0 }),
  getZoom: () => 3,
  getPitch: () => 0,
  getRotation: () => 0,
  getContainer: () => ({} as HTMLElement),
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
    const mapbox = { ...maplibreLike(), getTilt: () => 0 };
    const resolved = await resolveBasemap({} as HTMLElement, mapbox);

    expect(resolved.instance).toBe(mapbox);
    expect(resolved.provider).toBeInstanceOf(MapLibreCameraProvider);
  });

  it('高德形状通过（getRotation 判别）', () => {
    expect(isBasemapInstance(amapLike())).toBe(true);
    expect(isGaodeInstance(amapLike())).toBe(true);
    expect(isMapLibreInstance(amapLike())).toBe(false);
  });

  it('识别腾讯实例并使用腾讯相机适配器', async () => {
    const tencent = {
      ...amapLike(),
      projectToContainer: () => null,
      setCenter: vi.fn(),
      setZoom: vi.fn(),
      setRotation: vi.fn(),
      setPitch: vi.fn(),
    };

    expect(isBasemapInstance(tencent)).toBe(true);
    const { instance, provider } = await resolveBasemap({} as HTMLElement, tencent);
    expect(instance).toBe(tencent);
    expect(provider).toBeInstanceOf(TencentCameraProvider);
    provider.destroy?.();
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

describe('独立无底图视图', () => {
  it('空配置启动默认相机，拒绝未知类型或无效工厂结果', async () => {
    const container = {} as HTMLElement;
    const { provider, instance } = await resolveBasemap(container);
    expect(instance).toBeNull();
    expect(provider.createViewport!(400, 300, 1)).toBeInstanceOf(WebMercatorViewport);
    await expect(resolveBasemap(container, (() => ({})) as never)).rejects.toThrow('Basemap factory must return a supported basemap instance');
    await expect(resolveBasemap(container, { type: 'unknown' } as never)).rejects.toThrow('Invalid map input');
    await expect(resolveBasemap(container, { type: 'simple' } as never)).rejects.toThrow('Invalid map input');
  });

  it('configures a local camera and clamps the center to maxBounds', async () => {
    const { provider } = await resolveBasemap({} as HTMLElement, {
      type: 'cartesian', center: [-300, 250], metersPerUnit: 0.02,
      maxBounds: [[-200, -150], [350, 200]],
    });

    expect(provider.getCameraState()).toMatchObject({ longitude: -200, latitude: 200, zoom: 0 });
    expect(provider.createViewport!(800, 600, 2)).toMatchObject({
      projection: 'cartesian', metersPerUnit: 0.02, unitsPerMeter: 50,
    });
    provider.setCameraState!({ longitude: 500, latitude: -500, zoom: -3 });
    expect(provider.getCameraState()).toMatchObject({ longitude: 350, latitude: -150, zoom: -3 });
  });

  it.each([0, -1, NaN, Infinity])('rejects an invalid metersPerUnit value %s', async (metersPerUnit) => {
    await expect(resolveBasemap({} as HTMLElement, { type: 'cartesian', metersPerUnit }))
      .rejects.toThrow('metersPerUnit');
  });

  it('fits Cartesian clipping to the scene at nonzero pitch and bearing', async () => {
    const { provider } = await resolveBasemap({} as HTMLElement, {
      type: 'cartesian', center: [150, -220], pitch: 65, bearing: 30, metersPerUnit: 0.01,
    });
    expect(provider).toBeInstanceOf(StandaloneCameraProvider);
    (provider as StandaloneCameraProvider).setDepthBounds([[0, 0, -2], [80, 120, 3]]);
    const viewport = provider.createViewport!(400, 300, 1) as CartesianViewport;
    const depths = [0, 80].flatMap((x) => [0, 120].flatMap((y) => [-200, 300].map((z) =>
      viewport.viewProjectionMatrix.transformAsPoint([x, y, z])[2],
    )));
    expect(Math.min(...depths)).toBeGreaterThan(-1);
    expect(Math.min(...depths)).toBeLessThan(-0.9);
    expect(Math.max(...depths)).toBeGreaterThan(0.9);
    expect(Math.max(...depths)).toBeLessThan(1);
    const xy: [number, number] = [30, 70];
    const [x, y] = viewport.unproject(viewport.project(xy));
    expect(x).toBeCloseTo(xy[0]);
    expect(y).toBeCloseTo(xy[1]);
  });

  it('rejects unordered Cartesian depth bounds', async () => {
    const { provider } = await resolveBasemap({} as HTMLElement, { type: 'cartesian' });
    expect(() => (provider as StandaloneCameraProvider).setDepthBounds([[0, 0, 3], [1, 1, 2]]))
      .toThrow('Clipping bounds');
  });

  it('globe 仅创建 L7 相机，默认缩放级别为 0', async () => {
    const { instance, ownsProvider, provider } = await resolveBasemap({} as HTMLElement, {
      type: 'globe', center: [120, 30],
    });

    expect(instance).toBeNull();
    expect(ownsProvider).toBe(true);
    expect(provider).toBeInstanceOf(StandaloneCameraProvider);
    expect(provider.getCameraState()).toEqual({
      longitude: 120, latitude: 30, zoom: 0, bearing: 0, pitch: 0,
    });
    const viewport = provider.createViewport!(1600, 960, 2) as GlobeViewport;
    expect(viewport).toBeInstanceOf(GlobeViewport);
    const [x, y] = viewport.project([120, 30]);
    expect(x).toBeCloseTo(800);
    expect(y).toBeCloseTo(480);
    expect(viewport.projectDepth([120, 30])).toBeLessThan(1);
    expect(viewport.projectDepth([-60, -30])).toBeGreaterThan(1);
  });

  it('applies the configured globe offset in CSS pixels', async () => {
    const { provider } = await resolveBasemap({} as HTMLElement, {
      type: 'globe', center: [120, 30], globeOffset: [30, -20],
    });

    expect(provider.getCameraState().globeOffset).toEqual([30, -20]);
    const viewport = provider.createViewport!(800, 600, 2) as GlobeViewport;
    expect(viewport.centerPixel[0]).toBeCloseTo(460);
    expect(viewport.centerPixel[1]).toBeCloseTo(260);
  });

  it('globe 配置透传光照，非球面视图忽略光照', async () => {
    const lighting: GlobeLightingOptions = { sun: [90, 0], ambient: 0.1, softness: 0.2 };
    const globe = await resolveBasemap({} as HTMLElement, { type: 'globe', lighting });
    expect(globe.lighting).toEqual(lighting);
    expect(globe.lighting).toBe(lighting);

    const none = await resolveBasemap(
      {} as HTMLElement,
      { type: 'none', lighting } as unknown as MapInput,
    );
    expect(none.lighting).toBeUndefined();

    const cartesian = await resolveBasemap(
      {} as HTMLElement,
      { type: 'cartesian', lighting } as unknown as MapInput,
    );
    expect(cartesian.lighting).toBeUndefined();
  });
});

describe('统一相机', () => {
  it('转发 MapLibre 相机设置', async () => {
    const basemap = { ...maplibreLike(), jumpTo: vi.fn() };
    const { provider } = await resolveBasemap({} as HTMLElement, basemap);

    provider.setCameraState?.({ longitude: 120, latitude: 30, zoom: 8 });

    expect(basemap.jumpTo).toHaveBeenCalledWith({ center: [120, 30], zoom: 8, bearing: 0, pitch: 0 });
  });

  it('转发高德相机设置并保留 zoom 级差', async () => {
    const basemap = { ...amapLike(), setZoomAndCenter: vi.fn(), setRotation: vi.fn() };
    const { provider } = await resolveBasemap({} as HTMLElement, basemap);

    provider.setCameraState?.({ longitude: 120, latitude: 30, zoom: 8, bearing: 15 });

    expect(basemap.setZoomAndCenter).toHaveBeenCalledWith(9, [120, 30], true);
    expect(basemap.setRotation).toHaveBeenCalledWith(15, true);
  });

  it('高德分别验证移动、旋转和倾斜能力，并转发有效倾角', async () => {
    const on = vi.fn();
    const off = vi.fn();
    const setPitch = vi.fn();
    const { provider } = await resolveBasemap({} as HTMLElement, { ...amapLike(), on, off, setPitch });
    const listener = vi.fn();
    provider.onCameraChange(listener);
    on.mock.calls[0][1]();
    expect(listener).toHaveBeenCalledOnce();
    provider.offCameraChange(listener);
    on.mock.calls[0][1]();
    expect(listener).toHaveBeenCalledOnce();
    provider.setCameraState?.({ pitch: 20 });
    expect(setPitch).toHaveBeenCalledWith(20, true);
    expect(() => provider.setCameraState?.({ latitude: 20 })).toThrow('Basemap does not support camera updates');
    expect(() => provider.setCameraState?.({ bearing: 20 })).toThrow('Basemap does not support camera updates');
    const readOnly = await resolveBasemap({} as HTMLElement, amapLike());
    expect(() => readOnly.provider.setCameraState?.({ pitch: 20 })).toThrow('Basemap does not support camera updates');
    provider.destroy?.();
    expect(off.mock.calls).toEqual(on.mock.calls);
  });

  it('同步百度相机并禁用程序化设置的动画', async () => {
    const { getCenter, getZoom } = amapLike();
    const getContainer = () => ({
      ownerDocument: { defaultView: { BMapGL: { Point: function (lng: number, lat: number) { return { lng, lat }; } } } },
    }) as unknown as HTMLElement;
    const basemap = {
      getContainer, getCenter, getZoom,
      getHeading: () => -15,
      getTilt: () => 20,
      setCenter: vi.fn(), setZoom: vi.fn(), setHeading: vi.fn(), setTilt: vi.fn(),
      addEventListener: vi.fn(), removeEventListener: vi.fn(),
    };
    const { provider } = await resolveBasemap({} as HTMLElement, () => basemap);
    const onChange = vi.fn();
    provider.onCameraChange(onChange);
    const update = basemap.addEventListener.mock.calls.find(([event]) => event === 'update')![1];
    update();

    expect(onChange).toHaveBeenCalledWith({ longitude: 0, latitude: 0, zoom: 1.25, bearing: 15, pitch: 20 });
    provider.setCameraState?.({ zoom: 8, bearing: 30 });
    expect(basemap.setZoom).toHaveBeenCalledWith(9.75, { noAnimation: true });
    expect(basemap.setHeading).toHaveBeenCalledWith(330, { noAnimation: true });
    provider.setCameraState?.({ longitude: 120, pitch: 35 });
    provider.setCameraState?.({ latitude: 30 });
    expect(basemap.setCenter.mock.calls).toEqual([
      [{ lng: 120, lat: 0 }, { noAnimation: true }],
      [{ lng: 0, lat: 30 }, { noAnimation: true }],
    ]);
    expect(basemap.setTilt).toHaveBeenCalledWith(35, { noAnimation: true });
    expect(provider.createViewport!(800, 480, 2).zoom).toBe(1.25);
    provider.offCameraChange(onChange);
    update();
    expect(onChange).toHaveBeenCalledOnce();
    provider.destroy?.();
    expect(basemap.removeEventListener.mock.calls).toEqual(basemap.addEventListener.mock.calls);
  });

  it('使用腾讯相机的旋转方向和事件', async () => {
    const basemap = {
      ...amapLike(),
      getRotation: () => 345,
      getContainer: () => ({
        ownerDocument: { defaultView: { TMap: { LatLng: function (lat: number, lng: number) { return { lng, lat }; } } } },
      }) as unknown as HTMLElement,
      projectToContainer: vi.fn(),
      setCenter: vi.fn(), setZoom: vi.fn(), setRotation: vi.fn(), setPitch: vi.fn(),
      on: vi.fn(), off: vi.fn(),
    };
    const { provider } = await resolveBasemap({} as HTMLElement, basemap);

    expect(provider.getCameraState()).toMatchObject({ zoom: 2, bearing: 15 });
    expect(basemap.on).toHaveBeenCalledWith('pan', expect.any(Function));
    provider.setCameraState?.({ zoom: 8, bearing: 30 });
    expect(basemap.setZoom).toHaveBeenCalledWith(9);
    expect(basemap.setRotation).toHaveBeenCalledWith(330);
    provider.setCameraState?.({ longitude: 120, pitch: 35 });
    provider.setCameraState?.({ latitude: 30 });
    expect(basemap.setCenter.mock.calls).toEqual([[{ lng: 120, lat: 0 }], [{ lng: 0, lat: 30 }]]);
    expect(basemap.setPitch).toHaveBeenCalledWith(35);
    expect(provider.createViewport!(800, 480, 2).zoom).toBe(2);
    const listener = vi.fn();
    provider.onCameraChange(listener);
    basemap.on.mock.calls[0][1]();
    expect(listener).toHaveBeenCalledWith(expect.objectContaining({ bearing: 15 }));
    provider.offCameraChange(listener);
    basemap.on.mock.calls[0][1]();
    expect(listener).toHaveBeenCalledOnce();
    provider.destroy?.();
    expect(basemap.off.mock.calls).toEqual(basemap.on.mock.calls);
  });

  it('同步 Google Maps 并移除 SDK 事件订阅', async () => {
    const remove = vi.fn();
    const setMap = vi.fn();
    const projection = {
      fromContainerPixelToLatLng: ({ x }: { x: number }) => ({
        lng: () => 121 + (x - 400) * 360 / (512 * 2 ** 7.5),
        lat: () => 31,
      }),
    };
    const overlay = {
      setMap,
      getProjection: vi.fn<() => typeof projection | undefined>(() => projection),
    };
    const container = {
      ownerDocument: { defaultView: { google: { maps: {
        OverlayView: function () { return overlay; },
        Point: function (x: number, y: number) { return { x, y }; },
      } } } },
    } as unknown as HTMLElement;
    const basemap = {
      getDiv: () => container,
      getContainer: vi.fn(),
      getCenter: () => ({ lng: () => 120, lat: () => 30 }),
      getZoom: () => 9,
      getHeading: () => undefined,
      getTilt: () => undefined,
      moveCamera: vi.fn(),
      addListener: vi.fn<(event: string, callback: () => void) => { remove(): void }>(() => ({ remove })),
    };
    expect(getBasemapContainer(basemap)).toBe(container);
    expect(basemap.getContainer).not.toHaveBeenCalled();
    const { provider, instance } = await resolveBasemap({} as HTMLElement, async () => basemap);

    expect(instance).toBe(basemap);
    expect(provider.getCameraState()).toEqual({ longitude: 120, latitude: 30, zoom: 8, bearing: 0, pitch: 0 });
    const viewport = provider.createViewport!(1600, 960, 2);
    expect(viewport.zoom).toBeCloseTo(7.5);
    const [x, y] = viewport.project([121, 31]);
    expect(x).toBeCloseTo(800);
    expect(y).toBeCloseTo(480);
    provider.setCameraState?.({ latitude: 40, zoom: 10 });
    expect(basemap.moveCamera).toHaveBeenCalledWith({ center: { lng: 120, lat: 40 }, zoom: 11 });
    const listener = vi.fn();
    provider.onCameraChange(listener);
    basemap.addListener.mock.calls[0][1]();
    expect(listener).toHaveBeenCalledOnce();
    provider.offCameraChange(listener);
    basemap.addListener.mock.calls[0][1]();
    expect(listener).toHaveBeenCalledOnce();
    provider.setCameraState?.({ longitude: 130, bearing: 25, pitch: 10 });
    expect(basemap.moveCamera).toHaveBeenLastCalledWith({ center: { lng: 130, lat: 30 }, heading: 25, tilt: 10 });
    overlay.getProjection.mockReturnValueOnce(undefined);
    expect(provider.createViewport!(1600, 960, 2).zoom).toBe(8);
    await expect(resolveBasemap(container, { ...basemap, getZoom: () => undefined })).rejects.toThrow('Google Maps requires center and zoom');
    provider.destroy?.();
    expect(setMap.mock.calls).toEqual([[basemap], [null]]);
    expect(remove).toHaveBeenCalledTimes(basemap.addListener.mock.calls.length);
  });
});
