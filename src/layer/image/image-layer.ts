import { Model } from '@luma.gl/engine';
import type { Device, RenderPass } from '@luma.gl/core';
import type { Viewport, WebMercatorViewport } from '../../engine';
import type { Layer, CommonLayerOptions } from '../layer';
import { loadImage, projectionUniforms, PROJECT_GLSL, type Point } from '../utils';
import { buildImageQuad } from './quad';

const VERTEX = `#version 300 es
in vec2 a_pos;
in vec2 a_uv;
out vec2 v_uv;
${PROJECT_GLSL}
void main(void) {
  gl_Position = screenToNdc(mercatorToScreen(a_pos));
  v_uv = a_uv;
}
`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 v_uv;
uniform sampler2D u_image;
uniform float u_opacity;
out vec4 fragColor;
void main(void) {
  vec4 c = texture(u_image, v_uv);
  fragColor = vec4(c.rgb, c.a * u_opacity);
}
`;

export interface ImageOptions extends CommonLayerOptions {
  /** 图片 URL（支持 data: URL） */
  url: string;
  /** 四角经纬度：左上、右上、右下、左下 */
  coordinates: [Point, Point, Point, Point];
}

/** 图片叠加图层：单张图片钉在四角经纬度之间（deck.gl BitmapLayer 同款）。 */
export class ImageLayer implements Layer {
  readonly visible: boolean;
  onHover?: never;
  onClick?: never;
  private readonly url: string;
  private readonly opacity: number;
  private readonly quad: { positions: Float32Array; uvs: Float32Array };
  private model: Model | null = null;

  constructor(options: ImageOptions) {
    this.visible = options.visible ?? true;
    this.url = options.url;
    this.opacity = options.opacity ?? 1;
    this.quad = buildImageQuad(options.coordinates);
  }

  /** 图片纹理异步加载，故 build 为异步（Map 会 await）。 */
  async build(device: Device): Promise<void> {
    const img = await loadImage(this.url);
    const texture = device.createTexture({
      id: 'image-layer-texture',
      data: img,
      width: img.width,
      height: img.height,
      sampler: { magFilter: 'linear', minFilter: 'linear' },
    });
    this.model = new Model(device, {
      id: 'image-layer',
      vs: VERTEX,
      fs: FRAGMENT,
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
      bindings: { u_image: texture },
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
