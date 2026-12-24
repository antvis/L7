import type { Device, RenderPass, Texture } from '@luma.gl/core';
import { Model } from '@luma.gl/engine';
import type { Viewport } from '../../engine';
import { assert } from '../../utils/assert';
import { OVER_BLEND } from './blend';
import type { Point } from './geometry';
import type { ResourceTracker } from './resource-tracker';
import { PROJECT_GLSL, projectionUniforms } from './shader';

export type QuadCoordinates = [Point, Point, Point, Point];

/** deck.gl BitmapLayer-style bounds: an axis-aligned box or named corners. */
export type BitmapBounds =
  | [west: number, south: number, east: number, north: number]
  | {
      topLeft: Point;
      topRight: Point;
      bottomRight: Point;
      bottomLeft: Point;
    };

function validPoint(value: unknown): value is Point {
  return (
    Array.isArray(value) &&
    value.length === 2 &&
    value.every((coordinate) => typeof coordinate === 'number' && Number.isFinite(coordinate))
  );
}

export function boundsToCoordinates(bounds: BitmapBounds): QuadCoordinates {
  if (Array.isArray(bounds)) {
    assert(
      bounds.length === 4 && bounds.every((coordinate) => typeof coordinate === 'number' && Number.isFinite(coordinate)),
      'bitmap.bounds must contain four finite numbers',
    );
    const [west, south, east, north] = bounds;
    return [
      [west, north],
      [east, north],
      [east, south],
      [west, south],
    ];
  }
  assert(
    bounds && validPoint(bounds.topLeft) && validPoint(bounds.topRight) &&
    validPoint(bounds.bottomRight) && validPoint(bounds.bottomLeft),
    'bitmap.bounds requires four corners with finite coordinates',
  );
  return [bounds.topLeft, bounds.topRight, bounds.bottomRight, bounds.bottomLeft];
}

/**
 * Corner coordinates (top-left, top-right, bottom-right, bottom-left, deck.gl BitmapLayer convention)
 * → vertices and UVs of two triangles. After WebGL texture upload the first image row maps to v=0,
 * so the top-left corner takes (0,0) and the image stands upright.
 */
export function buildImageQuad(
  coordinates: QuadCoordinates,
  divisions = 1,
  latitudeAt?: (v: number) => number,
): { positions: Float32Array; uvs: Float32Array } {
  const [tl, tr, br, bl] = coordinates;
  const positions = new Float32Array(divisions * divisions * 12);
  const uvs = new Float32Array(positions.length);
  const order: Point[] = [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]];
  let index = 0;
  for (let row = 0; row < divisions; row++) {
    for (let column = 0; column < divisions; column++) {
      for (const [x, y] of order) {
        const u = (column + x) / divisions;
        const v = (row + y) / divisions;
        const left = (1 - v) * (1 - u);
        const right = (1 - v) * u;
        positions[index] = left * tl[0] + right * tr[0] + v * (u * br[0] + (1 - u) * bl[0]);
        positions[index + 1] = latitudeAt?.(v) ?? left * tl[1] + right * tr[1] + v * (u * br[1] + (1 - u) * bl[1]);
        uvs[index] = u;
        uvs[index + 1] = v;
        index += 2;
      }
    }
  }
  return { positions, uvs };
}

/** Shader for a texture quad georeferenced by its four corners. */
const QUAD_VERTEX_BODY = `
in vec2 a_pos;
in vec2 a_uv;
out vec2 v_uv;
${PROJECT_GLSL}
void main(void) {
#ifdef RASTER_TILE
  // Preserve perspective-correct UVs and clip the ground at the camera's far plane.
  gl_Position = projectPosition(a_pos, 0.0);
#else
  gl_Position = screenToNdc(projectToScreen(a_pos));
#endif
  v_uv = a_uv;
}
`;

const QUAD_VERTEX = `#version 300 es${QUAD_VERTEX_BODY}`;

// The tile column has fixed its world copy, so corners keep continuous longitudes.
export const RASTER_TILE_VERTEX = `#version 300 es
#define PROJECT_UNWRAPPED
#define RASTER_TILE${QUAD_VERTEX_BODY}`;

