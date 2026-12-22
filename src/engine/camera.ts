/**
 * Camera state: the single source of truth for the overlay model.
 * Longitude/latitude share the basemap's datum: AMap/Tencent=GCJ-02, Baidu=BD-09, others=WGS-84.
 */
export interface CameraState {
  longitude: number;
  latitude: number;
  zoom: number;
  bearing: number;
  pitch: number;
  /** CSS-pixel offset of the built-in globe center relative to the canvas center, positive right/down. */
  globeOffset?: readonly [number, number];
}

/** Switchable projections for the built-in longitude/latitude view. */
export type GeographicProjection = 'mercator' | 'globe';

/** Camera flight target. zoom uses the target projection's zoom level. */
export interface CameraFlightOptions extends Partial<CameraState> {
  /** Queue raster tiles along the flight path while leaving the camera unchanged. */
  preloadOnly?: boolean;
  projection?: GeographicProjection;
  /** Milliseconds, defaults to 1800. Set to 0 to arrive immediately. */
  duration?: number;
}

/** Viewport: bidirectional projection between map coordinates and screen pixels. width/height are physical pixels. */
export interface Viewport {
  readonly width: number;
  readonly height: number;
  /** Physical pixels / CSS pixels */
  readonly dpr: number;
  readonly projection?: 'cartesian' | 'globe';
  /** Meters per world unit in local planar coordinates. */
  readonly metersPerUnit?: number;
  project(coordinates: [number, number], elevation?: number): [number, number];
  unproject(pixel: [number, number]): [number, number];
  /** Spherical clip depth; greater than 1 means behind the globe. */
  projectDepth?(coordinates: [number, number], elevation?: number): number;
}

export interface RenderViewport extends Viewport {
  readonly zoom: number;
  readonly wrapLongitude?: boolean;
  readonly viewProjectionMatrix: number[];
  readonly centerWorld: number[];
  readonly unitsPerMeter: number;
}
