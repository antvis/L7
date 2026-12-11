import { Model } from '@luma.gl/engine';
import type { Device, RenderPass, Texture } from '@luma.gl/core';
import type { Viewport } from '../../engine';
import { tableFromGeoJSON, type DataTable, type FeatureId } from '../../source';
import type { FeatureState, FeatureStyleOptions, Layer, LayerContext, PickInfo } from '../layer';
import {
  buildPolygonMesh,
  containsProjectedPolygon,
  resolveAccessor,
  resolveColors,
  resolveFloats,
  type ColorValue,
  type AccessorValue,
} from '../utils';
import { readPolygons, type Point } from '../utils';
import {
  OVER_BLEND,
  loadImage,
  PROJECT_GLSL,
  projectionUniforms,
  resolveLayerId,
  resolveOpacity,
  resolvePickable,
  resolveVisible,
} from '../utils';
import { ResourceTracker } from '../utils/resource-tracker';
import { FeatureStyles } from '../utils/feature-styles';
import { LineLayer } from '../line';
import type { ScreenPair } from '../utils/symbol-layout';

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
#ifdef PATTERN
uniform sampler2D u_pattern;
uniform vec2 u_pattern_size;
uniform vec2 u_pattern_viewport;
#endif
out vec4 fragColor;
void main(void) {
  if (v_color.a < 0.0) discard;
#ifdef PATTERN
  vec2 pixel = vec2(gl_FragCoord.x, u_pattern_viewport.x - gl_FragCoord.y);
  fragColor = v_color * texture(u_pattern, pixel / (u_pattern_size * u_pattern_viewport.y));
#else
  fragColor = v_color;
#endif
}
`;

export interface PolygonOptions extends FeatureStyleOptions {
  /** 十六进制颜色或 RGBA 0-1 元组；支持按要素映射 */
  getFillColor?: AccessorValue<ColorValue>;
  /** 平面轮廓宽度，单位为 CSS 像素。 */
  getStrokeWidth?: AccessorValue<number>;
  getStrokeColor?: AccessorValue<ColorValue>;
  /** 重复填充图案的图片 URL。 */
  fillPattern?: string;
  /** 图案的 CSS 像素宽高。默认使用图片本身的尺寸。 */
  patternSize?: ScreenPair;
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
  private readonly styles: FeatureStyles;
  private readonly elevations: Float32Array;
  private readonly extruded: boolean;
  private readonly outline?: LineLayer;
  private readonly patternUrl?: string;
  private patternSize?: ScreenPair;
  private pattern?: Texture;
  private readonly resources = new ResourceTracker();
  private device: Device | null = null;
  private invalidate?: () => void;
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
    const opacity = resolveOpacity(options);
    this.patternUrl = this.extruded ? undefined : options.fillPattern;
    this.patternSize = options.patternSize;
    this.styles = new FeatureStyles(data, options.getFeatureId, resolveColors(data,
      options.getFillColor ?? (this.patternUrl ? '#ffffff' : '#1890ff'), opacity), opacity);
    this.elevations = resolveFloats(data, options.getElevation ?? 0);
    if (!this.extruded && options.getStrokeWidth !== undefined) {
      const widths = resolveFloats(data, options.getStrokeWidth);
      const colors = resolveAccessor(data, options.getStrokeColor ?? '#000000');
      const outlineData = tableFromGeoJSON({
        type: 'FeatureCollection',
        features: this.polygons.map((polygon, index) => ({
          id: this.styles.idAt(index),
          geometry: { type: 'MultiLineString', coordinates: polygon.flat() },
        })),
      });
      this.outline = new LineLayer(outlineData, {
        id: this.id + '-outline', opacity,
        getWidth: (_, index) => widths[index],
        getColor: (_, index) => colors[index],
      });
    }
  }

  build(context: LayerContext, signal?: AbortSignal): void | Promise<void> {
    const { device, viewport, invalidate } = context;
    this.device = device;
    this.invalidate = invalidate;
    if (this.patternUrl && this.data.length > 0) {
      return loadImage(this.patternUrl, signal).then((image) => {
        signal?.throwIfAborted();
        this.pattern?.destroy();
        this.pattern = device.createTexture({
          id: this.id + '-pattern', data: image, width: image.width, height: image.height,
          sampler: { addressModeU: 'repeat', addressModeV: 'repeat', magFilter: 'linear', minFilter: 'linear' },
        });
        this.patternSize ??= [image.width, image.height];
        this.buildModel(device, viewport.projection === 'globe');
        this.outline?.build(context);
      });
    }
    this.buildModel(device, viewport.projection === 'globe');
    this.outline?.build(context);
  }

  private buildModel(device: Device, globe: boolean): void {
    this.resources.destroy();
    this.styles.detach();
    this.model = null;
    this.globe = globe;
    const mesh = buildPolygonMesh(this.polygons, this.elevations, this.extruded, globe);
    if (mesh.positions.length === 0) return;
    const offsets = new Uint32Array(this.data.length + 1);
    for (const index of mesh.featureIndexes) offsets[index + 1]++;
    for (let index = 1; index < offsets.length; index++) offsets[index] += offsets[index - 1];
    this.model = this.resources.add(new Model(device, {
      id: this.id,
      vs: VERTEX,
      fs: FRAGMENT,
      defines: this.pattern ? { PATTERN: true } : {},
      ...(this.pattern && { bindings: { u_pattern: this.pattern } }),
      topology: 'triangle-list',
      bufferLayout: [
        { name: 'a_pos', stepMode: 'vertex', format: 'float32x3' },
        { name: 'a_color', stepMode: 'vertex', format: 'float32x4' },
        { name: 'a_shade', stepMode: 'vertex', format: 'float32' },
      ],
      vertexCount: mesh.positions.length / 3,
      attributes: {
        a_pos: this.resources.add(device.createBuffer({ data: mesh.positions })),
        a_color: this.resources.add(this.styles.build(device, offsets)),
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
    (model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms = {
      ...projectionUniforms(viewport),
      ...(this.pattern && { u_pattern_size: this.patternSize, u_pattern_viewport: [viewport.height, viewport.dpr] }),
    };
    model.draw(renderPass);
    this.outline?.draw(renderPass, viewport);
  }

  /** 屏幕空间偶奇规则：所有环统一计数，洞自动抵消。 */
  pick(pixel: [number, number], viewport: Viewport): number | null {
    for (let f = 0; f < this.polygons.length; f++) {
      if (!this.styles.visibleAt(f)) continue;
      let inside = false;
      for (const rings of this.polygons[f]) {
        if (containsProjectedPolygon(rings, pixel, viewport)) inside = !inside;
      }
      if (inside) return f;
    }
    return this.outline?.pick(pixel, viewport) ?? null;
  }

  getFeatureId(index: number): FeatureId {
    return this.styles.idAt(index);
  }

  setFeatureStates(updates: ReadonlyMap<FeatureId, FeatureState | null>): void {
    this.styles.set(updates);
    this.outline?.setFeatureStates(new Map([...updates].map(([id, state]) =>
      [id, state?.visible === false ? { visible: false } : null],
    )));
    this.invalidate?.();
  }

  destroy(): void {
    this.outline?.destroy();
    this.resources.destroy();
    this.pattern?.destroy();
    this.pattern = undefined;
    this.styles.detach();
    this.device = null;
    this.invalidate = undefined;
    this.model = null;
  }
}
