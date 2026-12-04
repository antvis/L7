import type { Device, RenderPass } from '@luma.gl/core';
import { Model } from '@luma.gl/engine';
import type { Viewport, WebMercatorViewport } from '../../engine';
import type { BaseLayerOptions, Layer } from '../layer';
import {
  loadModelPrimitives,
  OVER_BLEND,
  PROJECT_GLSL,
  projectionUniforms,
  resolveLayerId,
  resolveOpacity,
  resolveVisible,
  type ColorValue,
  type ModelData,
  type ModelPrimitive,
} from '../utils';
import { parseColor } from '../../utils/color';
import { ResourceTracker } from '../utils/resource-tracker';

const VERTEX = `#version 300 es
in vec3 a_pos;
in vec3 a_normal;
uniform vec3 u_coordinates;
uniform vec3 u_scale;
uniform vec3 u_rotation;
out vec3 v_normal;
${PROJECT_GLSL}

vec3 rotateX(vec3 value, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return vec3(value.x, value.y * c - value.z * s, value.y * s + value.z * c);
}

vec3 rotateY(vec3 value, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return vec3(value.x * c + value.z * s, value.y, -value.x * s + value.z * c);
}

vec3 rotateZ(vec3 value, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return vec3(value.x * c - value.y * s, value.x * s + value.y * c, value.z);
}

vec3 rotateModel(vec3 value) {
  return rotateZ(rotateY(rotateX(value, u_rotation.x), u_rotation.y), u_rotation.z);
}

void main(void) {
  vec3 local = rotateModel(a_pos * u_scale);
  vec3 offset = vec3(local.x, -local.z, local.y) * u_units_per_meter;
  vec3 anchor = mercatorWorldPosition(u_coordinates.xy, u_coordinates.z);
  gl_Position = u_view_projection * vec4(anchor + offset, 1.0);
  vec3 normal = rotateModel(a_normal);
  v_normal = normalize(vec3(normal.x, -normal.z, normal.y));
}
`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec3 v_normal;
uniform vec4 u_color;
out vec4 fragColor;
void main(void) {
  vec3 lightDirection = normalize(vec3(-0.45, 0.65, 1.0));
  float light = 0.35 + 0.65 * max(0.0, dot(normalize(v_normal), lightDirection));
  fragColor = vec4(u_color.rgb * light, u_color.a);
}
`;

export interface ModelOptions extends BaseLayerOptions {
  /** glTF/GLB URL，或直接三角网格。 */
  data: string | ModelData;
  /** 地理锚点 [longitude, latitude, altitudeMeters?]。 */
  coordinates: [number, number] | [number, number, number];
  /** 每个模型单位对应的米数。 */
  scale?: number | [number, number, number];
  /** glTF 本地 XYZ 轴旋转角度（度）。 */
  rotation?: [number, number, number];
  /** 基础材质色乘色，默认白色。 */
  color?: ColorValue;
}

interface PrimitiveModel {
  model: Model;
  primitive: ModelPrimitive;
}

/** 地图锚定的 glTF / GLB 模型图层。 */
export class ModelLayer implements Layer {
  readonly id: string;
  readonly visible: boolean;
  readonly pickable = false;
  private readonly input: string | ModelData;
  private readonly coordinates: [number, number, number];
  private readonly scale: [number, number, number];
  private readonly rotation: [number, number, number];
  private readonly color: [number, number, number, number];
  private readonly resources = new ResourceTracker();
  private models: PrimitiveModel[] = [];

  constructor(options: ModelOptions) {
    this.id = resolveLayerId(options, 'model-layer');
    this.visible = resolveVisible(options);
    this.input = options.data;
    const [longitude, latitude, altitude = 0] = options.coordinates;
    if (![longitude, latitude, altitude].every(Number.isFinite)) {
      throw new Error('[l7] model.coordinates 必须是有限经纬度与高程');
    }
    this.coordinates = [longitude, latitude, altitude];
    const scale = options.scale ?? 1;
    this.scale = typeof scale === 'number' ? [scale, scale, scale] : scale;
    if (this.scale.some((value) => !Number.isFinite(value))) {
      throw new Error('[l7] model.scale 只能包含有限数字');
    }
    this.rotation = (options.rotation ?? [0, 0, 0]).map(
      (value) => value * Math.PI / 180,
    ) as [number, number, number];
    const color = parseColor(options.color ?? '#ffffff');
    this.color = [color[0], color[1], color[2], color[3] * resolveOpacity(options)];
  }

  async build(device: Device, signal?: AbortSignal): Promise<void> {
    this.resources.destroy();
    this.models = [];
    const primitives = await loadModelPrimitives(this.input, signal);
    for (let index = 0; index < primitives.length; index++) {
      const primitive = primitives[index];
      const model = this.resources.add(new Model(device, {
        id: `${this.id}-${index}`,
        vs: VERTEX,
        fs: FRAGMENT,
        topology: 'triangle-list',
        bufferLayout: [
          { name: 'a_pos', stepMode: 'vertex', format: 'float32x3' },
          { name: 'a_normal', stepMode: 'vertex', format: 'float32x3' },
        ],
        vertexCount: primitive.positions.length / 3,
        attributes: {
          a_pos: this.resources.add(device.createBuffer({ data: primitive.positions })),
          a_normal: this.resources.add(device.createBuffer({ data: primitive.normals })),
        },
        parameters: {
          ...OVER_BLEND,
          depthWriteEnabled: true,
          depthCompare: 'less-equal',
        },
      }));
      this.models.push({ model, primitive });
    }
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    for (const { model, primitive } of this.models) {
      const material = primitive.color;
      (model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms = {
        ...projectionUniforms(viewport as WebMercatorViewport),
        u_coordinates: this.coordinates,
        u_scale: this.scale,
        u_rotation: this.rotation,
        u_color: [
          material[0] * this.color[0],
          material[1] * this.color[1],
          material[2] * this.color[2],
          material[3] * this.color[3],
        ],
      };
      model.draw(renderPass);
    }
  }

  pick(): number | null {
    return null;
  }

  destroy(): void {
    this.resources.destroy();
    this.models = [];
  }
}

export type { ModelData, ModelPrimitiveData } from '../utils';
