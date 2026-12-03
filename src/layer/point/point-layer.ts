import { Model } from '@luma.gl/engine';
import type { Device, RenderPass } from '@luma.gl/core';
import type { Viewport, WebMercatorViewport } from '../../engine';
import type { DataTable } from '../../source';
import type { Layer, PickInfo, PickableLayerOptions } from '../layer';
import {
  resolveColors,
  resolveFloats,
  type ColorValue,
  type AccessorValue,
} from '../utils';
import {
  extractPositions,
  OVER_BLEND,
  positiveOption,
  projectionUniforms,
  resolveLayerId,
  resolveOpacity,
  resolvePickable,
  resolveVisible,
  SPRITE_FRAGMENT,
  SPRITE_VERTEX,
} from '../utils';
import { pickNearest } from './pick';

export interface PointOptions extends PickableLayerOptions {
  /** 点半径（CSS px），默认 5；支持常量、accessor 或可序列化 ChannelSpec。 */
  getRadius?: AccessorValue<number>;
  /** #rgb/#rrggbb/#rrggbbaa 或 RGBA 0-1 元组；支持 accessor / ChannelSpec。 */
  getFillColor?: AccessorValue<ColorValue>;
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
  private readonly sizes: Float32Array;
  private readonly colors: Float32Array;
  private model: Model | null = null;

  constructor(data: DataTable, options: PointOptions = {}) {
    this.id = resolveLayerId(options, 'point-layer');
    this.data = data;
    this.positions = extractPositions(data);
    const radii = resolveFloats(data, options.getRadius ?? 5);
    for (let index = 0; index < radii.length; index++) {
      radii[index] = positiveOption('getRadius', radii[index]) * 2;
    }
    this.sizes = radii;
    this.colors = resolveColors(
      data,
      options.getFillColor ?? '#3873d9',
      resolveOpacity(options),
    );
    this.visible = resolveVisible(options);
    this.pickable = resolvePickable(options);
    this.onHover = options.onHover;
    this.onClick = options.onClick;
  }

  build(device: Device): void {
    this.model = new Model(device, {
      id: this.id,
      vs: SPRITE_VERTEX,
      fs: SPRITE_FRAGMENT,
      topology: 'point-list',
      // v10 要求显式声明 buffer 内存布局，否则属性绑定静默失败（读到默认值 0）
      bufferLayout: [
        { name: 'a_pos', stepMode: 'vertex', format: 'float32x2' },
        { name: 'a_size', stepMode: 'vertex', format: 'float32' },
        { name: 'a_color', stepMode: 'vertex', format: 'float32x4' },
      ],
      vertexCount: this.positions.length / 2,
      attributes: {
        a_pos: device.createBuffer({ data: this.positions }),
        a_size: device.createBuffer({ data: this.sizes }),
        a_color: device.createBuffer({ data: this.colors }),
      },
      parameters: OVER_BLEND,
    });
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const model = this.model!;
    // luma v10 draw 时读取 props.uniforms，暂无公开 setter（待上游提供后替换）
    (model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms =
      projectionUniforms(viewport as WebMercatorViewport);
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
