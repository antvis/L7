import type { DataTable } from '../../source';
import { parseColor } from '../../utils/color';
import type { GlowStyle } from '../layer';
import { resolveFloats, type RGBA } from './attributes';

export function resolveGlow(data: DataTable, style?: GlowStyle) {
  if (!style) return;
  const opacity = Math.max(0, Math.min(1, style.opacity ?? 0.5));
  if (!opacity) return;
  const radii = resolveFloats(data, style.radius).map((radius) => Number.isFinite(radius) ? Math.max(0, radius) : 0);
  if (!radii.some((radius) => radius > 0)) return;
  const color: RGBA = style.color === undefined ? [0, 0, 0, -1] : parseColor(style.color);
  if (color[3] === 0) return;
  return { radii, uniforms: { u_glow_color: color, u_glow_opacity: opacity } };
}

export const GLOW_FRAGMENT_GLSL = `
uniform vec4 u_glow_color;
uniform float u_glow_opacity;

vec4 shadeGlow(vec4 source, float edge, float distance) {
  // Negative alpha selects the feature's own color.
  vec4 color = u_glow_color.a < 0.0 ? vec4(source.rgb, 1.0) : u_glow_color;
  color.a *= source.a * u_glow_opacity * (1.0 - smoothstep(edge, 1.0, distance));
  if (color.a <= 0.0) discard;
  return color;
}
`;
