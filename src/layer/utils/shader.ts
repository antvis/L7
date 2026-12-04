import type { Viewport, WebMercatorViewport } from '../../engine';

/**
 * 共享投影 GLSL（deck.gl project module 思路）：
 * 经纬度 → 世界墨卡托像素 → bearing 旋转 → 屏幕像素 → NDC。
 * 依赖 uniforms 由 projectionUniforms() 提供。
 */
export const PROJECT_GLSL = /* glsl */ `
uniform mat4 u_view_projection;
uniform float u_center_world_x;
uniform float u_units_per_meter;
uniform vec2 u_viewport;
uniform float u_dpr;

vec3 mercatorWorldPosition(vec2 pos, float elevation) {
  float latitude = clamp(pos.y, -85.05112878, 85.05112878);
  float x = (pos.x / 360.0 + 0.5) * 512.0;
  float y = (0.5 + asinh(tan(radians(latitude))) / 6.283185307179586) * 512.0;
#ifndef PROJECT_UNWRAPPED
  x -= floor((x - u_center_world_x) / 512.0 + 0.5) * 512.0;
#endif
  return vec3(x, y, elevation * u_units_per_meter);
}

vec4 projectPosition(vec2 pos, float elevation) {
  return u_view_projection * vec4(mercatorWorldPosition(pos, elevation), 1.0);
}

vec2 mercatorToScreen(vec2 pos) {
  vec4 clip = projectPosition(pos, 0.0);
  vec2 ndc = clip.xy / clip.w;
  return vec2((ndc.x + 1.0) * 0.5 * u_viewport.x, (1.0 - ndc.y) * 0.5 * u_viewport.y);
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
    u_view_projection: vp.viewProjectionMatrix,
    u_center_world_x: vp.centerWorld[0],
    u_units_per_meter: vp.unitsPerMeter,
    u_viewport: [vp.width, vp.height],
    u_dpr: vp.dpr,
  };
}
