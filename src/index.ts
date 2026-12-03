export const version = '3.0.0-alpha.0';

export { Map } from './map';
export type { MapOptions } from './map';
export type { CameraState, Viewport, Renderer } from './engine';
export { WebMercatorViewport, WebGLRenderer } from './engine';
export type { CameraProvider, MapInput, BasemapFactory, NoneBasemap, MapLibreInstance } from './basemap';
export { MapLibreCameraProvider, NullCameraProvider } from './basemap';
export type { DataTable, Loader, PointCollection, DataInput } from './source';
export { geojsonLoader, tableFromGeoJSON } from './source';
export type { EncodingChannel, Scale, LayerData, LegendItem, Layer, PickInfo, ScatterOptions, LayerConfig } from './layer';
export { ScatterLayer, pickNearest } from './layer';
export type { SceneSpec, BasemapType } from './spec';
export { parseColor } from './utils';
