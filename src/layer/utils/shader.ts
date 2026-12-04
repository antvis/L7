import type { Viewport, WebMercatorViewport } from '../../engine';

/**
 * 共享投影 GLSL（deck.gl project module 思路）：
 * 经纬度 → 世界墨卡托像素 → bearing 旋转 → 屏幕像素 → NDC。
 * 依赖 uniforms 由 projectionUniforms() 提供。
 */
export const PROJECT_GLSL = /* glsl */ `
uniform vec2 u_center;
uniform float u_worldSize;
uniform vec2 u_viewport;
uniform float u_bearing;
uniform float u_dpr;

vec2 mercatorToScreen(vec2 pos) {
  float latitude = clamp(pos.y, -85.05112878, 85.05112878);
  float x = (pos.x / 360.0 + 0.5) * u_worldSize;
  float y = (0.5 - asinh(tan(radians(latitude))) / 6.283185307179586) * u_worldSize;
  vec2 d = vec2(x, y) - u_center;
  d.x -= floor(d.x / u_worldSize + 0.5) * u_worldSize;
  float b = radians(u_bearing);
  return vec2(d.x * cos(b) + d.y * sin(b), -d.x * sin(b) + d.y * cos(b)) + u_viewport * 0.5;
}

// screen 为 CSS 像素方向（y 向下），NDC y 向上需翻转
vec4 screenToNdc(vec2 screen) {
  return vec4(
    screen.x / u_viewport.x * 2.0 - 1.0,
    1.0 - screen.y / u_viewport.y * 2.0,
    0.0, 1.0
  );
}
`;

/** 投影 uniforms（各图层 draw 时合并进 model uniforms）。 */
export function projectionUniforms(
  viewport: Viewport,
): Record<string, unknown> {
  const vp = viewport as WebMercatorViewport;
  return {
    u_center: vp.centerPixels,
    u_worldSize: vp.worldSize,
    u_viewport: [vp.width, vp.height],
    u_bearing: vp.bearing,
    u_dpr: vp.dpr,
  };
}
