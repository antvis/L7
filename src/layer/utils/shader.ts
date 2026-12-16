import { GlobeViewport, type RenderViewport, type Viewport } from '../../engine';

/**
 * 共享投影 GLSL。顶点坐标由当前视口解释为经纬度或平面 XY。
 */
export const PROJECT_GLSL = /* glsl */ `
uniform mat4 u_view_projection;
uniform float u_center_world_x;
uniform bool u_wrap_longitude;
uniform float u_units_per_meter;
uniform vec2 u_viewport;
uniform float u_dpr;
uniform float u_projection;
uniform float u_mercator_weight;
uniform mat4 u_mercator_matrix;
uniform float u_mercator_units_per_meter;

vec3 globeNormal(vec2 pos) {
  vec2 angle = radians(pos);
  return vec3(cos(angle.y) * cos(angle.x), cos(angle.y) * sin(angle.x), sin(angle.y));
}

vec3 mercatorPosition(vec2 pos, float elevation, float unitsPerMeter, float wrapAnchor) {
  float latitude = clamp(pos.y, -85.05112878, 85.05112878);
  float x = (pos.x / 360.0 + 0.5) * 512.0;
  float y = (0.5 + asinh(tan(radians(latitude))) / 6.283185307179586) * 512.0;
#ifndef PROJECT_UNWRAPPED
  float anchorX = (wrapAnchor / 360.0 + 0.5) * 512.0;
  if (u_wrap_longitude) x -= floor((anchorX - u_center_world_x) / 512.0 + 0.5) * 512.0;
#endif
  return vec3(x, y, elevation * unitsPerMeter);
}

vec3 mercatorPosition(vec2 pos, float elevation, float unitsPerMeter) {
  return mercatorPosition(pos, elevation, unitsPerMeter, pos.x);
}

vec3 worldPosition(vec2 pos, float elevation) {
  if (u_projection == 1.0) return vec3(pos, elevation * u_units_per_meter);
  if (u_projection == 2.0) return globeNormal(pos) * (1.0 + elevation * u_units_per_meter);
  return mercatorPosition(pos, elevation, u_units_per_meter);
}

vec4 mixProjection(vec4 globe, vec4 mercator) {
  // Keep the globe's back hemisphere clipped while both projections are active.
  vec3 ndc = mix(globe.xyz, mercator.xyz / max(mercator.w, 1e-6), u_mercator_weight);
  if (globe.z > 1.0) ndc.z = globe.z;
  float w = mix(1.0, max(mercator.w, 1e-6), u_mercator_weight);
  return vec4(ndc * w, w);
}

// A shared longitude keeps all vertices of a surface in the same world copy.
vec4 projectPosition(vec2 pos, float elevation, float wrapAnchor) {
  vec3 world = u_projection == 0.0 ? mercatorPosition(pos, elevation, u_units_per_meter, wrapAnchor) : worldPosition(pos, elevation);
  vec4 clip = u_view_projection * vec4(world, 1.0);
  if (u_mercator_weight == 0.0) return clip;
  return mixProjection(clip, u_mercator_matrix * vec4(mercatorPosition(pos, elevation, u_mercator_units_per_meter, wrapAnchor), 1.0));
}

vec4 projectPosition(vec2 pos, float elevation) {
  return projectPosition(pos, elevation, pos.x);
}

vec4 projectOffset(vec2 pos, vec3 offset) {
  vec3 world = worldPosition(pos, offset.z);
  vec2 xy = offset.xy * u_units_per_meter;
  if (u_projection == 2.0) {
    float lon = radians(pos.x);
    vec3 east = vec3(-sin(lon), cos(lon), 0.0);
    vec3 north = cross(globeNormal(pos), east);
    world += east * xy.x + north * xy.y;
  } else {
    world.xy += xy;
  }
  vec4 clip = u_view_projection * vec4(world, 1.0);
  if (u_mercator_weight == 0.0) return clip;
  vec3 mercator = mercatorPosition(pos, offset.z, u_mercator_units_per_meter);
  mercator.xy += offset.xy * u_mercator_units_per_meter;
  return mixProjection(clip, u_mercator_matrix * vec4(mercator, 1.0));
}

vec3 projectToScreen(vec2 pos, float elevation, float wrapAnchor) {
  vec4 clip = projectPosition(pos, elevation, wrapAnchor);
  vec2 ndc = clip.xy / clip.w;
  return vec3(
    (ndc.x + 1.0) * 0.5 * u_viewport.x,
    (1.0 - ndc.y) * 0.5 * u_viewport.y,
    u_projection == 2.0 ? clip.z / clip.w : 0.0
  );
}

vec3 projectToScreen(vec2 pos, float elevation) {
  return projectToScreen(pos, elevation, pos.x);
}

vec3 projectToScreen(vec2 pos) {
  return projectToScreen(pos, 0.0);
}

// screen.xy 是 y 向下的画布像素，screen.z 保留地球背面裁剪深度。
vec4 screenToNdc(vec3 screen) {
  return vec4(
    screen.x / u_viewport.x * 2.0 - 1.0,
    1.0 - screen.y / u_viewport.y * 2.0,
    screen.z, 1.0
  );
}
`;

/** 投影 uniforms（各图层 draw 时合并进 model uniforms）。 */
export function projectionUniforms(
  viewport: Viewport,
): Record<string, unknown> {
  const vp = viewport as RenderViewport;
  const globe = vp instanceof GlobeViewport ? vp : undefined;
  const mercator = globe?.mercator;
  return {
    u_mercator_weight: globe?.mercatorWeight ?? 0,
    ...(mercator && {
      u_mercator_matrix: mercator.viewProjectionMatrix,
      u_mercator_units_per_meter: mercator.unitsPerMeter,
    }),
    u_view_projection: vp.viewProjectionMatrix,
    u_center_world_x: (mercator ?? vp).centerWorld[0],
    u_wrap_longitude: (mercator ?? vp).wrapLongitude !== false,
    u_units_per_meter: vp.unitsPerMeter,
    u_viewport: [vp.width, vp.height],
    u_dpr: vp.dpr,
    u_projection: vp.projection === 'globe' ? 2 : vp.projection === 'cartesian' ? 1 : 0,
  };
}
