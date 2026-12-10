import { Model } from '@luma.gl/engine';
import type { RenderPass } from '@luma.gl/core';
import type { Viewport, WebMercatorViewport } from '../../engine';
import type { DataTable } from '../../source';
import type { Layer, LayerContext, PickInfo, PickableLayerOptions } from '../layer';
import {
  extractPositions,
  OVER_BLEND,
  projectionUniforms,
  PROJECT_GLSL,
  resolveAccessor,
  resolveColors,
  resolveFloats,
  resolveLayerId,
  resolveOpacity,
  resolvePickable,
  resolveVisible,
  type AccessorValue,
  type ColorValue,
} from '../utils';
import { parseColor } from '../../utils/color';
import { pickNearest } from '../point/pick';
import { buildTextAtlas, centeredBaseline, totalAdvance } from './atlas';
import { ResourceTracker } from '../utils/resource-tracker';
import { pickSymbol, type ScreenPair, type SymbolBounds } from '../utils/symbol-layout';

// 每字符 6 顶点（2 三角形）的 UV 角序列
const CHAR_UVS = new Float32Array([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1]);

// SDF 图集基准字号（shader 中按要素尺寸缩放）
const ATLAS_FONT_SIZE = 24;
const VERTEX = `#version 300 es
in vec2 a_pos;
in vec4 a_rect;   // 相对锚点 [x, y, w, h]（atlas 字号系）
in vec2 a_uv;     // 角点 0/1
in vec4 a_tlbr;   // 图集 UV
in vec3 a_transform;
in vec4 a_color;
out vec2 v_uv;
out vec4 v_color;
${PROJECT_GLSL}
void main(void) {
  vec2 px = a_rect.xy + a_uv * a_rect.zw;
  vec3 screen = projectToScreen(a_pos);
  screen.xy += (px * a_transform.z + a_transform.xy) * u_dpr;
  gl_Position = screenToNdc(screen);
  v_uv = mix(a_tlbr.xy, a_tlbr.zw, a_uv);
  v_color = a_color;
}
`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 v_uv;
in vec4 v_color;
uniform sampler2D u_atlas;
uniform vec4 u_outline;
out vec4 fragColor;
void main(void) {
  float d = texture(u_atlas, v_uv).r;
  // tiny-sdf 编码中字形内值高，当前 cutoff 使边缘位于 0.75
  float fill = smoothstep(0.65, 0.85, d);
  // 描边环：边缘外一圈（≈2px @atlas 字号），u_outline.a = 0 时退化为纯字面
  float ring = smoothstep(0.45, 0.75, d);
  float hasOutline = step(0.001, u_outline.a);
  float alpha = mix(fill, max(fill, ring), hasOutline);
  vec4 col = mix(u_outline, v_color, fill);
  fragColor = vec4(col.rgb, col.a * alpha);
}
`;

export interface TextOptions extends PickableLayerOptions {
  /** 文本内容；支持按要素映射 */
  getText: AccessorValue<string>;
  /** 字号（px），默认 14；支持按要素映射 */
  getSize?: AccessorValue<number>;
  /** 字体族，默认 sans-serif */
  fontFamily?: string;
  /** 字重，默认 normal */
  fontWeight?: string;
  /** 十六进制颜色或 RGBA 0-1 元组，默认 #333333；支持按要素映射 */
  getColor?: AccessorValue<ColorValue>;
  /** 描边颜色（halo，深色描边保证文字在影像/热力背景上可读），默认无描边；v1 图层级常量 */
  outlineColor?: ColorValue;
  /** 归一化锚点 [x, y]，从左上角 [0, 0] 到右下角 [1, 1]，默认居中。 */
  getAnchor?: AccessorValue<ScreenPair>;
  /** CSS 像素偏移 [x, y]，向右和向下为正。 */
  getOffset?: AccessorValue<ScreenPair>;
}

/** 文字图层：tiny-sdf 生成 SDF 图集，逐字符屏幕空间 quad（deck.gl TextLayer 同款方案）。 */
export class TextLayer implements Layer {
  readonly id: string;
  readonly data: DataTable;
  readonly visible: boolean;
  readonly pickable: boolean;
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
  private readonly texts: string[];
  private readonly charSet: string[];
  private readonly fontFamily: string;
  private readonly fontWeight: string;
  private readonly positions: Float32Array;
  private readonly sizes: Float32Array;
  private readonly colors: Float32Array;
  private readonly anchors: ScreenPair[];
  private readonly offsets: ScreenPair[];
  private readonly customLayout: boolean;
  private bounds: (SymbolBounds | undefined)[] = [];
  /** 描边色（halo），[0,0,0,0] 表示无描边 */
  private readonly outline: [number, number, number, number];
  private readonly resources = new ResourceTracker();
  private model: Model | null = null;

  constructor(data: DataTable, options: TextOptions) {
    this.id = resolveLayerId(options, 'text-layer');
    this.data = data;
    this.visible = resolveVisible(options);
    this.pickable = resolvePickable(options);
    this.onHover = options.onHover;
    this.onClick = options.onClick;
    this.fontFamily = options.fontFamily ?? 'sans-serif';
    this.fontWeight = options.fontWeight ?? 'normal';
    this.texts = resolveAccessor<string>(data, options.getText);
    if (this.texts.some((text) => typeof text !== 'string')) {
      throw new Error('[l7] text.getText 只能产生字符串');
    }
    this.positions = extractPositions(data);
    this.sizes = resolveFloats(data, options.getSize ?? 14);
    this.colors = resolveColors(data, options.getColor ?? '#333333', resolveOpacity(options));
    this.anchors = resolveAccessor<ScreenPair>(data, options.getAnchor ?? [0.5, 0.5]);
    this.offsets = resolveAccessor<ScreenPair>(data, options.getOffset ?? [0, 0]);
    this.customLayout = options.getAnchor !== undefined || options.getOffset !== undefined;
    this.outline = parseColor(options.outlineColor ?? '#00000000');
    // 文本涉及的全部字符（图集按需生成）
    this.charSet = [...new Set(this.texts.join(''))];
  }

  /** SDF 图集依赖 canvas 2D，故 build 为异步（Map 会 await）。 */
  async build({ device }: LayerContext): Promise<void> {
    if (this.positions.length === 0) return;
    this.resources.destroy();
    const atlas = buildTextAtlas(this.charSet, {
      fontSize: ATLAS_FONT_SIZE,
      fontFamily: this.fontFamily,
      fontWeight: this.fontWeight,
    });
    const texture = this.resources.add(device.createTexture({
      id: `${this.id}-atlas`,
      data: atlas.texture,
      width: atlas.width,
      height: atlas.height,
      sampler: { magFilter: 'linear', minFilter: 'linear' },
    }));

    // 逐字符布局：水平按推进量排布，垂直按字形边界对齐。
    const pos: number[] = [];
    const rect: number[] = [];
    const tlbr: number[] = [];
    const transforms: number[] = [];
    const color: number[] = [];
    this.bounds = [];
    for (let f = 0; f < this.texts.length; f++) {
      const text = this.texts[f];
      if (!text) continue;
      const scale = this.sizes[f] / ATLAS_FONT_SIZE;
      const [anchorX, anchorY] = this.anchors[f];
      const [offsetX, offsetY] = this.offsets[f];
      const [r, g, b, a] = [
        this.colors[f * 4],
        this.colors[f * 4 + 1],
        this.colors[f * 4 + 2],
        this.colors[f * 4 + 3],
      ];
      const advance = totalAdvance(text, atlas.cells);
      const baseline = centeredBaseline(text, atlas.cells, anchorY);
      let cursor = -advance * anchorX;
      const bounds: SymbolBounds = [Infinity, Infinity, -Infinity, -Infinity];
      for (const ch of text) {
        const gr = atlas.cells.get(ch)!;
        const x = cursor + gr.glyphLeft - atlas.buffer;
        const y = baseline - gr.glyphTop - atlas.buffer;
        const u0 = gr.x / atlas.width;
        const v0 = gr.y / atlas.height;
        const u1 = (gr.x + gr.width) / atlas.width;
        const v1 = (gr.y + gr.height) / atlas.height;
        pos.push(this.positions[f * 2], this.positions[f * 2 + 1]);
        rect.push(x, y, gr.width, gr.height);
        tlbr.push(u0, v0, u1, v1);
        transforms.push(offsetX, offsetY, scale);
        color.push(r, g, b, a);
        if (this.customLayout && gr.glyphHeight > 0) {
          bounds[0] = Math.min(bounds[0], (x + atlas.buffer) * scale + offsetX);
          bounds[1] = Math.min(bounds[1], (y + atlas.buffer) * scale + offsetY);
          bounds[2] = Math.max(bounds[2], (x + gr.width - atlas.buffer) * scale + offsetX);
          bounds[3] = Math.max(bounds[3], (y + gr.height - atlas.buffer) * scale + offsetY);
        }
        cursor += gr.advance;
      }
      if (bounds[0] !== Infinity) this.bounds[f] = bounds;
    }

    this.model = this.resources.add(new Model(device, {
      id: this.id,
      vs: VERTEX,
      fs: FRAGMENT,
      topology: 'triangle-list',
      isInstanced: true,
      bufferLayout: [
        { name: 'a_pos', stepMode: 'instance', format: 'float32x2' },
        { name: 'a_rect', stepMode: 'instance', format: 'float32x4' },
        { name: 'a_uv', stepMode: 'vertex', format: 'float32x2' },
        { name: 'a_tlbr', stepMode: 'instance', format: 'float32x4' },
        { name: 'a_transform', stepMode: 'instance', format: 'float32x3' },
        { name: 'a_color', stepMode: 'instance', format: 'float32x4' },
      ],
      vertexCount: 6,
      instanceCount: transforms.length / 3,
      attributes: {
        a_pos: this.resources.add(device.createBuffer({ data: Float32Array.from(pos) })),
        a_rect: this.resources.add(device.createBuffer({ data: Float32Array.from(rect) })),
        a_uv: this.resources.add(device.createBuffer({ data: CHAR_UVS })),
        a_tlbr: this.resources.add(device.createBuffer({ data: Float32Array.from(tlbr) })),
        a_transform: this.resources.add(device.createBuffer({ data: Float32Array.from(transforms) })),
        a_color: this.resources.add(device.createBuffer({ data: Float32Array.from(color) })),
      },
      bindings: { u_atlas: texture },
      parameters: OVER_BLEND,
    }));
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const model = this.model;
    if (!model) return;
    (model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms = {
      ...projectionUniforms(viewport as WebMercatorViewport),
      u_outline: this.outline,
    };
    model.draw(renderPass);
  }

  pick(pixel: [number, number], viewport: Viewport): number | null {
    if (this.customLayout) return pickSymbol(this.positions, this.bounds, pixel, viewport);
    return pickNearest(this.positions, pixel, viewport, this.sizes);
  }

  destroy(): void {
    this.resources.destroy();
    this.model = null;
    this.bounds = [];
  }
}
