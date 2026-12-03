import { Model } from '@luma.gl/engine';
import type { Device, RenderPass } from '@luma.gl/core';
import type { Viewport, WebMercatorViewport } from '../../engine';
import type { BaseLayerOptions, Layer } from '../layer';
import {
  boundsToCoordinates,
  loadImage,
  nonEmptyStringOption,
  OVER_BLEND,
  projectionUniforms,
  buildImageQuad,
  QUAD_VERTEX,
  QUAD_FRAGMENT,
  resolveLayerId,
  resolveOpacity,
  resolveVisible,
  type BitmapBounds,
} from '../utils';

export interface BitmapOptions extends BaseLayerOptions {
  /** 图片 URL（支持 data: URL） */
  image: string;
  /** [west, south, east, north] 或具名四角。 */
  bounds: BitmapBounds;
}

/** @deprecated 使用 BitmapOptions。 */
export type ImageOptions = BitmapOptions;

/** 图片叠加图层：单张图片钉在四角经纬度之间（deck.gl BitmapLayer 同款）。 */
export class ImageLayer implements Layer {
  readonly id: string;
  readonly visible: boolean;
  readonly pickable = false;
  onHover?: never;
  onClick?: never;
  private readonly url: string;
  private readonly opacity: number;
  private readonly quad: { positions: Float32Array; uvs: Float32Array };
  private model: Model | null = null;

  constructor(options: BitmapOptions) {
    this.id = resolveLayerId(options, 'bitmap-layer');
    this.visible = resolveVisible(options);
    this.url = nonEmptyStringOption('bitmap.image', options.image);
    this.opacity = resolveOpacity(options);
    this.quad = buildImageQuad(boundsToCoordinates(options.bounds));
  }

  /** 图片纹理异步加载，故 build 为异步（Map 会 await）。 */
  async build(device: Device): Promise<void> {
    const img = await loadImage(this.url);
    const texture = device.createTexture({
      id: `${this.id}-texture`,
      data: img,
      width: img.width,
      height: img.height,
      sampler: { magFilter: 'linear', minFilter: 'linear' },
    });
    this.model = new Model(device, {
      id: this.id,
      vs: QUAD_VERTEX,
      fs: QUAD_FRAGMENT,
      topology: 'triangle-list',
      bufferLayout: [
        { name: 'a_pos', stepMode: 'vertex', format: 'float32x2' },
        { name: 'a_uv', stepMode: 'vertex', format: 'float32x2' },
      ],
      vertexCount: 6,
      attributes: {
        a_pos: device.createBuffer({ data: this.quad.positions }),
        a_uv: device.createBuffer({ data: this.quad.uvs }),
      },
      bindings: { u_texture: texture },
      parameters: OVER_BLEND,
    });
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const model = this.model;
    if (!model) return;
    (model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms = {
      ...projectionUniforms(viewport as WebMercatorViewport),
      u_opacity: this.opacity,
    };
    model.draw(renderPass);
  }

  /** 静态叠加图，无要素可拾取。 */
  pick(): number | null {
    return null;
  }

  destroy(): void {
    this.model?.destroy();
    this.model = null;
  }
}
