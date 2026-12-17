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
uniform vec2 u_tile_origin;
uniform mat4 u_tile_matrix;
out vec3 v_normal;
#endif
${PROJECT_GLSL}
void main(void) {
  float elevation = (a_pos.z - u_reference_elevation) * u_elevation_scale;
#ifdef TERRAIN_TILE
  if (u_projection == 2.0) {
    vec2 world = a_pos.xy + u_tile_origin;
    vec2 pos = vec2((world.x / 512.0 - 0.5) * 360.0, degrees(atan(sinh((world.y / 512.0 - 0.5) * 6.283185307179586))));
    vec3 radial = globeNormal(pos);
    vec3 east = vec3(-sin(radians(pos.x)), cos(radians(pos.x)), 0.0);
    vec3 north = cross(radial, east);
    float units = 512.0 * u_units_per_meter / (6.283185307179586 * cos(radians(pos.y)));
    v_world = radial * (1.0 + a_pos.z * u_elevation_scale * u_units_per_meter);
    v_normal = radial + (east * a_slope.x + north * a_slope.y) * units * u_elevation_scale;
    gl_Position = u_view_projection * vec4(v_world, 1.0);
    if (u_mercator_weight > 0.0) {
      gl_Position = mixProjection(gl_Position, u_tile_matrix * vec4(a_pos.xy, elevation * u_mercator_units_per_meter, 1.0));
      v_normal = mix(v_normal, vec3(a_slope * u_elevation_scale * u_mercator_units_per_meter, 1.0), u_mercator_weight);
    }
  } else {
    v_world = vec3(a_pos.xy, elevation * u_units_per_meter);
    v_normal = vec3(a_slope * u_elevation_scale * u_units_per_meter, 1.0);
    gl_Position = u_tile_matrix * vec4(v_world, 1.0);
  }
#else
  v_world = worldPosition(a_pos.xy, elevation);
  gl_Position = projectPosition(a_pos.xy, elevation);
#endif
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
  depthWriteEnabled = true,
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
    parameters: { ...OVER_BLEND, depthWriteEnabled, depthCompare: 'less-equal' },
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
  tile?: { origin: [number, number]; matrix?: number[] },
  depthWrite?: boolean,
): void {
  (model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms = {
    ...projectionUniforms(viewport),
    ...(tile && { u_tile_origin: tile.origin }),
    ...(tile?.matrix && { u_tile_matrix: tile.matrix }),
    u_elevation_scale: elevationScale,
    u_reference_elevation: referenceElevation,
    u_lighting: lighting,
    u_color: color,
    u_has_image: hasImage ? 1 : 0,
  };
  model.draw(renderPass, depthWrite === undefined ? undefined : {
    pipelineParameters: { depthWriteEnabled: depthWrite },
  });
}
