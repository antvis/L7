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
export type { DataTable, FeatureCollection, Feature, Geometry, DataInput } from './source';
export { tableFromGeoJSON } from './source';
export type {
  Layer,
  PickInfo,
  CommonLayerOptions,
  ScatterOptions,
  LineOptions,
  FillOptions,
  LayerConfig,
} from './layer';
export { ScatterLayer, LineLayer, FillLayer } from './layer';
