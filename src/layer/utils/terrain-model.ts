import { Buffer, type Device, type RenderPass } from '@luma.gl/core';
import { Model } from '@luma.gl/engine';
import type { Viewport } from '../../engine';
import { OVER_BLEND } from './blend';
import type { ResourceTracker } from './resource-tracker';
import { PROJECT_GLSL, projectionUniforms } from './shader';
import type { TerrainMesh } from './terrain';

const VERTEX_BODY = `
in vec3 a_pos;
in vec2 a_uv;
uniform float u_elevation_scale;
uniform float u_reference_elevation;
out vec3 v_world;
out vec2 v_uv;
#ifdef TERRAIN_TILE
in vec2 a_slope;
out vec3 v_normal;
#endif
${PROJECT_GLSL}
void main(void) {
#ifdef TERRAIN_TILE
  v_world = vec3(a_pos.xy, (a_pos.z - u_reference_elevation) * u_elevation_scale * u_units_per_meter);
  v_normal = vec3(a_slope * u_elevation_scale * u_units_per_meter, 1.0);
#else
  v_world = worldPosition(a_pos.xy, (a_pos.z - u_reference_elevation) * u_elevation_scale);
#endif
  gl_Position = u_view_projection * vec4(v_world, 1.0);
  v_uv = a_uv;
}
`;

const FRAGMENT = `
precision highp float;
in vec3 v_world;
in vec2 v_uv;
#ifdef TERRAIN_TILE
in vec3 v_normal;
#endif
uniform vec4 u_color;
uniform sampler2D u_image;
uniform float u_has_image;
uniform float u_lighting;
out vec4 fragColor;
void main(void) {
#ifdef TERRAIN_TILE
  vec3 normal = normalize(v_normal);
#else
  vec3 normal = normalize(cross(dFdx(v_world), dFdy(v_world)));
#endif
  float light = 0.55 + 0.45 * abs(dot(normal, normalize(vec3(-0.4, 0.6, 1.0))));
  vec4 imageColor = texture(u_image, v_uv);
  vec4 base = mix(u_color, vec4(imageColor.rgb, imageColor.a * u_color.a), u_has_image);
  fragColor = vec4(base.rgb * mix(1.0, light, u_lighting), base.a);
}
`;

export interface TerrainImageData {
  width: number;
  height: number;
  pixels: ArrayLike<number>;
}

export function createTerrainModel(
  device: Device,
  resources: ResourceTracker,
  id: string,
  mesh: TerrainMesh & { indices?: Uint16Array; slopes?: Float32Array },
  image?: HTMLImageElement | TerrainImageData,
): Model {
  const header = `#version 300 es\n${mesh.slopes ? '#define TERRAIN_TILE\n' : ''}`;
  const texture = resources.add(device.createTexture({
    id: `${id}-image`,
    data: image && 'pixels' in image ? Uint8Array.from(image.pixels) : image ?? new Uint8Array([255, 255, 255, 255]),
    width: image?.width ?? 1,
    height: image?.height ?? 1,
    sampler: { magFilter: 'linear', minFilter: 'linear' },
  }));
  return resources.add(new Model(device, {
    id,
    vs: header + VERTEX_BODY,
    fs: header + FRAGMENT,
    topology: 'triangle-list',
    bufferLayout: [
      { name: 'a_pos', stepMode: 'vertex', format: 'float32x3' },
      { name: 'a_uv', stepMode: 'vertex', format: 'float32x2' },
      ...(mesh.slopes ? [{ name: 'a_slope', stepMode: 'vertex' as const, format: 'float32x2' as const }] : []),
    ],
    vertexCount: mesh.positions.length / 3,
    indexCount: mesh.indices?.length,
    indexBuffer: mesh.indices && resources.add(device.createBuffer({ usage: Buffer.INDEX, data: mesh.indices })),
    attributes: {
      a_pos: resources.add(device.createBuffer({ data: mesh.positions })),
      a_uv: resources.add(device.createBuffer({ data: mesh.uvs })),
      ...(mesh.slopes && { a_slope: resources.add(device.createBuffer({ data: mesh.slopes })) }),
    },
    bindings: { u_image: texture },
    parameters: { ...OVER_BLEND, depthWriteEnabled: true, depthCompare: 'less-equal' },
  }));
}

export function drawTerrainModel(
  model: Model,
  renderPass: RenderPass,
  viewport: Viewport,
  elevationScale: number,
  color: [number, number, number, number],
  hasImage: boolean,
  referenceElevation = 0,
  lighting = 1,
  tileMatrix?: number[],
): void {
  (model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms = {
    ...projectionUniforms(viewport),
    ...(tileMatrix && { u_view_projection: tileMatrix }),
    u_elevation_scale: elevationScale,
    u_reference_elevation: referenceElevation,
    u_lighting: lighting,
    u_color: color,
    u_has_image: hasImage ? 1 : 0,
  };
  model.draw(renderPass);
}
