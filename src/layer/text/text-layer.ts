import { Model } from '@luma.gl/engine';
import type { Device, RenderPass } from '@luma.gl/core';
import type { Viewport, WebMercatorViewport } from '../../engine';
import type { DataTable } from '../../source';
import type { Layer, PickInfo, PickableLayerOptions } from '../layer';
import {
  extractPositions,
  nonEmptyStringOption,
  OVER_BLEND,
  positiveOption,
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
import { buildTextAtlas, type GlyphCell } from './atlas';

// 每字符 6 顶点（2 三角形）的 UV 角序列
const CHAR_UVS = [0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1];

// SDF 图集基准字号（shader 中按要素尺寸缩放）
const ATLAS_FONT_SIZE = 24;
const VERTEX = `#version 300 es
in vec2 a_pos;
in vec4 a_rect;   // 相对锚点 [x, y, w, h]（atlas 字号系）
in vec2 a_uv;     // 角点 0/1
in vec4 a_tlbr;   // 图集 UV
in float a_scale;
in vec4 a_color;
out vec2 v_uv;
out vec4 v_color;
${PROJECT_GLSL}
void main(void) {
  vec2 px = a_rect.xy + a_uv * a_rect.zw;
  vec2 screen = mercatorToScreen(a_pos) + px * a_scale * u_dpr;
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
  // tiny-sdf 1.x 编码：字形内值高，边缘在 255 × (1 - cutoff) / 255 = 0.75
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
  /** 描边色（halo），[0,0,0,0] 表示无描边 */
  private readonly outline: [number, number, number, number];
  private model: Model | null = null;

  constructor(data: DataTable, options: TextOptions) {
    this.id = resolveLayerId(options, 'text-layer');
    this.data = data;
    this.visible = resolveVisible(options);
    this.pickable = resolvePickable(options);
    this.onHover = options.onHover;
    this.onClick = options.onClick;
    this.fontFamily = nonEmptyStringOption('text.fontFamily', options.fontFamily ?? 'sans-serif');
    this.fontWeight = nonEmptyStringOption('text.fontWeight', options.fontWeight ?? 'normal');
    this.texts = resolveAccessor<string>(data, options.getText);
    if (this.texts.some((text) => typeof text !== 'string')) {
      throw new Error('[l7] text.getText 只能产生字符串');
    }
    this.positions = extractPositions(data);
    this.sizes = resolveFloats(data, options.getSize ?? 14);
    for (let index = 0; index < this.sizes.length; index++) {
      this.sizes[index] = positiveOption('getSize', this.sizes[index]);
    }
    this.colors = resolveColors(data, options.getColor ?? '#333333', resolveOpacity(options));
    this.outline = parseColor(options.outlineColor ?? '#00000000');
    // 文本涉及的全部字符（图集按需生成）
    this.charSet = [...new Set(this.texts.join(''))];
  }

  /** SDF 图集依赖 canvas 2D，故 build 为异步（Map 会 await）。 */
  async build(device: Device): Promise<void> {
    if (this.positions.length === 0) return;
    const atlas = buildTextAtlas(this.charSet, {
      fontSize: ATLAS_FONT_SIZE,
      fontFamily: this.fontFamily,
      fontWeight: this.fontWeight,
    });
    const texture = device.createTexture({
      id: `${this.id}-atlas`,
      data: atlas.texture,
      width: atlas.width,
      height: atlas.height,
      sampler: { magFilter: 'linear', minFilter: 'linear' },
    });

    // 逐字符布局：单元垂直居中于锚点，水平按推进量排布、总宽居中
    const pos: number[] = [];
    const rect: number[] = [];
    const uv: number[] = [];
    const tlbr: number[] = [];
    const scale: number[] = [];
    const color: number[] = [];
    for (let f = 0; f < this.texts.length; f++) {
      const text = this.texts[f];
      if (!text) continue;
      const s = this.sizes[f];
      const [r, g, b, a] = [
        this.colors[f * 4],
        this.colors[f * 4 + 1],
        this.colors[f * 4 + 2],
        this.colors[f * 4 + 3],
      ];
      const advance = totalAdvance(text, atlas.cells);
      let cursor = -advance / 2;
      for (const ch of text) {
        const gr = atlas.cells.get(ch)!;
        // 单元内有 buffer 采样留白，x 需回移使字形左缘对齐 cursor
        const x = cursor - atlas.buffer;
        const y = -gr.size / 2;
        const u0 = gr.x / atlas.width;
        const v0 = gr.y / atlas.height;
        const u1 = (gr.x + gr.size) / atlas.width;
        const v1 = (gr.y + gr.size) / atlas.height;
        for (let k = 0; k < 6; k++) {
          pos.push(this.positions[f * 2], this.positions[f * 2 + 1]);
          rect.push(x, y, gr.size, gr.size);
          uv.push(CHAR_UVS[k * 2], CHAR_UVS[k * 2 + 1]);
          tlbr.push(u0, v0, u1, v1);
          scale.push(s / ATLAS_FONT_SIZE);
          color.push(r, g, b, a);
        }
        cursor += gr.advance;
      }
    }

    this.model = new Model(device, {
      id: this.id,
      vs: VERTEX,
      fs: FRAGMENT,
      topology: 'triangle-list',
      bufferLayout: [
        { name: 'a_pos', stepMode: 'vertex', format: 'float32x2' },
        { name: 'a_rect', stepMode: 'vertex', format: 'float32x4' },
        { name: 'a_uv', stepMode: 'vertex', format: 'float32x2' },
        { name: 'a_tlbr', stepMode: 'vertex', format: 'float32x4' },
        { name: 'a_scale', stepMode: 'vertex', format: 'float32' },
        { name: 'a_color', stepMode: 'vertex', format: 'float32x4' },
      ],
      vertexCount: scale.length,
      attributes: {
        a_pos: device.createBuffer({ data: Float32Array.from(pos) }),
        a_rect: device.createBuffer({ data: Float32Array.from(rect) }),
        a_uv: device.createBuffer({ data: Float32Array.from(uv) }),
        a_tlbr: device.createBuffer({ data: Float32Array.from(tlbr) }),
        a_scale: device.createBuffer({ data: Float32Array.from(scale) }),
        a_color: device.createBuffer({ data: Float32Array.from(color) }),
      },
      bindings: { u_atlas: texture },
      parameters: OVER_BLEND,
    });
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
    return pickNearest(this.positions, pixel, viewport, this.sizes);
  }

  destroy(): void {
    this.model?.destroy();
    this.model = null;
  }
}

/** 文本在 atlas 字号系下的总推进宽。 */
function totalAdvance(text: string, cells: Map<string, GlyphCell>): number {
  let width = 0;
  for (const ch of text) {
    width += cells.get(ch)?.advance ?? 0;
  }
  return width;
}
