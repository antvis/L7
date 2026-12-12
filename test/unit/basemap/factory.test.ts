import { describe, it, expect, vi } from 'vitest';
import {
  isBasemapInstance,
  isGaodeInstance,
  isMapLibreInstance,
  resolveBasemap,
} from '../../../src/basemap/factory';
import { MapLibreCameraProvider } from '../../../src/basemap/maplibre';
import { StandaloneCameraProvider } from '../../../src/basemap/standalone-provider';
import { GlobeViewport, SimpleViewport, WebMercatorViewport } from '../../../src/engine';
import { projectionUniforms } from '../../../src/layer/utils/shader';
import { getBasemapContainer } from '../../../src/utils/basemap';

const maplibreLike = () => ({
  getCenter: () => ({ lng: 0, lat: 0 }),
  getZoom: () => 3,
  getBearing: () => 0,
  getPitch: () => 0,
  getContainer: () => ({} as HTMLElement),
  on: () => {},
  off: () => {},
});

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
    await expect(resolveBasemap(container, (() => ({})) as never)).rejects.toThrow('工厂返回值');
    await expect(resolveBasemap(container, { type: 'unknown' } as never)).rejects.toThrow('不支持的 map 输入');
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
    expect(provider.createViewport(800, 480, 1)).toBeInstanceOf(SimpleViewport);
    expect(provider.getCameraState()).toEqual(camera);
    expect(onChange).not.toHaveBeenCalled();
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
    expect(() => provider.setCameraState?.({ latitude: 20 })).toThrow('不支持设置相机');
    expect(() => provider.setCameraState?.({ bearing: 20 })).toThrow('不支持设置相机');
    const readOnly = await resolveBasemap({} as HTMLElement, amapLike());
    expect(() => readOnly.provider.setCameraState?.({ pitch: 20 })).toThrow('不支持设置相机');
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
    await expect(resolveBasemap(container, { ...basemap, getZoom: () => undefined })).rejects.toThrow('设置 center 和 zoom');
    provider.destroy?.();
    expect(setMap.mock.calls).toEqual([[basemap], [null]]);
    expect(remove).toHaveBeenCalledTimes(basemap.addListener.mock.calls.length);
  });
});
