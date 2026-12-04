import { Model } from '@luma.gl/engine';
import type { Device, RenderPass } from '@luma.gl/core';
import type { Viewport, WebMercatorViewport } from '../../engine';
import type { BaseLayerOptions, Layer } from '../layer';
import {
  buildTerrainPositions,
  loadCogTerrain,
  OVER_BLEND,
  PROJECT_GLSL,
  projectionUniforms,
  resolveLayerId,
  resolveOpacity,
  resolveVisible,
  type ColorValue,
  type TerrainData,
} from '../utils';
import { parseColor } from '../../utils/color';
import { ResourceTracker } from '../utils/resource-tracker';

const VERTEX = `#version 300 es
in vec3 a_pos;
uniform float u_elevation_scale;
out vec3 v_world;
${PROJECT_GLSL}
void main(void) {
  v_world = mercatorWorldPosition(a_pos.xy, a_pos.z * u_elevation_scale);
  gl_Position = u_view_projection * vec4(v_world, 1.0);
}
`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec3 v_world;
uniform vec4 u_color;
out vec4 fragColor;
void main(void) {
  vec3 normal = normalize(cross(dFdx(v_world), dFdy(v_world)));
  float light = 0.55 + 0.45 * abs(dot(normal, normalize(vec3(-0.4, 0.6, 1.0))));
  fragColor = vec4(u_color.rgb * light, u_color.a);
}
`;

export interface TerrainOptions extends BaseLayerOptions {
  /** WGS84 DEM COG URL，或规则高程网格。 */
  data: string | TerrainData;
  /** 高程倍率，默认 1。 */
  elevationScale?: number;
  /** 长边最大采样数，默认 128。 */
  maxSize?: number;
  color?: ColorValue;
}

/** 规则 DEM 地形图层：v1 使用单色坡面阴影。 */
export class TerrainLayer implements Layer {
  readonly id: string;
  readonly visible: boolean;
  readonly pickable = false;
  private readonly input: string | TerrainData;
  private readonly elevationScale: number;
  private readonly maxSize: number;
  private readonly color: [number, number, number, number];
  private readonly resources = new ResourceTracker();
  private model: Model | null = null;

  constructor(options: TerrainOptions) {
    this.id = resolveLayerId(options, 'terrain-layer');
    this.visible = resolveVisible(options);
    this.input = options.data;
    this.elevationScale = options.elevationScale ?? 1;
    this.maxSize = options.maxSize ?? 128;
    const color = parseColor(options.color ?? '#6c9f5d');
    this.color = [color[0], color[1], color[2], color[3] * resolveOpacity(options)];
  }

  async build(device: Device, signal?: AbortSignal): Promise<void> {
    this.resources.destroy();
    const terrain =
      typeof this.input === 'string'
        ? await loadCogTerrain(this.input, this.maxSize, signal)
        : this.input;
    const positions = buildTerrainPositions(terrain);
    this.model = this.resources.add(new Model(device, {
      id: this.id,
      vs: VERTEX,
      fs: FRAGMENT,
      topology: 'triangle-list',
      bufferLayout: [{ name: 'a_pos', stepMode: 'vertex', format: 'float32x3' }],
      vertexCount: positions.length / 3,
      attributes: {
        a_pos: this.resources.add(device.createBuffer({ data: positions })),
      },
      parameters: {
        ...OVER_BLEND,
        depthWriteEnabled: true,
        depthCompare: 'less-equal',
      },
    }));
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    if (!this.model) return;
    (this.model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms = {
      ...projectionUniforms(viewport as WebMercatorViewport),
      u_elevation_scale: this.elevationScale,
      u_color: this.color,
    };
    this.model.draw(renderPass);
  }

  pick(): number | null {
    return null;
  }

  destroy(): void {
    this.resources.destroy();
    this.model = null;
  }
}
