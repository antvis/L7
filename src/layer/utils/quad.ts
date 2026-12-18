import type { Device, RenderPass, Texture } from '@luma.gl/core';
import { Model } from '@luma.gl/engine';
import type { Viewport } from '../../engine';
import { assert } from '../../utils/assert';
import { OVER_BLEND } from './blend';
import { GCJ02_TO_WGS84_GLSL } from './gcj02';
import type { Point } from './geometry';
import type { ResourceTracker } from './resource-tracker';
import { PROJECT_GLSL, projectionUniforms } from './shader';

export type QuadCoordinates = [Point, Point, Point, Point];

/** deck.gl BitmapLayer 风格 bounds：轴对齐盒或具名四角。 */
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
 * 四角坐标（左上、右上、右下、左下，deck.gl BitmapLayer 约定）
 * → 两个三角形的顶点与 UV。WebGL 纹理上传后图片首行对应 v=0，
 * 故左上角取 (0,0)，图像正立。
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

/** 四角地理钉定的纹理 quad 着色器。 */
const QUAD_VERTEX_BODY = `
in vec2 a_pos;
in vec2 a_uv;
out vec2 v_uv;
${PROJECT_GLSL}
void main(void) {
  gl_Position = screenToNdc(projectToScreen(a_pos));
  v_uv = a_uv;
}
`;

const QUAD_VERTEX = `#version 300 es${QUAD_VERTEX_BODY}`;

// 瓦片列已确定世界副本，四角保持连续经度。
export const RASTER_TILE_VERTEX = `#version 300 es
#define PROJECT_UNWRAPPED${QUAD_VERTEX_BODY}`;

// A geographic TIFF's rows are evenly spaced in latitude. Interpolating its V
// coordinate across a Mercator quad would place rows at the wrong latitudes.
export const GEOGRAPHIC_IMAGE_VERTEX = `#version 300 es
#define PROJECT_UNWRAPPED
in vec2 a_pos;
out vec2 v_world;
uniform float u_longitude_offset;
${PROJECT_GLSL}
void main(void) {
  vec2 position = vec2(a_pos.x + u_longitude_offset, a_pos.y);
  v_world = mercatorPosition(position, 0.0, u_units_per_meter).xy;
  vec4 clip = projectPosition(position, 0.0);
  gl_Position = vec4(clip.xy, 0.0, clip.w);
}
`;

export const GEOGRAPHIC_IMAGE_FRAGMENT = `#version 300 es
precision highp float;
in vec2 v_world;
uniform sampler2D u_texture;
uniform float u_opacity;
uniform vec4 u_image_bounds;
uniform float u_longitude_offset;
uniform bool u_geographic_to_gcj02;
out vec4 fragColor;
${GCJ02_TO_WGS84_GLSL}
void main(void) {
  float lon = (v_world.x / 512.0 - 0.5) * 360.0 - u_longitude_offset;
  float lat = degrees(atan(sinh((v_world.y / 512.0 - 0.5) * 6.283185307179586)));
  vec2 samplePosition = vec2(lon, lat);
  if (u_geographic_to_gcj02) samplePosition = gcj02ToWgs84(samplePosition);
  vec2 uv = vec2(
    (samplePosition.x - u_image_bounds.x) / (u_image_bounds.z - u_image_bounds.x),
    (u_image_bounds.w - samplePosition.y) / (u_image_bounds.w - u_image_bounds.y)
  );
  if (u_geographic_to_gcj02 && (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0))))) discard;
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

/** Bitmap、COG 和栅格瓦片共用同一套纹理网格。 */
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
