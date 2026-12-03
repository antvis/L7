import type { CameraState } from '../engine/camera';
import type { CameraProvider } from './camera-provider';
import { MapLibreCameraProvider, type MapLibreInstance } from './maplibre';
import { NullCameraProvider } from './null-provider';

const DEFAULT_CAMERA: CameraState = {
  longitude: 0,
  latitude: 0,
  zoom: 3,
  bearing: 0,
  pitch: 0,
};

/** 无底图裸跑配置（引擎自持恒定相机）。 */
export interface NoneBasemap {
  type: 'none';
  center?: [number, number];
  zoom?: number;
}

/** Map 的 map 字段输入：外置底图实例（用户自行实例化）/ CameraProvider / 裸跑配置。 */
export type MapInput = MapLibreInstance | CameraProvider | NoneBasemap;

export interface ResolvedBasemap {
  provider: CameraProvider;
  /** 外置底图实例（原样返回）；无底图或自带 Provider 时为 null */
  instance: unknown;
  /** 底图容器（从实例派生）；无底图时为 null（由 MapOptions.container 提供） */
  container: HTMLElement | null;
  /** provider 是否由 L7 创建（destroy 时一并销毁） */
  ownsProvider: boolean;
}

function isCameraProvider(value: unknown): value is CameraProvider {
  const v = value as CameraProvider | null;
  return (
    typeof v?.getCameraState === 'function' && typeof v?.onCameraChange === 'function'
  );
}

function isBasemapInstance(value: unknown): value is MapLibreInstance {
  const v = value as MapLibreInstance | null;
  return (
    typeof v?.getCenter === 'function' &&
    typeof v?.getZoom === 'function' &&
    typeof v?.getContainer === 'function'
  );
}

/** 底图解析：同步、零 SDK 依赖。L7 不实例化任何底图 SDK。 */
export function resolveBasemap(map?: MapInput): ResolvedBasemap {
  if (!map) {
    return {
      provider: new NullCameraProvider(DEFAULT_CAMERA),
      instance: null,
      container: null,
      ownsProvider: true,
    };
  }
  if (isCameraProvider(map)) {
    return { provider: map, instance: null, container: null, ownsProvider: false };
  }
  if (isBasemapInstance(map)) {
    // v0：底图实例按 maplibre 形状包装；高德（轴 A）以 GaodeCameraProvider/实例判别接入
    return {
      provider: new MapLibreCameraProvider(map),
      instance: map,
      container: map.getContainer(),
      ownsProvider: true,
    };
  }
  if (map.type === 'none') {
    return {
      provider: new NullCameraProvider({
        longitude: map.center?.[0] ?? DEFAULT_CAMERA.longitude,
        latitude: map.center?.[1] ?? DEFAULT_CAMERA.latitude,
        zoom: map.zoom ?? DEFAULT_CAMERA.zoom,
        bearing: 0,
        pitch: 0,
      }),
      instance: null,
      container: null,
      ownsProvider: true,
    };
  }
  throw new Error(
    "[l7] 不支持的 map 输入：需为底图实例、CameraProvider 或 { type: 'none' } 配置",
  );
}
