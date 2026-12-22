import type { RenderPass } from '@luma.gl/core';
import { Model } from '@luma.gl/engine';
import type { RenderViewport, Viewport } from '../../engine';
import { assert } from '../../utils/assert';
import type { PickableLayerOptions, Layer, LayerContext, PickInfo } from '../layer';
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
  resolvePickable,
  resolveVisible,
  selectPointCloudLod,
  type ColorValue,
  type PointCloudData,
  type PointCloudChunk,
} from '../utils';
import { pointCloudMatrix } from '../utils/point-cloud-picking';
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

export interface PointCloudOptions extends PickableLayerOptions {
  /** In-memory point cloud, or a PLY / LAS / LAZ URL. */
  data: PointCloudData | string;
  /** Point cloud anchor [longitude, latitude, altitudeMeters?]. */
  coordinates: [number, number] | [number, number, number];
  /** Point radius (CSS px), defaults to 1. */
  radius?: number;
  /** Color used when no per-point colors are provided. */
  fill?: ColorValue;
  /** Chunks space on fixed boundaries and reduces drawn points with view distance, defaults to false. */
  lod?: boolean;
}

interface DrawableChunk {
  model: Model;
  center: PointCloudChunk['center'];
  counts: PointCloudChunk['counts'];
  picking?: PointCloudChunk;
  drawnCount: number;
}

/** Point cloud layer: single buffer by default; draws by fixed spatial chunks when LOD is enabled. */
export class PointCloudLayer implements Layer {
  readonly id: string;
  readonly visible: boolean;
  readonly pickable: boolean;
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
  private readonly anchor: [number, number, number];
  private readonly radius: number;
  private readonly input: PointCloudData | string;
  private readonly color: ColorValue;
  private readonly opacity: number;
  private readonly lod: boolean;
  private readonly resources = new ResourceTracker();
  private readonly chunks: DrawableChunk[] = [];

  constructor(options: PointCloudOptions) {
    this.id = resolveLayerId(options, 'point-cloud-layer');
    this.visible = resolveVisible(options);
    this.pickable = resolvePickable(options);
    this.onHover = options.onHover;
    this.onClick = options.onClick;
    const [longitude, latitude, altitude = 0] = options.coordinates;
    assert([longitude, latitude, altitude].every(Number.isFinite), 'point-cloud.coordinates must contain finite longitude, latitude, and altitude');
    this.anchor = [longitude, latitude, altitude];
    this.radius = options.radius ?? 1;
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
    for (const [index, chunk] of buildPointCloudChunks(attributes, this.lod, this.pickable).entries()) {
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
      this.chunks.push({
        model, center: chunk.center, counts: chunk.counts, drawnCount: 0,
        picking: this.pickable ? chunk : undefined,
      });
    }
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const uniforms = {
      ...projectionUniforms(viewport),
      u_anchor: this.anchor,
      u_point_size: this.radius * 2,
    };
    const metersPerUnit = viewport.metersPerUnit ?? 1;
    const projectOffset = (offset: [number, number, number]) => viewport.project(
      viewport.projection === 'cartesian'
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
      chunk.drawnCount = 0;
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
      chunk.drawnCount = this.lod
        ? selectPointCloudLod(chunk.counts, pixelsPerMeter, distanceRatio)
        : chunk.counts[2];
      model.setVertexCount(chunk.drawnCount);
      model.draw(renderPass);
    }
  }

  pick([pixelX, pixelY]: [number, number], viewport: Viewport): number | null {
    if (!this.pickable) return null;
    const m = pointCloudMatrix(this.anchor, viewport as RenderViewport);
    const radiusSq = (this.radius * viewport.dpr) ** 2;
    let closest = 1;
    let hit: number | null = null;
    for (const { picking, drawnCount } of this.chunks) {
      if (!picking) continue;
      for (let index = 0; index < drawnCount; index++) {
        if (picking.colors[index * 4 + 3] === 0) continue;
        const x = picking.positions[index * 3];
        const y = picking.positions[index * 3 + 1];
        const z = picking.positions[index * 3 + 2];
        const w = m[3] * x + m[7] * y + m[11] * z + m[15];
        if (w <= 0) continue;
        const depth = (m[2] * x + m[6] * y + m[10] * z + m[14]) / w;
        if (depth < -1 || depth > closest) continue;
        const ndcX = (m[0] * x + m[4] * y + m[8] * z + m[12]) / w;
        const ndcY = (m[1] * x + m[5] * y + m[9] * z + m[13]) / w;
        if (Math.abs(ndcX) > 1 || Math.abs(ndcY) > 1) continue;
        const dx = pixelX - (ndcX + 1) * viewport.width / 2;
        const dy = pixelY - (1 - ndcY) * viewport.height / 2;
        if (dx * dx + dy * dy <= radiusSq) {
          closest = depth;
          hit = picking.indexes?.[index] ?? index;
        }
      }
    }
    return hit;
  }

  destroy(): void {
    this.resources.destroy();
    this.chunks.length = 0;
  }
}
