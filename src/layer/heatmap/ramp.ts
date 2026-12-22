import { parseColor } from '../../utils/color';
import { assert } from '../../utils/assert';
import type { ColorValue } from '../utils';

export interface HeatmapColorStop {
  /** Position on the normalized density ramp, from 0 to 1. */
  position: number;
  color: ColorValue;
}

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
export function buildColorizeFragment(ramp: ColorValue[] | HeatmapColorStop[]): string {
  assert(
    Array.isArray(ramp) && ramp.length >= 2,
    'heatmap.colorRamp must be an array of at least two colors or stops',
  );
  const evenlySpaced = typeof ramp[0] === 'string' || Array.isArray(ramp[0]);
  let previous = -1;
  const stops = Array.from(ramp as Array<ColorValue | HeatmapColorStop>, (entry, i) => {
    const path = `heatmap.colorRamp[${i}]`;
    const isColor = typeof entry === 'string' || Array.isArray(entry);
    assert(isColor === evenlySpaced, `${path} must not mix colors and stops`);
    assert(isColor || (entry && typeof entry === 'object'), `${path} must be a color or stop`);
    const position = isColor ? i / (ramp.length - 1) : entry.position;
    assert(Number.isFinite(position) && position >= 0 && position <= 1, `${path}.position must be in [0, 1]`);
    assert(position > previous, `${path}.position must be strictly increasing`);
    previous = position;
    const color = isColor ? entry : entry.color;
    assert(typeof color === 'string' || Array.isArray(color), `${path}.color must be a hex color or RGBA tuple`);
    return { position: position.toExponential(), color: parseColor(color) };
  });
  const declares = stops
    .map(({ color }, i) => `const vec4 RAMP_${i} = vec4(${color.map((v) => v.toFixed(4)).join(', ')});`)
    .join('\n');
  const mixes = stops
    .slice(1)
    .map(({ position: end }, i) => {
      const start = stops[i].position;
      return `if (density >= ${end}) c = RAMP_${i + 1};
  else if (density > ${start}) c = mix(c, RAMP_${i + 1}, (density - ${start}) / (${end} - ${start}));`;
    })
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
  vec4 c = RAMP_0;
  ${mixes}
  fragColor = vec4(c.rgb, c.a * u_opacity);
}
`;
}
