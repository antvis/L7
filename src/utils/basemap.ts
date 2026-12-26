import type { BaiduInstance } from '../basemap/baidu';
import type { BasemapInstance } from '../basemap/factory';
import type { GaodeInstance } from '../basemap/gaode';
import type { GoogleInstance } from '../basemap/google';
import type { MapLibreInstance } from '../basemap/maplibre';
import type { TencentInstance } from '../basemap/tencent';
import type { TiandituInstance } from '../basemap/tianditu';

/** The full method surface of the maplibre shape (matches the MapLibreInstance declaration; everything the adapter consumes). */
const MAPLIBRE_METHODS = [
  'getCenter',
  'getZoom',
  'getBearing',
  'getPitch',
  'getContainer',
  'on',
  'off',
] as const;

/** The full method surface of the AMap shape (rotation via getRotation, events from the mapmove family). */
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

export function isTiandituInstance(value: unknown): value is TiandituInstance {
  return hasMethods(value, [
    'getContainer', 'getCode', 'getCenter', 'getZoom', 'centerAndZoom',
    'checkResize', 'addEventListener', 'removeEventListener',
  ]);
}

/** Whether the instance provides the required camera and event methods. */
export function isBasemapInstance(value: unknown): value is BasemapInstance {
  return isTencentInstance(value) || isMapLibreInstance(value) || isGaodeInstance(value)
    || isBaiduInstance(value) || isGoogleInstance(value) || isTiandituInstance(value);
}

export function getBasemapContainer(instance: BasemapInstance): HTMLElement {
  return isGoogleInstance(instance) ? instance.getDiv() : instance.getContainer();
}
