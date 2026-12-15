import { PROJECT_GLSL } from './shader';
import { GLOW_FRAGMENT_GLSL } from './glow';

/** 点精灵顶点着色器：gl.POINTS，逐要素尺寸/颜色（point / cluster 共用）。 */
export const SPRITE_VERTEX = `#version 300 es
in vec2 a_pos;
in float a_size;
in vec4 a_color;
out vec4 v_color;
#ifdef POINT_PULSE
uniform float u_pulse_scale;
uniform float u_pulse_opacity;
#endif
#ifdef POINT_GLOW
in float a_glow_radius;
out float v_core_radius;
#endif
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
  float core_diameter = a_size;
#ifdef POINT_PULSE
  core_diameter *= u_pulse_scale;
#endif
  float diameter = core_diameter;
#ifdef POINT_GLOW
  if (core_diameter > 0.0) diameter += 2.0 * a_glow_radius;
  v_core_radius = core_diameter / max(2.0 * diameter, 0.001);
#endif
  gl_PointSize = diameter * u_dpr;
  v_color = a_color;
#ifdef POINT_PULSE
  v_color.a *= u_pulse_opacity;
#endif
#ifdef POINT_STROKE
#ifdef POINT_GLOW
  v_inner_radius = max(0.0, (core_diameter * 0.5 - a_stroke_width) / max(diameter, 0.001));
#else
  v_inner_radius = max(0.0, 0.5 - a_stroke_width / max(diameter, 0.001));
#endif
  v_stroke_color = a_stroke_color;
#ifdef POINT_PULSE
  v_stroke_color.a *= u_pulse_opacity;
#endif
#endif
}
`;

/** 点精灵片元着色器：圆形裁剪。 */
export const SPRITE_FRAGMENT = `#version 300 es
precision highp float;
in vec4 v_color;
#ifdef POINT_GLOW
in float v_core_radius;
${GLOW_FRAGMENT_GLSL}
#endif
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
#ifdef POINT_GLOW
  if (v_core_radius < 0.5 && radius > v_core_radius) {
    fragColor = shadeGlow(v_color, 2.0 * v_core_radius, 2.0 * radius);
    return;
  }
#endif
#ifdef POINT_STROKE
  fragColor = radius > v_inner_radius ? v_stroke_color : v_color;
#else
  fragColor = v_color;
#endif
}
`;
