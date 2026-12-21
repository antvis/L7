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
  /** Point radius (CSS px), defaults to 5; accepts a constant, accessor or serializable ChannelSpec. */
  radius?: AccessorValue<number>;
  /** #rgb/#rrggbb/#rrggbbaa or RGBA 0-1 tuple; accessor / ChannelSpec supported. */
  fill?: AccessorValue<ColorValue>;
  /** Stroke width (CSS px), defaults to 0; centered on the boundary like SVG/canvas, so the outer outline is radius + strokeWidth/2. */
  strokeWidth?: AccessorValue<number>;
  /** Stroke color, defaults to black. */
  stroke?: AccessorValue<ColorValue>;
  glow?: GlowStyle;
  /** Expands and fades out in a loop. duration is in milliseconds; radiusScale defaults to 2. */
  pulse?: { duration: number; radiusScale?: number };
}

/** Point layer: GeoArrow Point → gl.POINTS with per-feature size/color mapping. */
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
      // v10 requires an explicit buffer memory layout, otherwise attribute binding fails silently (reads default value 0)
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
    // luma v10 reads props.uniforms at draw time; no public setter yet (to be replaced once upstream provides one)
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
