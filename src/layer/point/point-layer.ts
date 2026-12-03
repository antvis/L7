import { Model } from '@luma.gl/engine';
import type { Device, RenderPass } from '@luma.gl/core';
import type { Viewport, WebMercatorViewport } from '../../engine';
import type { DataTable } from '../../source';
import type { Layer, PickInfo, CommonLayerOptions } from '../layer';
import {
  resolveColors,
  resolveFloats,
  type ColorValue,
  type ValueOrAccessor,
} from '../utils';
import { extractPositions, OVER_BLEND, projectionUniforms, SPRITE_VERTEX, SPRITE_FRAGMENT } from '../utils';
import { pickNearest } from './pick';

export interface PointOptions extends CommonLayerOptions {
  /** 点直径（px），默认 10；支持按要素映射 */
  size?: ValueOrAccessor<number>;
  /** CSS 颜色或 RGBA 0-1 元组；支持按要素映射 */
  color?: ValueOrAccessor<ColorValue>;
}

/** 点图层：GeoArrow Point → gl.POINTS，尺寸/颜色支持逐要素映射。 */
export class PointLayer implements Layer {
  readonly data: DataTable;
  readonly visible: boolean;
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
  private readonly positions: Float32Array;
  private readonly sizes: Float32Array;
  private readonly colors: Float32Array;
  private model: Model | null = null;

  constructor(data: DataTable, options: PointOptions = {}) {
    this.data = data;
    this.positions = extractPositions(data);
    this.sizes = resolveFloats(data, options.size ?? 10);
    this.colors = resolveColors(data, options.color ?? '#3873d9', options.opacity ?? 1);
    this.visible = options.visible ?? true;
    this.onHover = options.onHover;
    this.onClick = options.onClick;
  }

  build(device: Device): void {
    this.model = new Model(device, {
      id: 'point-layer',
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
