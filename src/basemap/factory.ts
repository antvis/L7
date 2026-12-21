import type { CameraState } from '../engine';
import type { ColorValue } from '../layer/utils/attributes';
import { assert } from '../utils/assert';
import {
  isBaiduInstance,
  isBasemapInstance,
  isGoogleInstance,
  isMapLibreInstance,
  isTencentInstance,
} from '../utils/basemap';
import type { CameraProvider } from './camera-provider';
import { MapLibreCameraProvider, type MapLibreInstance } from './maplibre';
import { GaodeCameraProvider, type GaodeInstance } from './gaode';
import { BaiduCameraProvider, type BaiduInstance } from './baidu';
import { TencentCameraProvider, type TencentInstance } from './tencent';
import { GoogleCameraProvider, type GoogleInstance } from './google';
import { StandaloneCameraProvider, type CameraLimits } from './standalone-provider';

export { isBasemapInstance, isGaodeInstance, isMapLibreInstance } from '../utils/basemap';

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

/** L7 独立视图手势选项。各项手势默认开启，协作手势默认关闭。 */
export interface StandaloneInteractionOptions {
  interactive?: boolean;
  /** 鼠标和触屏拖动平移。 */
  dragPan?: boolean;
  dragRotate?: boolean;
  boxZoom?: boolean;
  keyboard?: boolean;
  scrollZoom?: boolean;
  /** 鼠标双击和触屏双击缩放。 */
  doubleClickZoom?: boolean;
  touchZoomRotate?: boolean;
  /** 触屏双指倾斜。协作模式下需要三指。 */
  touchPitch?: boolean;
  cooperativeGestures?: boolean;
}

/** 可拖动和缩放的无底图墨卡托视图。 */
export interface NoneBasemap extends StandaloneInteractionOptions {
  type: 'none';
  center?: [number, number];
  zoom?: number;
  bearing?: number;
  pitch?: number;
  /** 画布背景色，会随 PNG 一同导出。默认透明。 */
  backgroundColor?: ColorValue;
  /** 默认投影到最近的世界副本。关闭后保留固定世界，几何应在日期变更线处拆分。 */
  wrapLongitude?: boolean;
}

type LocalViewOptions = Omit<NoneBasemap, 'type' | 'wrapLongitude' | 'backgroundColor'>;

/** 使用本地 [x, y] 坐标的正交视图。 */
export interface CartesianBasemap extends LocalViewOptions {
  type: 'cartesian';
  /** 相机中心的允许范围，按 [minXY, maxXY] 排列。 */
  maxBounds?: [[number, number], [number, number]];
  /** 一个世界单位对应的米数。省略时使用本地单位。 */
  metersPerUnit?: number;
}

export interface GlobeAtmosphereOptions {
  /** 地球边缘辉光颜色。默认 #76b8ff。 */
  color?: ColorValue;
  /** 辉光宽度占屏幕上球体半径的比例。默认 0.04。 */
  thickness?: number;
  /** 球体边缘处的辉光透明度。默认 0.65。 */
  opacity?: number;
}

/** 球面光照选项：太阳直射点驱动的昼夜明暗。 */
export interface GlobeLightingOptions {
  /** 太阳直射点 [经度, 纬度]。 */
  sun: [number, number];
  /** 夜半球环境光强度 0–1。默认 0.06。 */
  ambient?: number;
  /** 晨昏线过渡半宽（法线点积空间）。默认 0.12。 */
  softness?: number;
}

/** L7 内置视图。 */
export type StandaloneBasemap = NoneBasemap | CartesianBasemap | (LocalViewOptions & {
  type: 'globe';
  globeOffset?: CameraState['globeOffset'];
  atmosphere?: boolean | GlobeAtmosphereOptions;
  /** 球面光照：太阳直射点驱动的昼夜明暗。 */
  lighting?: GlobeLightingOptions;
});

/** 受支持的外置底图 SDK 实例。 */
export type BasemapInstance = MapLibreInstance | GaodeInstance | BaiduInstance | TencentInstance | GoogleInstance;

/** Map 的 map 字段输入。 */
export type MapInput = BasemapFactory | BasemapInstance | CameraProvider | StandaloneBasemap;

export interface ResolvedBasemap {
  provider: CameraProvider;
  backgroundColor?: ColorValue;
  /** 外置底图实例；无底图或自带 Provider 时为 null */
  instance: unknown;
  /** provider 是否由 L7 创建（destroy 时一并销毁） */
  ownsProvider: boolean;
  navigation?: StandaloneInteractionOptions;
  atmosphere?: GlobeAtmosphereOptions;
  lighting?: GlobeLightingOptions;
}

function isCameraProvider(value: unknown): value is CameraProvider {
  const v = value as CameraProvider | null;
  return (
    typeof v?.getCameraState === 'function' && typeof v?.onCameraChange === 'function'
  );
}

/** 包装底图实例：按形状分发给对应 Provider。 */
function wrapInstance(instance: BasemapInstance): ResolvedBasemap {
  let provider: CameraProvider;
  if (isGoogleInstance(instance)) provider = new GoogleCameraProvider(instance);
  else if (isBaiduInstance(instance)) provider = new BaiduCameraProvider(instance);
  else if (isTencentInstance(instance)) provider = new TencentCameraProvider(instance);
  else if (isMapLibreInstance(instance)) provider = new MapLibreCameraProvider(instance);
  else provider = new GaodeCameraProvider(instance);
  return { provider, instance, ownsProvider: true };
}

/** 底图解析：L7 不实例化底图 SDK——工厂由用户提供，实例归用户所有。 */
export async function resolveBasemap(
  container: HTMLElement,
  map?: MapInput,
  limits?: CameraLimits,
): Promise<ResolvedBasemap> {
  if (!map) {
    return {
      provider: new StandaloneCameraProvider(DEFAULT_CAMERA, 'none', undefined, undefined, limits),
      instance: null,
      ownsProvider: true,
      navigation: {},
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
    assert(isBasemapInstance(instance), 'Basemap factory must return a supported basemap instance');
    return wrapInstance(instance);
  }
  if (map.type === 'none' || map.type === 'cartesian' || map.type === 'globe') {
    return {
      provider: new StandaloneCameraProvider({
        longitude: map.center?.[0] ?? DEFAULT_CAMERA.longitude,
        latitude: map.center?.[1] ?? DEFAULT_CAMERA.latitude,
        zoom: map.zoom ?? (map.type === 'none' ? DEFAULT_CAMERA.zoom : 0),
        bearing: map.bearing ?? 0,
        pitch: map.pitch ?? 0,
        ...(map.type === 'globe' && map.globeOffset && { globeOffset: map.globeOffset }),
      }, map.type, map.type === 'none' ? map.wrapLongitude : undefined, map.type === 'cartesian' ? map : undefined, limits),
      backgroundColor: map.type === 'none' ? map.backgroundColor : undefined,
      atmosphere: map.type === 'globe' && map.atmosphere ? (map.atmosphere === true ? {} : map.atmosphere) : undefined,
      lighting: map.type === 'globe' ? map.lighting : undefined,
      instance: null,
      ownsProvider: true,
      navigation: map,
    };
  }
  assert(false, 'Invalid map input: expected a basemap factory, instance, CameraProvider, or none/cartesian/globe config');
}
