import { parseColor } from '../../utils/color';
import type { ColorValue } from '../utils';

// deck.gl 默认色带风格：低端透明渐入，热力柔和融进底图
export const DEFAULT_RAMP: ColorValue[] = [
  '#0000ff00',
  '#0000ff',
  '#00ffff',
  '#00ff00',
  '#ffff00',
  '#ff0000',
];

/** 色带烘进着色器（构造期固定，避免 uniform 数组上传语义）。 */
export function buildColorizeFragment(ramp: ColorValue[]): string {
  if (ramp.length < 2) throw new Error('[l7] heatmap.colorRange 至少需要两个颜色');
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
uniform highp sampler2D u_density;
uniform highp sampler2D u_max_density;
uniform float u_opacity;
uniform float u_intensity;
uniform vec2 u_color_domain;
out vec4 fragColor;
${declares}
void main(void) {
  float density = texelFetch(u_density, ivec2(gl_FragCoord.xy), 0).r;
  if (density <= 0.0 || u_intensity <= 0.0) discard;
  float low = u_color_domain.x;
  float high = u_color_domain.y > low ? u_color_domain.y : texelFetch(u_max_density, ivec2(0), 0).r;
  float s = clamp((density - low) * u_intensity / (high - low), 0.0, 1.0) * ${colors.length - 1}.0;
  vec4 c = RAMP_0;
  ${mixes}
  fragColor = vec4(c.rgb, c.a * u_opacity);
}
`;
}
