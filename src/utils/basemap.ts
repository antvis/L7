import type { BaiduInstance } from '../basemap/baidu';
import type { BasemapInstance } from '../basemap/factory';
import type { GaodeInstance } from '../basemap/gaode';
import type { GoogleInstance } from '../basemap/google';
import type { MapLibreInstance } from '../basemap/maplibre';
import type { TencentInstance } from '../basemap/tencent';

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

export function isBaiduInstance(value: unknown): value is BaiduInstance {
  return hasMethods(value, [
    'getContainer', 'getCenter', 'getZoom', 'getHeading', 'getTilt',
    'setCenter', 'setZoom', 'setHeading', 'setTilt', 'addEventListener', 'removeEventListener',
  ]);
}

export function isTencentInstance(value: unknown): value is TencentInstance {
  return isGaodeInstance(value) && hasMethods(value, [
    'projectToContainer', 'setCenter', 'setZoom', 'setRotation', 'setPitch',
  ]);
}

export function isGoogleInstance(value: unknown): value is GoogleInstance {
  return hasMethods(value, [
    'getDiv', 'getCenter', 'getZoom', 'getHeading', 'getTilt', 'moveCamera', 'addListener',
  ]);
}

/** 判断实例是否提供所需的相机与事件方法。 */
export function isBasemapInstance(value: unknown): value is BasemapInstance {
  return isTencentInstance(value) || isMapLibreInstance(value) || isGaodeInstance(value)
    || isBaiduInstance(value) || isGoogleInstance(value);
}

export function getBasemapContainer(instance: BasemapInstance): HTMLElement {
  return isGoogleInstance(instance) ? instance.getDiv() : instance.getContainer();
}
