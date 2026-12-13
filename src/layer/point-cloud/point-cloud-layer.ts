import { isCartesianProjection } from '../../utils/viewport';
import type { RenderPass } from '@luma.gl/core';
import { Model } from '@luma.gl/engine';
import type { Viewport } from '../../engine';
import type { BaseLayerOptions, Layer, LayerContext } from '../layer';
import {
  buildPointCloudAttributes,
  buildPointCloudChunks,
  loadPointCloud,
  offsetLngLat,
  OVER_BLEND,
  projectionUniforms,
  PROJECT_GLSL,
  resolveLayerId,
  resolveOpacity,
  resolveVisible,
  selectPointCloudLod,
  type ColorValue,
  type PointCloudData,
  type PointCloudChunk,
} from '../utils';
import { ResourceTracker } from '../utils/resource-tracker';

const VERTEX = `#version 300 es
in vec3 a_position;
in vec4 a_color;
uniform vec3 u_anchor;
uniform float u_point_size;
out vec4 v_color;
${PROJECT_GLSL}
void main(void) {
  gl_Position = projectOffset(u_anchor.xy, a_position + vec3(0.0, 0.0, u_anchor.z));
  gl_PointSize = u_point_size * u_dpr;
  v_color = a_color;
}
`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec4 v_color;
out vec4 fragColor;
void main(void) {
  float distanceToCenter = length(gl_PointCoord - 0.5);
  if (distanceToCenter > 0.5) discard;
  float edge = 1.0 - smoothstep(0.38, 0.5, distanceToCenter);
  fragColor = vec4(v_color.rgb, v_color.a * edge);
}
`;

export interface PointCloudOptions extends BaseLayerOptions {
  /** 内存点云，或 PLY / LAS / LAZ URL。 */
  data: PointCloudData | string;
  /** 点云锚点 [longitude, latitude, altitudeMeters?]。 */
  coordinates: [number, number] | [number, number, number];
  /** 点直径（CSS px），默认 2。 */
  pointDiameter?: number;
  /** 未提供逐点颜色时使用的颜色。 */
  fill?: ColorValue;
  /** 固定空间分块并按视距降低绘制点数，默认 false。 */
  lod?: boolean;
}

interface DrawableChunk {
  model: Model;
  center: PointCloudChunk['center'];
  counts: PointCloudChunk['counts'];
}

/** 点云图层：默认单 buffer，启用 LOD 时按固定空间块绘制。 */
export class PointCloudLayer implements Layer {
  readonly id: string;
  readonly visible: boolean;
  readonly pickable = false;
  private readonly anchor: [number, number, number];
  private readonly pointSize: number;
  private readonly input: PointCloudData | string;
  private readonly color: ColorValue;
  private readonly opacity: number;
  private readonly lod: boolean;
  private readonly resources = new ResourceTracker();
  private readonly chunks: DrawableChunk[] = [];

  constructor(options: PointCloudOptions) {
    this.id = resolveLayerId(options, 'point-cloud-layer');
    this.visible = resolveVisible(options);
    const [longitude, latitude, altitude = 0] = options.coordinates;
    if (![longitude, latitude, altitude].every(Number.isFinite)) {
      throw new Error('[l7] point-cloud.coordinates 必须是有限经纬度与高程');
    }
    this.anchor = [longitude, latitude, altitude];
    this.pointSize = options.pointDiameter ?? 2;
    this.input = options.data;
    this.color = options.fill ?? '#61dafb';
    this.opacity = resolveOpacity(options);
    this.lod = options.lod ?? false;
  }

  async build({ device }: LayerContext, signal?: AbortSignal): Promise<void> {
    this.resources.destroy();
    const data = typeof this.input === 'string'
      ? await loadPointCloud(this.input, signal)
      : this.input;
    signal?.throwIfAborted();
    const attributes = buildPointCloudAttributes(
      data,
      this.color,
      this.opacity,
    );
    this.chunks.length = 0;
    for (const [index, chunk] of buildPointCloudChunks(attributes, this.lod).entries()) {
      if (chunk.counts[2] === 0) continue;
      const model = this.resources.add(new Model(device, {
        id: `${this.id}-${index}`,
        vs: VERTEX,
        fs: FRAGMENT,
        topology: 'point-list',
        bufferLayout: [
          { name: 'a_position', stepMode: 'vertex', format: 'float32x3' },
          { name: 'a_color', stepMode: 'vertex', format: 'float32x4' },
        ],
        vertexCount: chunk.counts[2],
        attributes: {
          a_position: this.resources.add(device.createBuffer({ data: chunk.positions })),
          a_color: this.resources.add(device.createBuffer({ data: chunk.colors })),
        },
        parameters: {
          ...OVER_BLEND,
          depthWriteEnabled: true,
          depthCompare: 'less-equal',
        },
      }));
      this.chunks.push({ model, center: chunk.center, counts: chunk.counts });
    }
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const uniforms = {
      ...projectionUniforms(viewport),
      u_anchor: this.anchor,
      u_point_size: this.pointSize,
    };
    const metersPerUnit = viewport.metersPerUnit ?? 1;
    const projectOffset = (offset: [number, number, number]) => viewport.project(
      isCartesianProjection(viewport.projection)
        ? [this.anchor[0] + offset[0] / metersPerUnit, this.anchor[1] + offset[1] / metersPerUnit]
        : offsetLngLat(this.anchor, offset),
    );
    const anchorPixel = projectOffset([0, 0, 0]);
    const eastPixel = projectOffset([100, 0, 0]);
    const pixelsPerMeter = Math.hypot(
      eastPixel[0] - anchorPixel[0],
      eastPixel[1] - anchorPixel[1],
    ) / 100;
    const diagonal = Math.hypot(viewport.width, viewport.height);
    for (const chunk of this.chunks) {
      const pixel = projectOffset(chunk.center);
      if (
        pixel[0] < -64 || pixel[0] > viewport.width + 64 ||
        pixel[1] < -64 || pixel[1] > viewport.height + 64
      ) continue;
      const distanceRatio = Math.hypot(
        pixel[0] - viewport.width / 2,
        pixel[1] - viewport.height / 2,
      ) / diagonal;
      const model = chunk.model as Model & { props: { uniforms: Record<string, unknown> } };
      model.props.uniforms = uniforms;
      model.setVertexCount(this.lod
        ? selectPointCloudLod(chunk.counts, pixelsPerMeter, distanceRatio)
        : chunk.counts[2]);
      model.draw(renderPass);
    }
  }

  pick(): number | null {
    return null;
  }

  destroy(): void {
    this.resources.destroy();
    this.chunks.length = 0;
  }
}
