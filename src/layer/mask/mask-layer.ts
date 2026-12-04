import { Model } from '@luma.gl/engine';
import type { Device, RenderPass } from '@luma.gl/core';
import type { Viewport } from '../../engine';
import type { DataTable } from '../../source';
import type { BaseLayerOptions, Layer } from '../layer';
import {
  buildPolygonMesh,
  OVER_BLEND,
  PROJECT_GLSL,
  projectionUniforms,
  readPolygons,
  resolveLayerId,
  resolveOpacity,
  resolveVisible,
  type ColorValue,
  type Point,
} from '../utils';
import { parseColor } from '../../utils/color';
import { ResourceTracker } from '../utils/resource-tracker';

// 屏幕空间偶奇测试的最大环顶点数（uniform 数组上限）
const MAX_RING = 128;

// 全屏三角形（无属性），对遮罩多边形外铺暗幕
const VERTEX = `#version 300 es
out vec2 v_uv;
void main(void) {
  vec2 pos = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  v_uv = (pos + 1.0) * 0.5;
  gl_Position = vec4(pos, 0.0, 1.0);
}
`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 v_uv;
uniform vec2 u_ring[${MAX_RING}];  // 环顶点（屏幕物理像素）
uniform int u_ringLen;
uniform vec2 u_screen;
uniform vec4 u_color;
out vec4 fragColor;
void main(void) {
  // v_uv 由 NDC 推导（y=1 为屏幕顶），u_ring 为屏幕 CSS 方向（y 向下），
  // 翻转 v_uv.y 统一到 CSS 方向后再做偶奇测试
  vec2 p = vec2(v_uv.x, 1.0 - v_uv.y) * u_screen;
  bool inside = false;
  for (int i = 0; i < ${MAX_RING}; i++) {
    if (i >= u_ringLen) break;
    int j = (i + u_ringLen - 1) % u_ringLen;
    vec2 a = u_ring[j];
    vec2 b = u_ring[i];
    if ((a.y > p.y) != (b.y > p.y) &&
        p.x < (b.x - a.x) * (p.y - a.y) / (b.y - a.y) + a.x) {
      inside = !inside;
    }
  }
  if (inside) discard;
  fragColor = u_color;
}
`;

const MASK_VERTEX = `#version 300 es
in vec3 a_pos;
${PROJECT_GLSL}
void main(void) {
  gl_Position = projectPosition(a_pos.xy, 0.0);
}
`;

const MASK_FRAGMENT = `#version 300 es
precision highp float;
out vec4 fragColor;
void main(void) {
  fragColor = vec4(0.0);
}
`;

export interface MaskOptions extends BaseLayerOptions {
  /** 暗幕颜色（含透明度），默认 #00000080 */
  color?: ColorValue;
  /** 开启裁剪时指定目标图层 id；不配置时保持暗幕聚光模式。 */
  targetIds?: string[];
  /** 保留目标图层在多边形内部或外部的部分，默认 inside。 */
  clipMode?: 'inside' | 'outside';
}

/**
 * 聚光遮罩图层：首个要素多边形外铺暗幕，多边形内透出（聚光高亮）。
 * 暗幕压暗其下所有内容，放在图层栈前部可保持 L7 图层明亮。
 */
export class MaskLayer implements Layer {
  readonly id: string;
  readonly data: DataTable;
  readonly visible: boolean;
  readonly pickable = false;
  onHover?: never;
  onClick?: never;
  readonly maskTargets?: readonly string[];
  readonly maskMode?: 'inside' | 'outside';
  private readonly polygons: Point[][][];
  private readonly ring: Point[];
  private readonly maskPositions: Float32Array;
  private readonly projectedRing = new Float32Array(MAX_RING * 2);
  private readonly veil: [number, number, number, number];
  private readonly resources = new ResourceTracker();
  private model: Model | null = null;
  private maskModel: Model | null = null;

  constructor(data: DataTable, options: MaskOptions = {}) {
    this.id = resolveLayerId(options, 'mask-layer');
    this.data = data;
    this.visible = resolveVisible(options);
    const polygons = readPolygons(data);
    if (polygons.length === 0 || polygons[0].length === 0) {
      throw new Error('[l7] mask 图层需要至少一个 Polygon 要素');
    }
    this.polygons = polygons[0];
    // 聚光语义只取首个要素外环（洞与多多边形留待迭代）
    this.ring = polygons[0][0][0];
    if (!options.targetIds && this.ring.length > MAX_RING) {
      throw new Error(`[l7] mask 外环最多支持 ${MAX_RING} 个顶点`);
    }
    this.veil = parseColor(options.color ?? '#00000080');
    const opacity = resolveOpacity(options);
    this.veil[3] *= opacity;
    if (options.targetIds) {
      if (options.targetIds.length === 0 || options.targetIds.some((id) => id.trim().length === 0)) {
        throw new Error('[l7] mask.targetIds 需要至少一个非空图层 id');
      }
      this.maskTargets = [...new Set(options.targetIds)];
      this.maskMode = options.clipMode ?? 'inside';
    }
    this.maskPositions = buildPolygonMesh([polygons[0]], [0], false).positions;
  }

  build(device: Device): void {
    this.resources.destroy();
    if (this.maskTargets) {
      this.maskModel = this.resources.add(new Model(device, {
        id: `${this.id}-stencil`,
        vs: MASK_VERTEX,
        fs: MASK_FRAGMENT,
        topology: 'triangle-list',
        bufferLayout: [{ name: 'a_pos', stepMode: 'vertex', format: 'float32x3' }],
        vertexCount: this.maskPositions.length / 3,
        attributes: {
          a_pos: this.resources.add(device.createBuffer({ data: this.maskPositions })),
        },
        parameters: {
          colorMask: 0,
          depthWriteEnabled: false,
          depthCompare: 'always',
          stencilReadMask: 0xff,
          stencilWriteMask: 0xff,
          stencilCompare: 'always',
          stencilPassOperation: 'replace',
        },
      }));
      return;
    }
    this.model = this.resources.add(new Model(device, {
      id: this.id,
      vs: VERTEX,
      fs: FRAGMENT,
      topology: 'triangle-list',
      vertexCount: 3,
      bindings: undefined,
      parameters: OVER_BLEND,
    }));
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const model = this.model;
    if (!model) return;
    // 环投影到屏幕像素随帧更新（相机变化自动跟随）
    for (let i = 0; i < this.ring.length; i++) {
      const [x, y] = viewport.project(this.ring[i]);
      this.projectedRing[i * 2] = x;
      this.projectedRing[i * 2 + 1] = y;
    }
    (model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms = {
      u_ring: this.projectedRing,
      u_ringLen: this.ring.length,
      u_screen: [viewport.width, viewport.height],
      u_color: this.veil,
    };
    model.draw(renderPass);
  }

  drawMask(renderPass: RenderPass, viewport: Viewport): void {
    if (!this.maskModel) return;
    (this.maskModel as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms =
      projectionUniforms(viewport);
    this.maskModel.draw(renderPass);
  }

  containsMaskPoint(pixel: [number, number], viewport: Viewport): boolean {
    for (const rings of this.polygons) {
      let inside = false;
      for (const ring of rings) {
        if (ring.length < 3) continue;
        let previous = viewport.project(ring[ring.length - 1]);
        for (const point of ring) {
          const current = viewport.project(point);
          if (
            previous[1] > pixel[1] !== current[1] > pixel[1] &&
            pixel[0] <
              ((current[0] - previous[0]) * (pixel[1] - previous[1])) /
                (current[1] - previous[1]) +
                previous[0]
          ) {
            inside = !inside;
          }
          previous = current;
        }
      }
      if (inside) return true;
    }
    return false;
  }

  /** 遮罩为全屏暗幕，无要素可拾取。 */
  pick(): number | null {
    return null;
  }

  destroy(): void {
    this.resources.destroy();
    this.model = null;
    this.maskModel = null;
  }
}
