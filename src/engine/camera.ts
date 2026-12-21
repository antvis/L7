/**
 * 相机状态：overlay 模型的唯一真相源。
 * 经纬度与底图同坐标基准：高德/腾讯=GCJ-02，百度=BD-09，其余=WGS-84。
 */
export interface CameraState {
  longitude: number;
  latitude: number;
  zoom: number;
  bearing: number;
  pitch: number;
  /** 内置地球球心相对画布中心的 CSS 像素偏移，向右、向下为正。 */
  globeOffset?: readonly [number, number];
}

/** 内置经纬度视图可切换的投影。 */
export type GeographicProjection = 'mercator' | 'globe';

/** 相机飞行目标。zoom 使用目标投影的缩放级别。 */
export interface CameraFlightOptions extends Partial<CameraState> {
  projection?: GeographicProjection;
  /** 毫秒，默认 1800。设置为 0 可立即到达。 */
  duration?: number;
}

/** 视口：地图坐标与屏幕像素的双向投影。width/height 为物理像素。 */
export interface Viewport {
  readonly width: number;
  readonly height: number;
  /** 物理像素 / CSS 像素 */
  readonly dpr: number;
  readonly projection?: 'cartesian' | 'globe';
  /** 本地平面坐标中一个世界单位对应的米数。 */
  readonly metersPerUnit?: number;
  project(coordinates: [number, number], elevation?: number): [number, number];
  unproject(pixel: [number, number]): [number, number];
  /** 球面裁剪深度，大于 1 表示位于背面。 */
  projectDepth?(coordinates: [number, number], elevation?: number): number;
}

export interface RenderViewport extends Viewport {
  readonly zoom: number;
  readonly wrapLongitude?: boolean;
  readonly viewProjectionMatrix: number[];
  readonly centerWorld: number[];
  readonly unitsPerMeter: number;
}
