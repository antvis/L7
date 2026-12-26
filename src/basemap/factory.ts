import type { CameraState } from '../engine';
import type { ColorValue } from '../layer/utils/attributes';
import { assert } from '../utils/assert';
import {
  isBaiduInstance,
  isBasemapInstance,
  isGoogleInstance,
  isMapLibreInstance,
  isTencentInstance,
  isTiandituInstance,
} from '../utils/basemap';
import type { CameraProvider } from './camera-provider';
import { MapLibreCameraProvider, type MapLibreInstance } from './maplibre';
import { GaodeCameraProvider, type GaodeInstance } from './gaode';
import { BaiduCameraProvider, type BaiduInstance } from './baidu';
import { TencentCameraProvider, type TencentInstance } from './tencent';
import { TiandituCameraProvider, type TiandituInstance } from './tianditu';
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
 * Basemap factory: L7 hands the container to the instantiation process (recommended form).
 * Returning a Promise is allowed to cover SDKs that load asynchronously, such as AMap.
 */
export type BasemapFactory = (
  container: HTMLElement,
) => BasemapInstance | Promise<BasemapInstance>;

/** Gesture options for L7 standalone views. Gestures default to on; cooperative gestures default to off. */
export interface StandaloneInteractionOptions {
  interactive?: boolean;
  /** Pan by mouse and touch drag. */
  dragPan?: boolean;
  dragRotate?: boolean;
  boxZoom?: boolean;
  keyboard?: boolean;
  scrollZoom?: boolean;
  /** Zoom by mouse double-click and touch double-tap. */
  doubleClickZoom?: boolean;
  touchZoomRotate?: boolean;
  /** Tilt with two-finger touch. Requires three fingers in cooperative mode. */
  touchPitch?: boolean;
  cooperativeGestures?: boolean;
}

/** Draggable and zoomable basemap-free Mercator view. */
export interface NoneBasemap extends StandaloneInteractionOptions {
  type: 'none';
  center?: [number, number];
  zoom?: number;
  bearing?: number;
  pitch?: number;
  /** Canvas background color, exported with PNG. Defaults to transparent. */
  backgroundColor?: ColorValue;
  /** Projects to the nearest world copy by default. When disabled, the world stays fixed and geometry should be split at the antimeridian. */
  wrapLongitude?: boolean;
}

type LocalViewOptions = Omit<NoneBasemap, 'type' | 'wrapLongitude' | 'backgroundColor'>;

/** Orthographic view using local [x, y] coordinates. */
export interface CartesianBasemap extends LocalViewOptions {
  type: 'cartesian';
  /** Allowed range of the camera center, ordered as [minXY, maxXY]. */
  maxBounds?: [[number, number], [number, number]];
  /** Meters per world unit. Defaults to local units when omitted. */
  metersPerUnit?: number;
}

export interface GlobeAtmosphereOptions {
  /** Glow color at the globe edge. Defaults to #76b8ff. */
  color?: ColorValue;
  /** Glow width as a fraction of the on-screen globe radius. Defaults to 0.04. */
  thickness?: number;
  /** Glow opacity at the sphere edge. Defaults to 0.65. */
  opacity?: number;
}

/** Spherical lighting options: day/night shading driven by the sun's subsolar point. */
export interface GlobeLightingOptions {
  /** Sun subsolar point [longitude, latitude]. */
  sun: [number, number];
  /** Ambient light intensity on the night side, 0–1. Defaults to 0.06. */
  ambient?: number;
  /** Half-width of the terminator transition (in normal dot-product space). Defaults to 0.12. */
  softness?: number;
}

/** L7 built-in views. */
export type StandaloneBasemap = NoneBasemap | CartesianBasemap | (LocalViewOptions & {
  type: 'globe';
  globeOffset?: CameraState['globeOffset'];
  atmosphere?: boolean | GlobeAtmosphereOptions;
  /** Spherical lighting: day/night shading driven by the sun's subsolar point. */
  lighting?: GlobeLightingOptions;
});

/** Supported external basemap SDK instances. */
export type BasemapInstance = MapLibreInstance | GaodeInstance | BaiduInstance | TencentInstance | GoogleInstance | TiandituInstance;

/** Input for the Map's map field. */
export type MapInput = BasemapFactory | BasemapInstance | CameraProvider | StandaloneBasemap;

export interface ResolvedBasemap {
  provider: CameraProvider;
  overlayZIndex?: number;
  mountOverlay?(canvas: HTMLCanvasElement): void;
  backgroundColor?: ColorValue;
  /** External basemap instance; null when there is no basemap or a custom Provider is supplied */
  instance: unknown;
  /** Whether the provider was created by L7 (destroyed together on destroy) */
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

/** Wraps a basemap instance: dispatches to the matching provider by shape. */
function wrapInstance(instance: BasemapInstance): ResolvedBasemap {
  if (isTiandituInstance(instance)) {
    // The SDK's map pane uses z-index 400, below its controls.
    const provider = new TiandituCameraProvider(instance);
    return {
      provider, instance, ownsProvider: true, overlayZIndex: 401,
      mountOverlay: (canvas) => provider.mountOverlay(canvas),
    };
  }
  let provider: CameraProvider;
  if (isGoogleInstance(instance)) provider = new GoogleCameraProvider(instance);
  else if (isBaiduInstance(instance)) provider = new BaiduCameraProvider(instance);
  else if (isTencentInstance(instance)) provider = new TencentCameraProvider(instance);
  else if (isMapLibreInstance(instance)) provider = new MapLibreCameraProvider(instance);
  else provider = new GaodeCameraProvider(instance);
  return { provider, instance, ownsProvider: true };
}

/** Basemap resolution: L7 never instantiates basemap SDKs — the factory is user-supplied and the instance is owned by the user. */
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
