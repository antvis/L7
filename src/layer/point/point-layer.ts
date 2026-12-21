import { Model } from '@luma.gl/engine';
import type { RenderPass } from '@luma.gl/core';
import type { Viewport, WebMercatorViewport } from '../../engine';
import type { DataTable, FeatureId } from '../../source';
import type { FeatureHighlight, FeatureState, FeatureStyleOptions, GlowStyle, Layer, LayerContext, PickInfo } from '../layer';
import {
  resolveColors,
  resolveFloats,
  type ColorValue,
  type AccessorValue,
} from '../utils';
import {
  extractPositions,
  OVER_BLEND,
  projectionUniforms,
  resolveLayerId,
  resolveOpacity,
  resolvePickable,
  resolveVisible,
  SPRITE_FRAGMENT,
  SPRITE_VERTEX,
} from '../utils';
import { pickPoint } from './pick';
import { resolveGlow } from '../utils/glow';
import { ResourceTracker } from '../utils/resource-tracker';
import { extractPointElevations } from '../utils/geometry';
import { FeatureStyles } from '../utils/feature-styles';

export interface PointOptions extends FeatureStyleOptions {
  shape?: 'circle' | 'square' | 'diamond';
  /** 点半径（CSS px），默认 5；支持常量、accessor 或可序列化 ChannelSpec。 */
  radius?: AccessorValue<number>;
  /** #rgb/#rrggbb/#rrggbbaa 或 RGBA 0-1 元组；支持 accessor / ChannelSpec。 */
  fill?: AccessorValue<ColorValue>;
  /** 描边宽度（CSS px），默认 0；以边界为中心线向内外各绘制一半（同 SVG/canvas），点外轮廓为 radius + strokeWidth/2。 */
  strokeWidth?: AccessorValue<number>;
  /** 描边颜色，默认黑色。 */
  stroke?: AccessorValue<ColorValue>;
  glow?: GlowStyle;
  /** 循环扩张并淡出。duration 单位为毫秒，radiusScale 默认 2。 */
  pulse?: { duration: number; radiusScale?: number };
}

/** 点图层：GeoArrow Point → gl.POINTS，尺寸/颜色支持逐要素映射。 */
export class PointLayer implements Layer {
  readonly id: string;
  readonly data: DataTable;
  readonly visible: boolean;
  readonly pickable: boolean;
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
  private readonly positions: Float32Array;
  private readonly elevations?: Float32Array;
  private readonly sizes: Float32Array;
  private readonly shape: NonNullable<PointOptions['shape']>;
  private readonly styles: FeatureStyles;
  private readonly offsets: Uint32Array;
  private readonly stroke?: { widths: Float32Array; styles: FeatureStyles };
  private readonly glow: ReturnType<typeof resolveGlow>;
  private readonly pulse?: NonNullable<PointOptions['pulse']>;
  private pulseStart = 0;
  private radiusScale = 1;
  private invalidate?: LayerContext['invalidate'];
  private readonly resources = new ResourceTracker();
  private model: Model | null = null;

  constructor(data: DataTable, options: PointOptions = {}) {
    this.id = resolveLayerId(options, 'point-layer');
    this.data = data;
    this.shape = options.shape ?? 'circle';
    this.positions = extractPositions(data);
    this.elevations = extractPointElevations(data);
    const radii = resolveFloats(data, options.radius ?? 5);
    for (let index = 0; index < radii.length; index++) {
      radii[index] = radii[index] * 2;
    }
    this.sizes = radii;
    const opacity = resolveOpacity(options);
    this.offsets = Uint32Array.from({ length: data.length + 1 }, (_, index) => index);
    this.styles = new FeatureStyles(data, options.featureId, resolveColors(data, options.fill ?? '#1890ff', opacity), opacity);
    this.glow = resolveGlow(data, options.glow);
    if (options.pulse && options.pulse.duration > 0) this.pulse = options.pulse;
    if (options.strokeWidth !== undefined) {
      this.stroke = {
        widths: resolveFloats(data, options.strokeWidth),
        styles: new FeatureStyles(data, options.featureId, resolveColors(data, options.stroke ?? '#000000', opacity), opacity),
      };
    }
    this.visible = resolveVisible(options);
    this.pickable = resolvePickable(options);
    this.onHover = options.onHover;
    this.onClick = options.onClick;
  }

