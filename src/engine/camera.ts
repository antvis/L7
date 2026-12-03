/** 相机状态：overlay 模型的唯一真相源。 */
export interface CameraState {
  longitude: number;
  latitude: number;
  zoom: number;
  bearing: number;
  pitch: number;
}

/** 视口：经纬度与屏幕像素的双向投影。width/height 为物理像素。 */
export interface Viewport {
  readonly width: number;
  readonly height: number;
  /** 物理像素 / CSS 像素 */
  readonly dpr: number;
  project(lngLat: [number, number]): [number, number];
  unproject(pixel: [number, number]): [number, number];
}
