import { PROJECT_GLSL } from './shader';

/** 点精灵顶点着色器：gl.POINTS，逐要素尺寸/颜色（point / cluster 共用）。 */
export const SPRITE_VERTEX = `#version 300 es
in vec2 a_pos;
in float a_size;
in vec4 a_color;
out vec4 v_color;
${PROJECT_GLSL}
void main(void) {
  gl_Position = screenToNdc(mercatorToScreen(a_pos));
  gl_PointSize = a_size * u_dpr;
  v_color = a_color;
}
`;

/** 点精灵片元着色器：圆形裁剪。 */
export const SPRITE_FRAGMENT = `#version 300 es
precision highp float;
in vec4 v_color;
out vec4 fragColor;
void main(void) {
  if (length(gl_PointCoord - 0.5) > 0.5) discard;
  fragColor = v_color;
}
`;
