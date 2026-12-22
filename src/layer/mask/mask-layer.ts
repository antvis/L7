import { Model } from '@luma.gl/engine';
import type { Device, RenderPass } from '@luma.gl/core';
import type { Viewport } from '../../engine';
import type { DataTable } from '../../source';
import { assert } from '../../utils/assert';
import type { BaseLayerOptions, Layer, LayerContext } from '../layer';
import {
  buildPolygonMesh,
  containsProjectedPolygon,
  OVER_BLEND,
  PROJECT_GLSL,
  projectionUniforms,
  readPolygons,
  resolveLayerId,
  resolveOpacity,
  resolveVisible,
  type ColorValue,
  type Point,
} from '../utils';
import { parseColor } from '../../utils/color';
import { ResourceTracker } from '../utils/resource-tracker';

const VEIL_VERTEX = `#version 300 es
void main(void) {
  vec2 pos = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(pos, 0.0, 1.0);
}
`;

const VEIL_FRAGMENT = `#version 300 es
precision highp float;
uniform vec4 u_color;
out vec4 fragColor;
void main(void) {
  fragColor = u_color;
}
`;

const MASK_VERTEX = `#version 300 es
in vec4 a_pos;
${PROJECT_GLSL}
void main(void) {
  gl_Position = projectPosition(a_pos.xy, 0.0, a_pos.w);
}
`;

const MASK_FRAGMENT = `#version 300 es
precision highp float;
out vec4 fragColor;
void main(void) {
  fragColor = vec4(0.0);
}
`;

export interface MaskOptions extends BaseLayerOptions {
  /** Dimming color (with alpha), defaults to #00000080 */
  overlayColor?: ColorValue;
  /** Target layer id when clipping is enabled; without it the layer stays in spotlight dimming mode. */
  targetLayerIds?: string[];
  /** Keeps the target layer's inside or outside of the polygon, defaults to inside. */
  clipMode?: 'inside' | 'outside';
}

/**
 * Spotlight mask layer: dims everything outside the first feature's polygon while the inside stays visible (spotlight highlight).
 * The dimming darkens everything beneath it; placing it early in the layer stack keeps L7 layers bright.
 */
export class MaskLayer implements Layer {
  readonly id: string;
  readonly data: DataTable;
  readonly visible: boolean;
  readonly pickable = false;
  onHover?: never;
  onClick?: never;
  readonly maskTargets?: readonly string[];
  readonly maskMode?: 'inside' | 'outside';
  private readonly polygons: Point[][][];
  private readonly veil: [number, number, number, number];
  private readonly resources = new ResourceTracker();
  private device: Device | null = null;
  private projection: Viewport['projection'];
  private veilModel: Model | null = null;
  private maskModel: Model | null = null;

  constructor(data: DataTable, options: MaskOptions = {}) {
    this.id = resolveLayerId(options, 'mask-layer');
    this.data = data;
    this.visible = resolveVisible(options);
    const polygons = readPolygons(data);
    if (data.length > 0) {
      assert(polygons[0]?.length, 'Mask layer requires at least one Polygon feature');
    }
    this.polygons = polygons[0] ?? [];
    this.veil = parseColor(options.overlayColor ?? '#00000080');
    const opacity = resolveOpacity(options);
    this.veil[3] *= opacity;
    if (options.targetLayerIds) {
      assert(
        options.targetLayerIds.length > 0 && options.targetLayerIds.every((id) => id.trim().length > 0),
        'mask.targetLayerIds must contain at least one ID and no blank IDs',
      );
      this.maskTargets = [...new Set(options.targetLayerIds)];
      this.maskMode = options.clipMode ?? 'inside';
    }
  }

  build({ device, viewport }: LayerContext): void {
    if (this.polygons.length === 0) return;
    this.device = device;
    this.buildModels(device, viewport.projection);
  }

  private buildModels(device: Device, projection: Viewport['projection']): void {
    this.resources.destroy();
    this.projection = projection;
    // Spotlight reuses the first polygon's outer ring; clipping keeps all faces and holes of the first feature.
    const shape = this.maskTargets ? this.polygons : [[this.polygons[0][0]]];
    const { positions } = buildPolygonMesh([shape], [0], false, projection);
    this.maskModel = this.resources.add(new Model(device, {
      id: `${this.id}-stencil`,
      vs: MASK_VERTEX,
      fs: MASK_FRAGMENT,
      topology: 'triangle-list',
      bufferLayout: [{ name: 'a_pos', stepMode: 'vertex', format: 'float32x4' }],
      vertexCount: positions.length / 4,
      attributes: {
        a_pos: this.resources.add(device.createBuffer({ data: positions })),
      },
      parameters: {
        colorMask: 0,
        depthWriteEnabled: false,
        depthCompare: 'always',
        stencilReadMask: 0xff,
        // Spotlight flips only the second bit, reserving the first for target-layer clipping.
        stencilWriteMask: this.maskTargets ? 0x01 : 0x02,
        stencilCompare: 'always',
        stencilPassOperation: this.maskTargets ? 'replace' : 'invert',
      },
    }));
    if (this.maskTargets) return;
    this.veilModel = this.resources.add(new Model(device, {
      id: this.id,
      vs: VEIL_VERTEX,
      fs: VEIL_FRAGMENT,
      topology: 'triangle-list',
      vertexCount: 3,
      parameters: OVER_BLEND,
      uniforms: { u_color: this.veil },
    }));
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    if (!this.veilModel) return;
    this.drawMask(renderPass, viewport);
    this.veilModel.draw(renderPass);
    this.drawMask(renderPass, viewport);
  }

  drawMask(renderPass: RenderPass, viewport: Viewport): void {
    if (this.device && viewport.projection !== this.projection) this.buildModels(this.device, viewport.projection);
    if (!this.maskModel) return;
    (this.maskModel as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms =
      projectionUniforms(viewport);
    this.maskModel.draw(renderPass);
  }

  containsMaskPoint(pixel: [number, number], viewport: Viewport): boolean {
    return this.polygons.some((rings) => containsProjectedPolygon(rings, pixel, viewport));
  }

  /** The mask is a fullscreen dimming layer; no features to pick. */
  pick(): number | null {
    return null;
  }

  destroy(): void {
    this.resources.destroy();
    this.device = null;
    this.veilModel = null;
    this.maskModel = null;
  }
}
