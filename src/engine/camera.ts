/** 相机状态：overlay 模型的唯一真相源。 */
export interface CameraState {
  longitude: number;
  latitude: number;
  zoom: number;
  bearing: number;
  pitch: number;
}

/** 视口：经纬度与屏幕像素的双向投影。 */
export interface Viewport {
  readonly width: number;
  readonly height: number;
  project(lngLat: [number, number]): [number, number];
  unproject(pixel: [number, number]): [number, number];
}
