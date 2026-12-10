import { Model } from '@luma.gl/engine';
import type { Device, RenderPass } from '@luma.gl/core';
import type { Viewport } from '../../engine';
import type { DataTable } from '../../source';
import type { Layer, LayerContext, PickInfo, PickableLayerOptions } from '../layer';
import {
  buildPolygonMesh,
  containsProjectedPolygon,
  resolveColors,
  resolveFloats,
  type ColorValue,
  type AccessorValue,
} from '../utils';
import { readPolygons, type Point } from '../utils';
import {
  OVER_BLEND,
  PROJECT_GLSL,
  projectionUniforms,
  resolveLayerId,
  resolveOpacity,
  resolvePickable,
  resolveVisible,
} from '../utils';
import { ResourceTracker } from '../utils/resource-tracker';

const VERTEX = `#version 300 es
in vec3 a_pos;
in vec4 a_color;
in float a_shade;
out vec4 v_color;
${PROJECT_GLSL}
void main(void) {
  gl_Position = projectPosition(a_pos.xy, a_pos.z);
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

export interface PolygonOptions extends PickableLayerOptions {
  /** 十六进制颜色或 RGBA 0-1 元组；支持按要素映射 */
  getFillColor?: AccessorValue<ColorValue>;
  /** 挤出高度（米）；提供该配置时默认开启挤出。 */
  getElevation?: AccessorValue<number>;
  /** 是否生成顶面与侧墙；默认在配置 getElevation 时开启。 */
  extruded?: boolean;
}

/** 面图层：Polygon / MultiPolygon → earcut 三角剖分填充（deck.gl SolidPolygonLayer 同款方案）。 */
export class PolygonLayer implements Layer {
  readonly id: string;
  readonly data: DataTable;
  readonly visible: boolean;
  readonly pickable: boolean;
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
  /** 逐要素多边形（经纬度），CPU 拾取复用 */
  private readonly polygons: Point[][][][];
  private readonly colors: Float32Array;
  private readonly elevations: Float32Array;
  private readonly extruded: boolean;
  private readonly resources = new ResourceTracker();
  private device: Device | null = null;
  private globe = false;
  private model: Model | null = null;

  constructor(data: DataTable, options: PolygonOptions = {}) {
    this.id = resolveLayerId(options, 'polygon-layer');
    this.data = data;
    this.visible = resolveVisible(options);
    this.pickable = resolvePickable(options);
    this.onHover = options.onHover;
    this.onClick = options.onClick;
    this.polygons = readPolygons(data);
    this.extruded = options.extruded ?? options.getElevation !== undefined;
    this.colors = resolveColors(
      data,
      options.getFillColor ?? '#1890ff',
      resolveOpacity(options),
    );
    this.elevations = resolveFloats(data, options.getElevation ?? 0);
  }

  build({ device, viewport }: LayerContext): void {
    this.device = device;
    this.buildModel(device, viewport.projection === 'globe');
  }

  private buildModel(device: Device, globe: boolean): void {
    this.resources.destroy();
    this.model = null;
    this.globe = globe;
    const mesh = buildPolygonMesh(this.polygons, this.elevations, this.extruded, globe);
    if (mesh.positions.length === 0) return;
    const vertColors = new Float32Array(mesh.featureIndexes.length * 4);
    for (let index = 0; index < mesh.featureIndexes.length; index++) {
      const featureIndex = mesh.featureIndexes[index];
      vertColors.set(this.colors.subarray(featureIndex * 4, featureIndex * 4 + 4), index * 4);
    }
    this.model = this.resources.add(new Model(device, {
      id: this.id,
      vs: VERTEX,
      fs: FRAGMENT,
      topology: 'triangle-list',
      bufferLayout: [
        { name: 'a_pos', stepMode: 'vertex', format: 'float32x3' },
        { name: 'a_color', stepMode: 'vertex', format: 'float32x4' },
        { name: 'a_shade', stepMode: 'vertex', format: 'float32' },
      ],
      vertexCount: mesh.positions.length / 3,
      attributes: {
        a_pos: this.resources.add(device.createBuffer({ data: mesh.positions })),
        a_color: this.resources.add(device.createBuffer({ data: vertColors })),
        a_shade: this.resources.add(device.createBuffer({ data: mesh.shades })),
      },
      parameters: {
        ...OVER_BLEND,
        depthWriteEnabled: this.extruded,
        depthCompare: 'less-equal',
      },
    }));
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const globe = viewport.projection === 'globe';
    if (this.device && globe !== this.globe) this.buildModel(this.device, globe);
    const model = this.model;
    if (!model) return;
    (model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms =
      projectionUniforms(viewport);
    model.draw(renderPass);
  }

  /** 屏幕空间偶奇规则：所有环统一计数，洞自动抵消。 */
  pick(pixel: [number, number], viewport: Viewport): number | null {
    for (let f = 0; f < this.polygons.length; f++) {
      let inside = false;
      for (const rings of this.polygons[f]) {
        if (containsProjectedPolygon(rings, pixel, viewport)) inside = !inside;
      }
      if (inside) return f;
    }
    return null;
  }

  destroy(): void {
    this.resources.destroy();
    this.device = null;
    this.model = null;
  }
}
