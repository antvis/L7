import type { CameraState } from '../engine/camera';
import type { CameraProvider } from './camera-provider';
import { MapLibreCameraProvider } from './maplibre';
import { NullCameraProvider } from './null-provider';

/** 声明式底图配置。 */
export type MapConfig =
  | {
      type: 'maplibre';
      style: string | object;
      center?: [number, number];
      zoom?: number;
      bearing?: number;
      pitch?: number;
      maxZoom?: number;
      minZoom?: number;
    }
  /** 轴 A：高德配置面待定型 */
  | ({ type: 'gaode' } & Record<string, unknown>)
  | { type: 'none'; center?: [number, number]; zoom?: number };

const DEFAULT_CAMERA: CameraState = {
  longitude: 0,
  latitude: 0,
  zoom: 3,
  bearing: 0,
  pitch: 0,
};

export interface ResolvedBasemap {
  provider: CameraProvider;
  /** 真实底图实例（maplibre Map / AMap.Map）；无底图或自带 Provider 时为 null */
  instance: unknown;
  /** Map.destroy 是否负责销毁实例（工厂创建的为 true） */
  owns: boolean;
}

function isCameraProvider(value: unknown): value is CameraProvider {
  const v = value as CameraProvider | null;
  return (
    typeof v?.getCameraState === 'function' && typeof v?.onCameraChange === 'function'
  );
}

/** 底图解析：声明式配置 → 真实实例 + CameraProvider。 */
export async function resolveBasemap(
  container: HTMLElement,
  config?: MapConfig | CameraProvider,
): Promise<ResolvedBasemap> {
  if (!config) {
    return { provider: new NullCameraProvider(DEFAULT_CAMERA), instance: null, owns: false };
  }
  if (isCameraProvider(config)) {
    return { provider: config, instance: null, owns: false };
  }

  switch (config.type) {
    case 'maplibre': {
      // dynamic import 保持 optional peer 语义
      const { Map: MapLibreMap } = await import('maplibre-gl');
      type MapLibreOptions = ConstructorParameters<typeof MapLibreMap>[0];
      const instance = new MapLibreMap({
        container,
        style: config.style as MapLibreOptions['style'],
        center: config.center,
        zoom: config.zoom,
        bearing: config.bearing,
        pitch: config.pitch,
        maxZoom: config.maxZoom,
        minZoom: config.minZoom,
      });
      return { provider: new MapLibreCameraProvider(instance), instance, owns: true };
    }
    case 'none': {
      const camera: CameraState = {
        longitude: config.center?.[0] ?? DEFAULT_CAMERA.longitude,
        latitude: config.center?.[1] ?? DEFAULT_CAMERA.latitude,
        zoom: config.zoom ?? DEFAULT_CAMERA.zoom,
        bearing: 0,
        pitch: 0,
      };
      return { provider: new NullCameraProvider(camera), instance: null, owns: false };
    }
    case 'gaode':
      throw new Error('gaode 底图尚未实现（轴 A）');
  }
}
