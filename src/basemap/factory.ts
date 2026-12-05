import type { CameraState } from '../engine';
import type { CameraProvider } from './camera-provider';
import { MapLibreCameraProvider, type MapLibreInstance } from './maplibre';
import { GaodeCameraProvider, type GaodeInstance } from './gaode';
import { StandaloneCameraProvider } from './standalone-provider';

const DEFAULT_CAMERA: CameraState = {
  longitude: 0,
  latitude: 0,
  zoom: 3,
  bearing: 0,
  pitch: 0,
};

/**
 * 底图工厂：L7 把容器递给实例化过程（推荐形态）。
 * 允许返回 Promise 以覆盖高德等需异步加载 SDK 的场景。
 */
export type BasemapFactory = (
  container: HTMLElement,
) => BasemapInstance | Promise<BasemapInstance>;

/** 可拖动和缩放的无底图墨卡托视图。 */
export interface NoneBasemap {
  type: 'none';
  center?: [number, number];
  zoom?: number;
  bearing?: number;
  pitch?: number;
  /** 默认投影到最近的世界副本。关闭后保留固定世界，几何应在日期变更线处拆分。 */
  wrapLongitude?: boolean;
}

/** L7 内置视图。simple 使用平面坐标，globe 使用经纬度。 */
export type StandaloneBasemap = NoneBasemap | (Omit<NoneBasemap, 'type' | 'wrapLongitude'> & {
  type: 'simple' | 'globe';
});

/** 受支持的外置底图实例：maplibre 形状（含 mapbox-gl 同族）或高德形状。 */
export type BasemapInstance = MapLibreInstance | GaodeInstance;

/** Map 的 map 字段输入。 */
export type MapInput = BasemapFactory | BasemapInstance | CameraProvider | StandaloneBasemap;

export interface ResolvedBasemap {
  provider: CameraProvider;
  /** 外置底图实例；无底图或自带 Provider 时为 null */
  instance: unknown;
  /** provider 是否由 L7 创建（destroy 时一并销毁） */
  ownsProvider: boolean;
}

/** maplibre 形状的完整方法面（与 MapLibreInstance 声明一致，适配器全部消费项）。 */
const MAPLIBRE_METHODS = [
  'getCenter',
  'getZoom',
  'getBearing',
  'getPitch',
  'getContainer',
  'on',
  'off',
] as const;

/** 高德形状的完整方法面（旋转为 getRotation，事件为 mapmove 系）。 */
const GAODE_METHODS = [
  'getCenter',
  'getZoom',
  'getRotation',
  'getPitch',
  'getContainer',
  'on',
  'off',
] as const;

function hasMethods(value: unknown, methods: readonly string[]): boolean {
  if (typeof value !== 'object' || value === null) return false;
  const v = value as Record<string, unknown>;
  return methods.every((m) => typeof v[m] === 'function');
}

export function isMapLibreInstance(value: unknown): value is MapLibreInstance {
  return hasMethods(value, MAPLIBRE_METHODS);
}

export function isGaodeInstance(value: unknown): value is GaodeInstance {
  return hasMethods(value, GAODE_METHODS);
}

/** 受支持的底图实例（maplibre 形状或高德形状），完整方法面校验——构造期拒绝而非运行期静默半坏。 */
export function isBasemapInstance(value: unknown): value is BasemapInstance {
  return isMapLibreInstance(value) || isGaodeInstance(value);
}

function isCameraProvider(value: unknown): value is CameraProvider {
  const v = value as CameraProvider | null;
  return (
    typeof v?.getCameraState === 'function' && typeof v?.onCameraChange === 'function'
  );
}

/** 包装底图实例：按形状分发给对应 Provider。 */
function wrapInstance(instance: BasemapInstance): ResolvedBasemap {
  if (isMapLibreInstance(instance)) {
    return { provider: new MapLibreCameraProvider(instance), instance, ownsProvider: true };
  }
  return { provider: new GaodeCameraProvider(instance), instance, ownsProvider: true };
}

/** 底图解析：L7 不实例化底图 SDK——工厂由用户提供，实例归用户所有。 */
export async function resolveBasemap(
  container: HTMLElement,
  map?: MapInput,
): Promise<ResolvedBasemap> {
  if (!map) {
    return {
      provider: new StandaloneCameraProvider(DEFAULT_CAMERA, 'none'),
      instance: null,
      ownsProvider: true,
    };
  }
  if (isCameraProvider(map)) {
    return { provider: map, instance: null, ownsProvider: false };
  }
  if (isBasemapInstance(map)) {
    return wrapInstance(map);
  }
  if (typeof map === 'function') {
    const instance = await map(container);
    if (!isBasemapInstance(instance)) {
      throw new Error('[l7] 底图工厂返回值不是受支持的底图实例（maplibre 形状或高德形状）');
    }
    return wrapInstance(instance);
  }
  if (map.type === 'none' || map.type === 'simple' || map.type === 'globe') {
    return {
      provider: new StandaloneCameraProvider({
        longitude: map.center?.[0] ?? DEFAULT_CAMERA.longitude,
        latitude: map.center?.[1] ?? DEFAULT_CAMERA.latitude,
        zoom: map.zoom ?? (map.type === 'none' ? DEFAULT_CAMERA.zoom : 0),
        bearing: map.bearing ?? 0,
        pitch: map.pitch ?? 0,
      }, map.type, map.type === 'none' ? map.wrapLongitude : undefined),
      instance: null,
      ownsProvider: true,
    };
  }
  throw new Error(
    "[l7] 不支持的 map 输入：需为底图工厂、底图实例、CameraProvider 或 none / simple / globe 配置",
  );
}
