export const version = '3.0.0-alpha.0';

export { Map } from './map';
export type { MapOptions } from './map';
export type {
  MapInput,
  BasemapFactory,
  NoneBasemap,
  BasemapInstance,
  MapLibreInstance,
  GaodeInstance,
} from './basemap';
export { tdtStyle } from './basemap';
export type { CameraProvider } from './basemap';
export type { CameraState, Viewport } from './engine';
export type { DataTable, PointCollection, DataInput } from './source';
export { tableFromGeoJSON } from './source';
export type { Layer, PickInfo, ScatterOptions, LayerConfig } from './layer';
export { ScatterLayer } from './layer';