  build({ device, invalidate }: LayerContext): void {
    if (this.positions.length === 0) return;
    this.resources.destroy();
    this.invalidate = invalidate;
    this.pulseStart = performance.now();
    const { glow, stroke } = this;
    this.model = this.resources.add(new Model(device, {
      id: this.id,
      vs: SPRITE_VERTEX,
      fs: SPRITE_FRAGMENT,
      defines: {
        ...(this.elevations && { POINT_ELEVATION: true }),
        ...(stroke && { POINT_STROKE: true }),
        ...(glow && { POINT_GLOW: true }),
        ...(this.pulse && { POINT_PULSE: true }),
        ...(this.shape === 'square' && { POINT_SQUARE: true }),
        ...(this.shape === 'diamond' && { POINT_DIAMOND: true }),
      },
      topology: 'point-list',
      // v10 要求显式声明 buffer 内存布局，否则属性绑定静默失败（读到默认值 0）
      bufferLayout: [
        { name: 'a_pos', stepMode: 'vertex', format: 'float32x2' },
        { name: 'a_size', stepMode: 'vertex', format: 'float32' },
        { name: 'a_color', stepMode: 'vertex', format: 'float32x4' },
        ...(glow ? [{ name: 'a_glow_radius', format: 'float32' } as const] : []),
        ...(this.elevations ? [{ name: 'a_elevation', format: 'float32' } as const] : []),
        ...(stroke ? [
          { name: 'a_stroke_width', format: 'float32' },
          { name: 'a_stroke_color', format: 'float32x4' },
        ] as const : []),
      ],
      vertexCount: this.positions.length / 2,
      attributes: {
        a_pos: this.resources.add(device.createBuffer({ data: this.positions })),
        a_size: this.resources.add(device.createBuffer({ data: this.sizes })),
        a_color: this.resources.add(this.styles.build(device, this.offsets)),
        ...(glow && { a_glow_radius: this.resources.add(device.createBuffer({ data: glow.radii })) }),
        ...(this.elevations && { a_elevation: this.resources.add(device.createBuffer({ data: this.elevations })) }),
        ...(stroke && {
          a_stroke_width: this.resources.add(device.createBuffer({ data: stroke.widths })),
          a_stroke_color: this.resources.add(stroke.styles.build(device, this.offsets)),
        }),
      },
      parameters: OVER_BLEND,
    }));
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const model = this.model;
    if (!model) return;
    // luma v10 draw 时读取 props.uniforms，暂无公开 setter（待上游提供后替换）
    const uniforms = projectionUniforms(viewport as WebMercatorViewport);
    if (this.glow) Object.assign(uniforms, this.glow.uniforms);
    if (this.pulse) {
      const { duration, radiusScale = 2 } = this.pulse;
      const progress = ((performance.now() - this.pulseStart) % duration) / duration;
      this.radiusScale = 1 + (radiusScale - 1) * progress;
      Object.assign(uniforms, { u_pulse_scale: this.radiusScale, u_pulse_opacity: 1 - progress });
      this.invalidate?.();
    }
    (model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms = uniforms;
    model.draw(renderPass);
  }

  pick(pixel: [number, number], viewport: Viewport): number | null {
    return pickPoint(
      this.positions, pixel, viewport, this.sizes, this.shape,
      (index) => this.styles.visibleAt(index), 'topmost', this.elevations, this.radiusScale, this.stroke?.widths,
    );
  }

  getFeatureId(index: number): FeatureId {
    return this.styles.idAt(index);
  }

  hasStableFeatureId(id: FeatureId): boolean {
    return this.styles.hasStableId(id);
  }

  setFeatureStates(updates: ReadonlyMap<FeatureId, FeatureState | null>): void {
    this.styles.set(updates, 'fill');
    this.stroke?.styles.set(updates, 'stroke');
    this.invalidate?.();
  }

  setFeatureHighlights(updates: ReadonlyMap<FeatureId, FeatureHighlight | null>): void {
    this.styles.set(updates, 'fill', true);
    this.stroke?.styles.set(updates, 'stroke', true);
    this.invalidate?.();
  }

  destroy(): void {
    this.resources.destroy();
    this.styles.detach();
    this.stroke?.styles.detach();
    this.invalidate = undefined;
    this.model = null;
  }
}
