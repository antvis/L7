import type { Device, RenderPass } from '@luma.gl/core';
import { Model } from '@luma.gl/engine';
import type { Viewport } from '../engine';
import type { DataTable } from '../source';
import type { Layer, LayerContext, PickInfo, PickableLayerOptions } from './layer';
import {
  aggregateCells,
  buildCellVertices,
  extractPositions,
  OVER_BLEND,
  pickCell,
  PROJECT_GLSL,
  projectionUniforms,
  resolveColorsFrom,
  resolveFloats,
  resolveLayerId,
  resolveOpacity,
  resolvePickable,
  resolveVisible,
  type AccessorValue,
  type AggregatedCell,
  type ColorValue,
  type Point,
} from './utils';
import { ResourceTracker } from './utils/resource-tracker';

const VERTEX = `#version 300 es
in vec3 a_pos;
in vec4 a_color;
out vec4 v_color;
${PROJECT_GLSL}
void main(void) {
  gl_Position = screenToNdc(projectToScreen(a_pos.xy, 0.0, a_pos.z));
  v_color = a_color;
}
`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec4 v_color;
out vec4 fragColor;
void main(void) {
  fragColor = v_color;
}
`;

export interface CellOptions extends PickableLayerOptions {
  /** Hex color or RGBA 0-1 tuple; the function receives aggregate stats (count / weightSum) */
  fill?: AccessorValue<ColorValue>;
  /** Aggregate weight, defaults to 1 */
  weight?: AccessorValue<number>;
}

interface CellLayout {
  key(x: number, y: number): string;
  ring(key: string): Point[];
}

/** Grid and hexagon share aggregation, drawing and picking; only the layout decides the cell shape. */
export class CellLayer implements Layer {
  readonly id: string;
  readonly data: DataTable;
  readonly visible: boolean;
  readonly pickable: boolean;
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
  private readonly cells: AggregatedCell[];
  private readonly colors: Float32Array;
  private device: Device | null = null;
  private globe = false;
  private readonly resources = new ResourceTracker();
  private model: Model | null = null;

  constructor(data: DataTable, options: CellOptions, defaultId: string, layout: CellLayout) {
    this.id = resolveLayerId(options, defaultId);
    this.data = data;
    this.visible = resolveVisible(options);
    this.pickable = resolvePickable(options);
    this.onHover = options.onHover;
    this.onClick = options.onClick;
    this.cells = aggregateCells(
      extractPositions(data),
      resolveFloats(data, options.weight ?? 1),
      layout.key,
      layout.ring,
    );
    this.colors = resolveColorsFrom(
      (i) => this.cells[i].stats,
      this.cells.length,
      options.fill ?? '#1890ff',
      resolveOpacity(options),
    );
  }

  build({ device, viewport }: LayerContext): void {
    this.device = device;
    this.buildModel(device, viewport.projection === 'globe');
  }

  private buildModel(device: Device, globe: boolean): void {
    this.resources.destroy();
    this.model = null;
    this.globe = globe;
    const { positions, vertColors } = buildCellVertices(this.cells, this.colors, globe);
    if (positions.length === 0) return;
    this.model = this.resources.add(new Model(device, {
      id: this.id,
      vs: VERTEX,
      fs: FRAGMENT,
      topology: 'triangle-list',
      bufferLayout: [
        { name: 'a_pos', stepMode: 'vertex', format: 'float32x3' },
        { name: 'a_color', stepMode: 'vertex', format: 'float32x4' },
      ],
      vertexCount: positions.length / 3,
      attributes: {
        a_pos: this.resources.add(device.createBuffer({ data: positions })),
        a_color: this.resources.add(device.createBuffer({ data: vertColors })),
      },
      parameters: OVER_BLEND,
    }));
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const globe = viewport.projection === 'globe';
    if (this.device && globe !== this.globe) this.buildModel(this.device, globe);
    const model = this.model;
    if (!model) return;
    (model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms =
      projectionUniforms(viewport);
    model.draw(renderPass);
  }

  pick(pixel: [number, number], viewport: Viewport): number | null {
    return pickCell(this.cells, pixel, viewport);
  }

  getFeatureProperties(index: number): Record<string, unknown> | null {
    return this.cells[index].stats;
  }

  destroy(): void {
    this.resources.destroy();
    this.device = null;
    this.model = null;
  }
}
