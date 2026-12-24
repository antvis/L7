import { Model } from '@luma.gl/engine';
import type { RenderPass } from '@luma.gl/core';
import type { RenderViewport, Viewport } from '../../engine';
import type { DataTable } from '../../source';
import type { Layer, LayerContext, MeshPick, PickInfo, PickableLayerOptions } from '../layer';
import {
  buildColumnVertices,
  extractPositions,
  OVER_BLEND,
  PROJECT_GLSL,
  projectionUniforms,
  resolveColors,
  resolveFloats,
  resolveLayerId,
  resolveOpacity,
  resolvePickable,
  resolveVisible,
  type AccessorValue,
  type ColorValue,
} from '../utils';
import { buildColumnEdges, buildCylinderVertices } from '../utils/column';
import { ResourceTracker } from '../utils/resource-tracker';
import { meshPickPoint, meshTriangleDepth, meshVertexClip } from '../utils/mesh-pick';
import { ElevationScale, type ElevationScaleOptions } from '../utils/elevation-scale';

const VERTEX = `#version 300 es
in vec2 a_pos;
in float a_elevation;
in float a_radius;
in vec4 a_color;
in vec3 a_corner;
in float a_shade;
out vec4 v_color;
uniform float u_elevation_scale;
${PROJECT_GLSL}
void main(void) {
  gl_Position = projectOffset(a_pos, vec3(a_corner.xy * a_radius, a_corner.z * a_elevation * u_elevation_scale));
  v_color = vec4(a_color.rgb * a_shade, a_color.a);
}
`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec4 v_color;
out vec4 fragColor;
void main(void) {
  fragColor = v_color;
}
`;

const STROKE_VERTEX = `#version 300 es
in vec2 a_pos;
in float a_elevation;
in float a_radius;
in vec3 a_start;
in vec3 a_end;
in float a_stroke_width;
in vec4 a_color;
out float v_offset;
flat out float v_half_width;
flat out vec4 v_color;
uniform float u_elevation_scale;
${PROJECT_GLSL}
vec4 projectCorner(vec3 corner) {
  return projectOffset(a_pos, vec3(corner.xy * a_radius, corner.z * a_elevation * u_elevation_scale));
}
void main(void) {
  gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  v_offset = 0.0;
  v_half_width = a_stroke_width * u_dpr * 0.5;
  v_color = a_color;
  if (v_half_width <= 0.0 || a_color.a <= 0.0) return;

  vec4 start = projectCorner(a_start);
  vec4 end = projectCorner(a_end);
  // Clip against the near plane before dividing by w.
  float nearStart = start.z + start.w;
  float nearEnd = end.z + end.w;
  if (nearStart < 0.0 && nearEnd < 0.0) return;
  if (nearStart < 0.0) start = mix(start, end, nearStart / (nearStart - nearEnd));
  if (nearEnd < 0.0) end = mix(end, start, nearEnd / (nearEnd - nearStart));
  if (start.w <= 0.0 || end.w <= 0.0) return;

  vec2 delta = (end.xy / end.w - start.xy / start.w) * u_viewport;
  float lengthPx = length(delta);
  if (lengthPx < 1e-5) return;
  vec2 normal = vec2(-delta.y, delta.x) / lengthPx;
  int corner = gl_VertexID % 6;
  vec4 clip = (corner == 0 || corner == 1 || corner == 3) ? start : end;
  float offset = (corner == 0 || corner == 2 || corner == 5 ? -1.0 : 1.0) * (v_half_width + 0.5);
  clip.xy += 2.0 * offset * normal / u_viewport * clip.w;
  // Bias coplanar edges toward the camera while retaining depth occlusion.
  clip.z = max(-clip.w, clip.z - 1e-7 * clip.w);
  gl_Position = clip;
  v_offset = offset * clip.w;
}
`;

const STROKE_FRAGMENT = `#version 300 es
precision highp float;
in float v_offset;
flat in float v_half_width;
flat in vec4 v_color;
out vec4 fragColor;
void main(void) {
  float coverage = clamp(v_half_width + 0.5 - abs(v_offset * gl_FragCoord.w), 0.0, 1.0);
  fragColor = vec4(v_color.rgb, v_color.a * coverage);
}
`;

export interface ColumnOptions extends PickableLayerOptions, ElevationScaleOptions {
  /** Column shape, defaults to a box. */
  shape?: 'square' | 'cylinder';
  /** Column top elevation (meters), defaults to 100; the base stays at Z=0. */
  elevation?: AccessorValue<number>;
  /** Distance from the base center to the edge (meters), defaults to 50. */
  radius?: AccessorValue<number>;
  fill?: AccessorValue<ColorValue>;
  /** Visible edge color, defaults to black. */
  stroke?: AccessorValue<ColorValue>;
  /** Edge width in CSS pixels, defaults to 0. */
  strokeWidth?: AccessorValue<number>;
}

/** 3D columns for Point data; height and radius are both in meters. */
export class ColumnLayer implements Layer {
  readonly id: string;
  readonly data: DataTable;
  readonly visible: boolean;
  readonly pickable: boolean;
  readonly elevationScale: ElevationScale;
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
  private readonly positions: Float32Array;
  private readonly elevations: Float32Array;
  private readonly radii: Float32Array;
  private readonly colors: Float32Array;
  private readonly resources = new ResourceTracker();
  private readonly geometry: ReturnType<typeof buildColumnVertices>;
  private readonly stroke?: {
    colors: Float32Array;
    widths: Float32Array;
    edges: ReturnType<typeof buildColumnEdges>;
  };
  private model: Model | null = null;
  private strokeModel: Model | null = null;
  private projectedMesh?: { viewport: Viewport; scale: number; vertices: Float64Array };
  private invalidate?: LayerContext['invalidate'];

  constructor(data: DataTable, options: ColumnOptions = {}) {
    this.id = resolveLayerId(options, 'column-layer');
    this.elevationScale = new ElevationScale(options);
    const cylinder = options.shape === 'cylinder';
    this.geometry = cylinder ? buildCylinderVertices() : buildColumnVertices();
    this.data = data;
    this.visible = resolveVisible(options);
    this.pickable = resolvePickable(options);
    this.onHover = options.onHover;
    this.onClick = options.onClick;
    this.positions = extractPositions(data);
    this.elevations = resolveFloats(data, options.elevation ?? 100);
    this.radii = resolveFloats(data, options.radius ?? 50);
    const opacity = resolveOpacity(options);
    this.colors = resolveColors(data, options.fill ?? '#1890ff', opacity);
    if (options.strokeWidth !== undefined && options.strokeWidth !== 0) {
      this.stroke = {
        widths: resolveFloats(data, options.strokeWidth),
        colors: resolveColors(data, options.stroke ?? '#000000', opacity),
        edges: buildColumnEdges(cylinder),
      };
    }
  }

  build({ device, invalidate }: LayerContext): void {
    if (this.positions.length === 0) return;
    this.resources.destroy();
    this.invalidate = invalidate;
    const { geometry, stroke } = this;
    const instanceLayout = [
      { name: 'a_pos', stepMode: 'instance', format: 'float32x2' },
      { name: 'a_elevation', stepMode: 'instance', format: 'float32' },
      { name: 'a_radius', stepMode: 'instance', format: 'float32' },
      { name: 'a_color', stepMode: 'instance', format: 'float32x4' },
    ] as const;
    const instanceAttributes = {
      a_pos: this.resources.add(device.createBuffer({ data: this.positions })),
      a_elevation: this.resources.add(device.createBuffer({ data: this.elevations })),
      a_radius: this.resources.add(device.createBuffer({ data: this.radii })),
    };
    this.model = this.resources.add(new Model(device, {
      id: this.id,
      vs: VERTEX,
      fs: FRAGMENT,
      topology: 'triangle-list',
      isInstanced: true,
      bufferLayout: [
        ...instanceLayout,
        { name: 'a_corner', stepMode: 'vertex', format: 'float32x3' },
        { name: 'a_shade', stepMode: 'vertex', format: 'float32' },
      ],
      vertexCount: geometry.shades.length,
      instanceCount: this.data.length,
      attributes: {
        ...instanceAttributes,
        a_color: this.resources.add(device.createBuffer({ data: this.colors })),
        a_corner: this.resources.add(device.createBuffer({ data: geometry.corners })),
        a_shade: this.resources.add(device.createBuffer({ data: geometry.shades })),
      },
      parameters: {
        ...OVER_BLEND,
        depthWriteEnabled: true,
        depthCompare: 'less-equal',
      },
    }));
    if (stroke) {
      this.strokeModel = this.resources.add(new Model(device, {
        id: `${this.id}-stroke`,
        vs: STROKE_VERTEX,
        fs: STROKE_FRAGMENT,
        topology: 'triangle-list',
        isInstanced: true,
        bufferLayout: [
          ...instanceLayout,
          { name: 'a_stroke_width', stepMode: 'instance', format: 'float32' },
          { name: 'a_start', stepMode: 'vertex', format: 'float32x3' },
          { name: 'a_end', stepMode: 'vertex', format: 'float32x3' },
        ],
        vertexCount: stroke.edges.starts.length / 3,
        instanceCount: this.data.length,
        attributes: {
          ...instanceAttributes,
          a_color: this.resources.add(device.createBuffer({ data: stroke.colors })),
          a_stroke_width: this.resources.add(device.createBuffer({ data: stroke.widths })),
          a_start: this.resources.add(device.createBuffer({ data: stroke.edges.starts })),
          a_end: this.resources.add(device.createBuffer({ data: stroke.edges.ends })),
        },
        parameters: { ...OVER_BLEND, depthWriteEnabled: false, depthCompare: 'less-equal' },
      }));
    }
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    if (!this.model) return;
    const uniforms = {
      ...projectionUniforms(viewport),
      u_elevation_scale: this.elevationScale.sample(this.invalidate),
    };
    (this.model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms = uniforms;
    this.model.draw(renderPass);
    if (this.strokeModel) {
      (this.strokeModel as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms = uniforms;
      this.strokeModel.draw(renderPass);
    }
  }

  pick(pixel: [number, number], viewport: Viewport): number | null {
    return this.pickDepth(pixel, viewport)?.featureIndex ?? null;
  }

  pickDepth(pixel: [number, number], viewport: Viewport): MeshPick | null {
    if (!('viewProjectionMatrix' in viewport)) return null;
    const count = this.geometry.shades.length;
    const scale = this.elevationScale.value;
    if (this.projectedMesh?.viewport !== viewport || this.projectedMesh.scale !== scale) {
      const vertices = new Float64Array(this.data.length * count * 4);
      const corners = this.geometry.corners;
      for (let index = 0; index < this.data.length; index++) {
        const center: [number, number] = [this.positions[index * 2], this.positions[index * 2 + 1]];
        const radius = this.radii[index];
        const elevation = this.elevations[index] * scale;
        for (let corner = 0; corner < count; corner++) {
          const offset = corner * 3;
          vertices.set(meshVertexClip(viewport as RenderViewport, center, corners[offset + 2] * elevation,
            corners[offset] * radius, corners[offset + 1] * radius), (index * count + corner) * 4);
        }
      }
      this.projectedMesh = { viewport, scale, vertices };
    }
    const { vertices } = this.projectedMesh;
    const point = meshPickPoint(pixel, viewport);
    let depth = Infinity;
    let feature: number | null = null;
    for (let index = this.data.length - 1; index >= 0; index--) {
      const start = index * count * 4;
      for (let corner = 0; corner < count; corner += 3) {
        const candidate = meshTriangleDepth(vertices, start + corner * 4, point);
        if (candidate < depth) {
          depth = candidate;
          feature = index;
        }
      }
    }
    return feature === null ? null : { featureIndex: feature, depth };
  }

  destroy(): void {
    this.resources.destroy();
    this.model = null;
    this.strokeModel = null;
    this.projectedMesh = undefined;
    this.invalidate = undefined;
  }
}
