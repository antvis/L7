import { PROJECT_GLSL } from './shader';

/** 点精灵顶点着色器：gl.POINTS，逐要素尺寸/颜色（point / cluster 共用）。 */
export const SPRITE_VERTEX = `#version 300 es
in vec2 a_pos;
in float a_size;
in vec4 a_color;
out vec4 v_color;
#ifdef POINT_ELEVATION
in float a_elevation;
#endif
#ifdef POINT_STROKE
in float a_stroke_width;
in vec4 a_stroke_color;
out float v_inner_radius;
out vec4 v_stroke_color;
#endif
${PROJECT_GLSL}
void main(void) {
#ifdef POINT_ELEVATION
  gl_Position = screenToNdc(projectToScreen(a_pos, a_elevation));
#else
  gl_Position = screenToNdc(projectToScreen(a_pos));
#endif
  gl_PointSize = a_size * u_dpr;
  v_color = a_color;
#ifdef POINT_STROKE
  v_inner_radius = max(0.0, 0.5 - a_stroke_width / max(a_size, 0.001));
  v_stroke_color = a_stroke_color;
#endif
}
`;

/** 点精灵片元着色器：圆形裁剪。 */
export const SPRITE_FRAGMENT = `#version 300 es
precision highp float;
in vec4 v_color;
#ifdef POINT_STROKE
in float v_inner_radius;
in vec4 v_stroke_color;
#endif
out vec4 fragColor;
void main(void) {
  vec2 offset = gl_PointCoord - 0.5;
#if defined(POINT_SQUARE)
  float radius = max(abs(offset.x), abs(offset.y));
#elif defined(POINT_DIAMOND)
  float radius = abs(offset.x) + abs(offset.y);
#else
  float radius = length(offset);
#endif
  if (radius > 0.5 || v_color.a < 0.0) discard;
#ifdef POINT_STROKE
  fragColor = radius > v_inner_radius ? v_stroke_color : v_color;
#else
  fragColor = v_color;
#endif
}
`;
