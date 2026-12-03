export const version = '3.0.0-alpha.0';

export type { CameraState, Viewport, Renderer, SceneOptions } from './engine';
export { WebMercatorViewport, WebGLRenderer, Scene } from './engine';
export type { CameraProvider } from './basemap';
export { MapLibreCameraProvider } from './basemap';
export type { DataTable, Loader } from './source';
export { geojsonLoader } from './source';
export type { EncodingChannel, Scale, LayerData, LegendItem, Layer, ScatterOptions } from './layer';
export { ScatterLayer, pickNearest } from './layer';
export type { SceneSpec, BasemapType } from './spec';
