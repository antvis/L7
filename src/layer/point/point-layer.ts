import { Model } from '@luma.gl/engine';
import type { RenderPass } from '@luma.gl/core';
import type { Viewport, WebMercatorViewport } from '../../engine';
import type { DataTable } from '../../source';
import type { Layer, LayerContext, PickInfo, PickableLayerOptions } from '../layer';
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
import { pickNearest } from './pick';
import { ResourceTracker } from '../utils/resource-tracker';
import { extractPointElevations } from '../utils/geometry';

export interface PointOptions extends PickableLayerOptions {
  shape?: 'circle' | 'square' | 'diamond';
  /** 点半径（CSS px），默认 5；支持常量、accessor 或可序列化 ChannelSpec。 */
  radius?: AccessorValue<number>;
  /** #rgb/#rrggbb/#rrggbbaa 或 RGBA 0-1 元组；支持 accessor / ChannelSpec。 */
  fill?: AccessorValue<ColorValue>;
  /** 向内绘制的描边宽度（CSS px），默认 0。 */
  strokeWidth?: AccessorValue<number>;
  /** 描边颜色，默认黑色。 */
  stroke?: AccessorValue<ColorValue>;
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
  private readonly colors: Float32Array;
  private readonly stroke?: { widths: Float32Array; colors: Float32Array };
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
    this.colors = resolveColors(
      data,
      options.fill ?? '#3873d9',
      resolveOpacity(options),
    );
    if (options.strokeWidth !== undefined) {
      this.stroke = {
        widths: resolveFloats(data, options.strokeWidth),
        colors: resolveColors(data, options.stroke ?? '#000000', resolveOpacity(options)),
      };
    }
    this.visible = resolveVisible(options);
    this.pickable = resolvePickable(options);
    this.onHover = options.onHover;
    this.onClick = options.onClick;
  }

  build({ device }: LayerContext): void {
    if (this.positions.length === 0) return;
    this.resources.destroy();
    const stroke = this.stroke;
    this.model = this.resources.add(new Model(device, {
      id: this.id,
      vs: SPRITE_VERTEX,
      fs: SPRITE_FRAGMENT,
      defines: {
        ...(this.elevations && { POINT_ELEVATION: true }),
        ...(stroke && { POINT_STROKE: true }),
        ...(this.shape === 'square' && { POINT_SQUARE: true }),
        ...(this.shape === 'diamond' && { POINT_DIAMOND: true }),
      },
      topology: 'point-list',
      // v10 要求显式声明 buffer 内存布局，否则属性绑定静默失败（读到默认值 0）
      bufferLayout: [
        { name: 'a_pos', stepMode: 'vertex', format: 'float32x2' },
        { name: 'a_size', stepMode: 'vertex', format: 'float32' },
        { name: 'a_color', stepMode: 'vertex', format: 'float32x4' },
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
        a_color: this.resources.add(device.createBuffer({ data: this.colors })),
        ...(this.elevations && { a_elevation: this.resources.add(device.createBuffer({ data: this.elevations })) }),
        ...(stroke && {
          a_stroke_width: this.resources.add(device.createBuffer({ data: stroke.widths })),
          a_stroke_color: this.resources.add(device.createBuffer({ data: stroke.colors })),
        }),
      },
      parameters: OVER_BLEND,
    }));
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const model = this.model;
    if (!model) return;
    // luma v10 draw 时读取 props.uniforms，暂无公开 setter（待上游提供后替换）
    (model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms =
      projectionUniforms(viewport as WebMercatorViewport);
    model.draw(renderPass);
  }

  pick(pixel: [number, number], viewport: Viewport): number | null {
    return pickNearest(this.positions, pixel, viewport, this.sizes, this.shape, this.elevations);
  }

  destroy(): void {
    this.resources.destroy();
    this.model = null;
  }
}
