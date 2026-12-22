import { Matrix4 } from '@math.gl/core/matrix';
import type { CameraState, RenderViewport } from './camera';
import { projectToPixels, unprojectFromPixels } from '../utils/viewport';

export type CartesianDepthBounds = readonly [
  min: readonly [x: number, y: number, elevation: number],
  max: readonly [x: number, y: number, elevation: number],
];

/** Local planar coordinates, X right and Y up; one unit equals one CSS pixel at zoom 0. */
export class CartesianViewport implements RenderViewport {
  readonly projection = 'cartesian';
  readonly zoom: number;
  readonly unitsPerMeter: number;
  readonly centerWorld: number[];
  readonly viewProjectionMatrix: Matrix4;
  private readonly inverse: Matrix4;

  constructor(
    camera: CameraState,
    readonly width: number,
    readonly height: number,
    readonly dpr: number,
    readonly metersPerUnit?: number,
    depthBounds?: CartesianDepthBounds,
  ) {
    this.unitsPerMeter = 1 / (metersPerUnit ?? 1);
    this.zoom = camera.zoom;
    this.centerWorld = [camera.longitude, camera.latitude, 0];
    const scale = 2 ** camera.zoom * dpr;
    const view = new Matrix4()
      .rotateX(-camera.pitch * Math.PI / 180)
      .rotateZ(camera.bearing * Math.PI / 180)
      .translate([-camera.longitude, -camera.latitude, 0]);
    let depthCenter = 0;
    let halfDepth = 1e7;
    if (depthBounds) {
      const [[minX, minY, minZ], [maxX, maxY, maxZ]] = depthBounds;
      const [, , z] = view.transformAsPoint([
        (minX + maxX) / 2,
        (minY + maxY) / 2,
        (minZ + maxZ) / 2 * this.unitsPerMeter,
      ]);
      // Project the box's half extents onto the view's depth axis, including pitch and bearing.
      const span = Math.abs(view[2]) * (maxX - minX)
        + Math.abs(view[6]) * (maxY - minY)
        + Math.abs(view[10]) * (maxZ - minZ) * this.unitsPerMeter;
      depthCenter = z;
      halfDepth = Math.max(span * 0.525, 0.5 * this.unitsPerMeter);
    }
    this.viewProjectionMatrix = new Matrix4()
      .scale([2 * scale / width, 2 * scale / height, -1 / halfDepth])
      .translate([0, 0, -depthCenter])
      .multiplyRight(view);
    this.inverse = this.viewProjectionMatrix.clone().invert();
  }

  project(coordinates: [number, number], elevation = 0): [number, number] {
    return projectToPixels(this.viewProjectionMatrix, [...coordinates, elevation * this.unitsPerMeter], this.width, this.height);
  }

  unproject(pixel: [number, number]): [number, number] {
    const a = unprojectFromPixels(this.inverse, pixel, 0, this.width, this.height);
    const b = unprojectFromPixels(this.inverse, pixel, 1, this.width, this.height);
    const t = -a[2] / (b[2] - a[2]);
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  }
}
