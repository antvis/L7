import { lngLatToWorld, worldToLngLat } from '@math.gl/geospatial/web-mercator';
import { GlobeViewport, WebMercatorViewport, type RenderViewport, type Viewport } from '../../engine';

/**
 * Shared projection GLSL. Vertex coordinates are interpreted by the current viewport as longitude/latitude or planar XY.
 * projectRelativeMercator evaluates the difference in atanh(sin(latitude))
 * relative to the origin. Its small-argument series preserves float precision.
 * mixProjection clips the globe's back hemisphere during the transition.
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
uniform bool u_mercator_relative;
uniform mat4 u_mercator_relative_matrix;
uniform vec4 u_mercator_origin;

vec3 globeNormal(vec2 pos) {
  vec2 angle = radians(pos);
  return vec3(cos(angle.y) * cos(angle.x), cos(angle.y) * sin(angle.x), sin(angle.y));
}

float mercatorLatitude(float latitude) {
  return asinh(tan(radians(clamp(latitude, -85.05112878, 85.05112878))));
}

vec3 mercatorPosition(vec2 pos, float elevation, float unitsPerMeter, float wrapAnchor) {
  float x = (pos.x / 360.0 + 0.5) * 512.0;
  float y = (0.5 + mercatorLatitude(pos.y) / 6.283185307179586) * 512.0;
#ifndef PROJECT_UNWRAPPED
  float anchorX = (wrapAnchor / 360.0 + 0.5) * 512.0;
  if (u_wrap_longitude) x -= floor((anchorX - u_center_world_x) / 512.0 + 0.5) * 512.0;
#endif
  return vec3(x, y, elevation * unitsPerMeter);
}

vec3 mercatorPosition(vec2 pos, float elevation, float unitsPerMeter) {
  return mercatorPosition(pos, elevation, unitsPerMeter, pos.x);
}

vec4 projectRelativeMercator(vec2 pos, vec3 offset) {
  float x = (pos.x - u_mercator_origin.x) * (512.0 / 360.0);
#ifndef PROJECT_UNWRAPPED
  if (u_wrap_longitude) x -= floor(x / 512.0 + 0.5) * 512.0;
#endif
  float latitude = clamp(pos.y, -85.05112878, 85.05112878);
  float delta = radians(latitude - u_mercator_origin.y);
  float sineDifference = 2.0 * sin(delta * 0.5) * cos(radians(u_mercator_origin.y) + delta * 0.5);
  float ratio = sineDifference / (u_mercator_origin.w - u_mercator_origin.z * sineDifference);
  float y = abs(ratio) < 0.01
    ? ratio * (1.0 + ratio * ratio / 3.0)
    : atanh(clamp(ratio, -0.99999994, 0.99999994));
  vec3 world = vec3(x, y * (512.0 / 6.283185307179586), 0.0) + offset * u_units_per_meter;
  return u_mercator_relative_matrix * vec4(world, 1.0);
}

vec3 worldPosition(vec2 pos, float elevation) {
  if (u_projection == 1.0) return vec3(pos, elevation * u_units_per_meter);
  if (u_projection == 2.0) return globeNormal(pos) * (1.0 + elevation * u_units_per_meter);
  return mercatorPosition(pos, elevation, u_units_per_meter);
}

vec4 mixProjection(vec4 globe, vec4 mercator) {
  vec3 ndc = mix(globe.xyz, mercator.xyz / max(mercator.w, 1e-6), u_mercator_weight);
  if (globe.z > 1.0) ndc.z = globe.z;
  float w = mix(1.0, max(mercator.w, 1e-6), u_mercator_weight);
  return vec4(ndc * w, w);
}

// A shared longitude keeps all vertices of a surface in the same world copy.
vec4 projectPosition(vec2 pos, float elevation, float wrapAnchor) {
  if (u_mercator_relative) return projectRelativeMercator(pos, vec3(0.0, 0.0, elevation));
  vec3 world = u_projection == 0.0 ? mercatorPosition(pos, elevation, u_units_per_meter, wrapAnchor) : worldPosition(pos, elevation);
  vec4 clip = u_view_projection * vec4(world, 1.0);
  if (u_mercator_weight == 0.0) return clip;
  return mixProjection(clip, u_mercator_matrix * vec4(mercatorPosition(pos, elevation, u_mercator_units_per_meter, wrapAnchor), 1.0));
}

vec4 projectPosition(vec2 pos, float elevation) {
  return projectPosition(pos, elevation, pos.x);
}

vec4 projectOffset(vec2 pos, vec3 offset) {
  if (u_mercator_relative) return projectRelativeMercator(pos, offset);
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

vec3 clipToScreen(vec4 clip) {
  vec2 ndc = clip.xy / clip.w;
  return vec3(
    (ndc.x + 1.0) * 0.5 * u_viewport.x,
    (1.0 - ndc.y) * 0.5 * u_viewport.y,
    u_projection == 2.0 ? clip.z / clip.w : 0.0
  );
}

vec3 projectToScreen(vec2 pos, float elevation, float wrapAnchor) {
  return clipToScreen(projectPosition(pos, elevation, wrapAnchor));
}

vec3 projectToScreen(vec2 pos, float elevation) {
  return projectToScreen(pos, elevation, pos.x);
}

vec3 projectToScreen(vec2 pos) {
  return projectToScreen(pos, 0.0);
}

// screen.xy holds canvas pixels with y downward; screen.z keeps the back-face clip depth of the globe.
vec4 screenToNdc(vec3 screen) {
  return vec4(
    screen.x / u_viewport.x * 2.0 - 1.0,
    1.0 - screen.y / u_viewport.y * 2.0,
    screen.z, 1.0
  );
}
`;

function relativeMercatorUniforms(viewport: WebMercatorViewport): Record<string, unknown> {
  // Use the same representable origin in JavaScript and GLSL. Rebase the matrix before its float32 upload.
  const [longitude, latitude] = worldToLngLat(viewport.centerWorld).map(Math.fround);
  const [x, y] = lngLatToWorld([longitude, latitude]);
  const matrix = viewport.viewProjectionMatrix.slice();
  for (let row = 0; row < 4; row++) {
    matrix[12 + row] += matrix[row] * x + matrix[4 + row] * y;
  }
  const angle = latitude * Math.PI / 180;
  return {
    u_mercator_relative_matrix: matrix,
    u_mercator_origin: [longitude, latitude, Math.sin(angle), Math.cos(angle) ** 2],
  };
}

/** Projection uniforms (merged into model uniforms by each layer at draw time). */
export function projectionUniforms(
  viewport: Viewport,
): Record<string, unknown> {
  const vp = viewport as RenderViewport;
  const globe = vp instanceof GlobeViewport ? vp : undefined;
  const mercator = globe?.mercator;
  const relative = vp instanceof WebMercatorViewport && vp.zoom + Math.log2(vp.dpr) >= 15;
  return {
    u_mercator_relative: relative,
    ...(relative && relativeMercatorUniforms(vp)),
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
