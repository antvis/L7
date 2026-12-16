import { Model } from '@luma.gl/engine';
import type { Device, RenderPass } from '@luma.gl/core';
import type { GlobeAtmosphereOptions } from '../basemap';
import { parseColor } from '../utils/color';
import { OVER_BLEND } from '../layer/utils/blend';
import type { GlobeViewport } from './globe-viewport';

const VERTEX = `#version 300 es
void main() {
  vec2 position = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(position * 2.0 - 1.0, 0.0, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 u_center;
uniform float u_radius;
uniform float u_opacity;
uniform vec4 u_atmosphere_color;
uniform float u_atmosphere_thickness;
out vec4 fragColor;
void main() {
  float distance = length(gl_FragCoord.xy - u_center);
  float r = distance / u_radius;
  float limb = distance - u_radius;
  float halfPixel = max(0.5, 0.5 * fwidth(limb));
  float surface = 1.0 - smoothstep(-halfPixel, halfPixel, limb);
  float halo = 0.0;
  if (u_atmosphere_thickness > 0.0) {
    halo = u_atmosphere_color.a * (1.0 - smoothstep(0.0, u_atmosphere_thickness, r - 1.0));
  }
  float light = sqrt(max(0.0, 1.0 - r * r));
  vec3 ocean = vec3(0.075, 0.16, 0.24) + light * vec3(0.08, 0.14, 0.20);
  float outside = halo * (1.0 - surface);
  float alpha = surface + outside;
  vec3 color = (ocean * surface + u_atmosphere_color.rgb * outside) / max(alpha, 1e-6);
  fragColor = vec4(color, alpha * u_opacity);
}`;

export class GlobeSurface {
  private readonly model: Model;

  private readonly atmosphereColor: [number, number, number, number];
  private readonly atmosphereThickness: number;

  constructor(device: Device, atmosphere?: GlobeAtmosphereOptions) {
    this.atmosphereThickness = atmosphere ? Math.max(0, atmosphere.thickness ?? 0.04) : 0;
    this.atmosphereColor = atmosphere ? parseColor(atmosphere.color ?? '#76b8ff') : [0, 0, 0, 0];
    this.atmosphereColor[3] *= Math.max(0, Math.min(1, atmosphere?.opacity ?? 0.65));
    this.model = new Model(device, {
      id: 'l7-globe-surface',
      vs: VERTEX,
      fs: FRAGMENT,
      topology: 'triangle-list',
      vertexCount: 3,
      parameters: { ...OVER_BLEND, depthWriteEnabled: false },
    });
  }

  draw(renderPass: RenderPass, viewport: GlobeViewport): void {
    const [x, y] = viewport.centerPixel;
    (this.model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms = {
      u_center: [x, viewport.height - y],
      u_radius: viewport.radius,
      u_atmosphere_color: this.atmosphereColor,
      u_atmosphere_thickness: this.atmosphereThickness,
      u_opacity: 1 - viewport.mercatorWeight,
    };
    this.model.draw(renderPass);
  }

  destroy(): void {
    this.model.destroy();
  }
}
