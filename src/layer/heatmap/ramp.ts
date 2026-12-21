import { parseColor } from '../../utils/color';
import { assert } from '../../utils/assert';
import type { ColorValue } from '../utils';

// deck.gl default ramp style: transparent fade-in at the low end so heat blends softly into the basemap
export const DEFAULT_RAMP: ColorValue[] = [
  '#0000ff00',
  '#0000ff',
  '#00ffff',
  '#00ff00',
  '#ffff00',
  '#ff0000',
];

/** Bakes the color ramp into the shader (fixed at construction, avoiding uniform-array upload semantics). */
export function buildColorizeFragment(ramp: ColorValue[]): string {
  assert(
    Array.isArray(ramp) && ramp.length >= 2,
    'heatmap.colorRamp must be an array of at least two colors',
  );
  const colors = ramp.map((c) => parseColor(c));
  const declares = colors
    .map((c, i) => `const vec4 RAMP_${i} = vec4(${c.map((v) => v.toFixed(4)).join(', ')});`)
    .join('\n');
  const mixes = colors
    .slice(1)
    .map((_, i) => `c = mix(c, RAMP_${i + 1}, clamp(s - ${i}.0, 0.0, 1.0));`)
    .join('\n  ');
  return `#version 300 es
precision highp float;
in vec2 v_uv;
uniform sampler2D u_density;
uniform float u_opacity;
uniform float u_globe_radius;
uniform vec2 u_globe_center;
out vec4 fragColor;
${declares}
void main(void) {
  if (u_globe_radius > 0.0 && distance(gl_FragCoord.xy, u_globe_center) > u_globe_radius) discard;
  float density = texture(u_density, v_uv).r;
  if (density <= 0.0) discard;
  float s = clamp(density, 0.0, 1.0) * ${colors.length - 1}.0;
  vec4 c = RAMP_0;
  ${mixes}
  fragColor = vec4(c.rgb, c.a * u_opacity);
}
`;
}
