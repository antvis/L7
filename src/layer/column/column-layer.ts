import { isCartesianProjection } from '../../utils/viewport';
import { Model } from '@luma.gl/engine';
import type { RenderPass } from '@luma.gl/core';
import type { Viewport, WebMercatorViewport } from '../../engine';
import type { DataTable } from '../../source';
import type { Layer, LayerContext, PickInfo, PickableLayerOptions } from '../layer';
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
import { ResourceTracker } from '../utils/resource-tracker';

const VERTEX = `#version 300 es
in vec2 a_pos;
in float a_elevation;
in float a_radius;
in vec4 a_color;
in vec3 a_corner;
in float a_shade;
out vec4 v_color;
${PROJECT_GLSL}
void main(void) {
  gl_Position = projectOffset(a_pos, vec3(a_corner.xy * a_radius, a_corner.z * a_elevation));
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

export interface ColumnOptions extends PickableLayerOptions {
  /** 方柱顶面高程（米），默认 100；底面固定在 Z=0。 */
  elevation?: AccessorValue<number>;
  /** 方柱底面中心到边的距离（米），默认 50。 */
  radius?: AccessorValue<number>;
  fill?: AccessorValue<ColorValue>;
}

/** Point 数据的方柱 v1：高度和底面半宽均使用米。 */
export class ColumnLayer implements Layer {
  readonly id: string;
  readonly data: DataTable;
  readonly visible: boolean;
  readonly pickable: boolean;
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
  private readonly positions: Float32Array;
  private readonly elevations: Float32Array;
  private readonly radii: Float32Array;
  private readonly colors: Float32Array;
  private readonly resources = new ResourceTracker();
  private model: Model | null = null;

  constructor(data: DataTable, options: ColumnOptions = {}) {
    this.id = resolveLayerId(options, 'column-layer');
    this.data = data;
    this.visible = resolveVisible(options);
    this.pickable = resolvePickable(options);
    this.onHover = options.onHover;
    this.onClick = options.onClick;
    this.positions = extractPositions(data);
    this.elevations = resolveFloats(data, options.elevation ?? 100);
    this.radii = resolveFloats(data, options.radius ?? 50);
    this.colors = resolveColors(
      data,
      options.fill ?? '#1890ff',
      resolveOpacity(options),
    );
  }

  build({ device }: LayerContext): void {
    if (this.positions.length === 0) return;
    this.resources.destroy();
    const geometry = buildColumnVertices();
    this.model = this.resources.add(new Model(device, {
      id: this.id,
      vs: VERTEX,
      fs: FRAGMENT,
      topology: 'triangle-list',
      isInstanced: true,
      bufferLayout: [
        { name: 'a_pos', stepMode: 'instance', format: 'float32x2' },
        { name: 'a_elevation', stepMode: 'instance', format: 'float32' },
        { name: 'a_radius', stepMode: 'instance', format: 'float32' },
        { name: 'a_color', stepMode: 'instance', format: 'float32x4' },
        { name: 'a_corner', stepMode: 'vertex', format: 'float32x3' },
        { name: 'a_shade', stepMode: 'vertex', format: 'float32' },
      ],
      vertexCount: geometry.shades.length,
      instanceCount: this.data.length,
      attributes: {
        a_pos: this.resources.add(device.createBuffer({ data: this.positions })),
        a_elevation: this.resources.add(device.createBuffer({ data: this.elevations })),
        a_radius: this.resources.add(device.createBuffer({ data: this.radii })),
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
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    if (!this.model) return;
    (this.model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms =
      projectionUniforms(viewport as WebMercatorViewport);
    this.model.draw(renderPass);
  }

  pick(pixel: [number, number], viewport: Viewport): number | null {
    for (let index = this.data.length - 1; index >= 0; index--) {
      const longitude = this.positions[index * 2];
      const latitude = this.positions[index * 2 + 1];
      if ((viewport.projectDepth?.([longitude, latitude]) ?? 0) > 1) continue;
      const center = viewport.project([longitude, latitude]);
      const lngOffset = isCartesianProjection(viewport.projection)
        ? this.radii[index] / (viewport.metersPerUnit ?? 1)
        : this.radii[index] / (111_320 * Math.max(Math.cos(latitude * Math.PI / 180), 0.01));
      const edge = viewport.project([longitude + lngOffset, latitude]);
      const radius = Math.max(3, Math.hypot(edge[0] - center[0], edge[1] - center[1]));
      if (Math.hypot(pixel[0] - center[0], pixel[1] - center[1]) <= radius) return index;
    }
    return null;
  }

  destroy(): void {
    this.resources.destroy();
    this.model = null;
  }
}