// A geographic TIFF's rows are evenly spaced in latitude. Interpolating its V
// coordinate across a Mercator quad would place rows at the wrong latitudes.
export const GEOGRAPHIC_IMAGE_VERTEX = `#version 300 es
#define PROJECT_UNWRAPPED
in vec2 a_pos;
out vec2 v_lon_mercator_y;
uniform float u_longitude_offset;
${PROJECT_GLSL}
void main(void) {
  v_lon_mercator_y = vec2(a_pos.x, mercatorLatitude(a_pos.y));
  vec4 clip = projectPosition(a_pos + vec2(u_longitude_offset, 0.0), 0.0);
  gl_Position = vec4(clip.xy, 0.0, clip.w);
}
`;

export const GEOGRAPHIC_IMAGE_FRAGMENT = `#version 300 es
precision highp float;
in vec2 v_lon_mercator_y;
uniform sampler2D u_texture;
uniform float u_opacity;
uniform vec4 u_image_bounds;
out vec4 fragColor;
void main(void) {
  vec2 coordinate = vec2(v_lon_mercator_y.x, degrees(atan(sinh(v_lon_mercator_y.y))));
  vec2 uv = (coordinate - u_image_bounds.xw) / (u_image_bounds.zy - u_image_bounds.xw);
  vec4 c = texture(u_texture, uv);
  fragColor = vec4(c.rgb, c.a * u_opacity);
}
`;

const QUAD_FRAGMENT = `#version 300 es
precision highp float;
in vec2 v_uv;
uniform sampler2D u_texture;
uniform float u_opacity;
out vec4 fragColor;
void main(void) {
  vec4 c = texture(u_texture, v_uv);
  fragColor = vec4(c.rgb, c.a * u_opacity);
}
`;

type QuadImage = HTMLImageElement | ImageBitmap | { width: number; height: number; pixels: Uint8Array };

/** Bitmap, COG and raster tiles share the same textured-mesh setup. */
export function createImageQuadModel(
  device: Device,
  resources: ResourceTracker,
  id: string,
  quad: ReturnType<typeof buildImageQuad>,
  image: QuadImage,
  vs = QUAD_VERTEX,
  fs = QUAD_FRAGMENT,
): Model {
  const texture = resources.add(createQuadTexture(device, `${id}-texture`, image));
  return createTexturedQuadModel(device, resources, id, quad, texture, vs, fs);
}

export function createQuadTexture(device: Device, id: string, image: QuadImage): Texture {
  return device.createTexture({
    id,
    data: 'pixels' in image ? image.pixels : image,
    width: image.width,
    height: image.height,
    format: 'rgba8unorm',
    sampler: { magFilter: 'linear', minFilter: 'linear' },
  });
}

export function createTexturedQuadModel(
  device: Device,
  resources: ResourceTracker,
  id: string,
  quad: ReturnType<typeof buildImageQuad>,
  texture: Texture,
  vs: string,
  fs = QUAD_FRAGMENT,
): Model {
  return resources.add(new Model(device, {
    id,
    vs,
    fs,
    topology: 'triangle-list',
    bufferLayout: [
      { name: 'a_pos', stepMode: 'vertex', format: 'float32x2' },
      { name: 'a_uv', stepMode: 'vertex', format: 'float32x2' },
    ],
    vertexCount: quad.positions.length / 2,
    attributes: {
      a_pos: resources.add(device.createBuffer({ data: quad.positions })),
      a_uv: resources.add(device.createBuffer({ data: quad.uvs })),
    },
    bindings: { u_texture: texture },
    parameters: OVER_BLEND,
  }));
}

export function drawImageQuad(
  model: Model, renderPass: RenderPass, viewport: Viewport, opacity: number, uniforms: Record<string, unknown> = {},
): void {
  (model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms = {
    ...projectionUniforms(viewport),
    u_opacity: opacity,
    ...uniforms,
  };
  model.draw(renderPass);
}
