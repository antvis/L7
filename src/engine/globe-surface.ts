import { Model } from '@luma.gl/engine';
import type { Device, RenderPass } from '@luma.gl/core';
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
out vec4 fragColor;
void main() {
  vec2 pos = (gl_FragCoord.xy - u_center) / u_radius;
  float r = length(pos);
  float edge = 1.0 - smoothstep(1.0 - 1.0 / u_radius, 1.0, r);
  float light = sqrt(max(0.0, 1.0 - r * r));
  fragColor = vec4(vec3(0.075, 0.16, 0.24) + light * vec3(0.08, 0.14, 0.20), edge * u_opacity);
}`;

export class GlobeSurface {
  private readonly model: Model;

  constructor(device: Device) {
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
      u_opacity: 1 - viewport.mercatorWeight,
    };
    this.model.draw(renderPass);
  }

  destroy(): void {
    this.model.destroy();
  }
}
