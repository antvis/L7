import type { Point } from './geometry';
import { PROJECT_GLSL } from './shader';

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
    if (
      bounds.length !== 4 ||
      bounds.some((coordinate) => typeof coordinate !== 'number' || !Number.isFinite(coordinate))
    ) {
      throw new Error('[l7] bitmap.bounds 必须是四个有限数字');
    }
    const [west, south, east, north] = bounds;
    return [
      [west, north],
      [east, north],
      [east, south],
      [west, south],
    ];
  }
  if (
    !bounds ||
    !validPoint(bounds.topLeft) ||
    !validPoint(bounds.topRight) ||
    !validPoint(bounds.bottomRight) ||
    !validPoint(bounds.bottomLeft)
  ) {
    throw new Error('[l7] bitmap.bounds 具名四角必须都是有限经纬度坐标');
  }
  return [bounds.topLeft, bounds.topRight, bounds.bottomRight, bounds.bottomLeft];
}

/**
 * 四角经纬度（左上、右上、右下、左下，deck.gl BitmapLayer 约定）
 * → 两个三角形的顶点与 UV。WebGL 纹理上传后图片首行对应 v=0，
 * 故左上角取 (0,0)，图像正立。
 */
export function buildImageQuad(
  coordinates: QuadCoordinates,
): { positions: Float32Array; uvs: Float32Array } {
  const [tl, tr, br, bl] = coordinates;
  // 每项为 [角点经纬度, 角点 UV]
  const corners: [Point, Point][] = [
    [tl, [0, 0]],
    [tr, [1, 0]],
    [br, [1, 1]],
    [bl, [0, 1]],
  ];
  const order = [0, 1, 2, 0, 2, 3];
  const positions = new Float32Array(order.length * 2);
  const uvs = new Float32Array(order.length * 2);
  order.forEach((ci, i) => {
    positions[i * 2] = corners[ci][0][0];
    positions[i * 2 + 1] = corners[ci][0][1];
    uvs[i * 2] = corners[ci][1][0];
    uvs[i * 2 + 1] = corners[ci][1][1];
  });
  return { positions, uvs };
}

/** 四角地理钉定的纹理 quad 着色器。 */
const QUAD_VERTEX_BODY = `
in vec2 a_pos;
in vec2 a_uv;
out vec2 v_uv;
${PROJECT_GLSL}
void main(void) {
  gl_Position = screenToNdc(mercatorToScreen(a_pos));
  v_uv = a_uv;
}
`;

export const QUAD_VERTEX = `#version 300 es${QUAD_VERTEX_BODY}`;

// 瓦片列已确定世界副本，四角保持连续经度。
export const RASTER_TILE_VERTEX = `#version 300 es
#define PROJECT_UNWRAPPED${QUAD_VERTEX_BODY}`;

export const QUAD_FRAGMENT = `#version 300 es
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
