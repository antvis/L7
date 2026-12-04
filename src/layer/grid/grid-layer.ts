import { Model } from '@luma.gl/engine';
import type { Device, RenderPass } from '@luma.gl/core';
import type { Viewport, WebMercatorViewport } from '../../engine';
import type { DataTable } from '../../source';
import type { Layer, PickInfo, PickableLayerOptions } from '../layer';
import {
  resolveColorsFrom,
  resolveFloats,
  type ColorValue,
  type AccessorValue,
} from '../utils';
import { ResourceTracker } from '../utils/resource-tracker';
import { extractPositions } from '../utils';
import {
  aggregateCells,
  buildCellVertices,
  pickCell,
  type AggregatedCell,
} from '../utils';
import {
  OVER_BLEND,
  PROJECT_GLSL,
  projectionUniforms,
  resolveLayerId,
  resolveOpacity,
  resolvePickable,
  resolveVisible,
} from '../utils';

const VERTEX = `#version 300 es
in vec2 a_pos;
in vec4 a_color;
out vec4 v_color;
${PROJECT_GLSL}
void main(void) {
  gl_Position = screenToNdc(mercatorToScreen(a_pos));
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

export interface GridOptions extends PickableLayerOptions {
  /** 网格边长（墨卡托米），默认 50000 */
  cellSizeMeters?: number;
  /** 十六进制颜色或 RGBA 0-1 元组；函数收到聚合统计（count / weightSum） */
  getFillColor?: AccessorValue<ColorValue>;
  /** 聚合权重，默认 1 */
  getWeight?: AccessorValue<number>;
}

/** 方格聚合图层：点集按墨卡托米网格分箱，单元格随地图缩放。 */
export class GridLayer implements Layer {
  readonly id: string;
  readonly data: DataTable;
  readonly visible: boolean;
  readonly pickable: boolean;
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
  private readonly cells: AggregatedCell[];
  private readonly positions: Float32Array;
  private readonly vertColors: Float32Array;
  private readonly resources = new ResourceTracker();
  private model: Model | null = null;

  constructor(data: DataTable, options: GridOptions = {}) {
    this.id = resolveLayerId(options, 'grid-layer');
    this.data = data;
    this.visible = resolveVisible(options);
    this.pickable = resolvePickable(options);
    this.onHover = options.onHover;
    this.onClick = options.onClick;
    const cellSize = options.cellSizeMeters ?? 50000;
    this.cells = aggregateCells(
      extractPositions(data),
      resolveFloats(data, options.getWeight ?? 1),
      (x, y) => `${Math.floor(x / cellSize)}:${Math.floor(y / cellSize)}`,
      (key) => {
        const [i, j] = key.split(':').map(Number);
        return [
          [i * cellSize, j * cellSize],
          [(i + 1) * cellSize, j * cellSize],
          [(i + 1) * cellSize, (j + 1) * cellSize],
          [i * cellSize, (j + 1) * cellSize],
        ];
      },
    );
    const colors = resolveColorsFrom(
      (i) => this.cells[i].stats,
      this.cells.length,
      options.getFillColor ?? '#1890ff',
      resolveOpacity(options),
    );
    const vertices = buildCellVertices(this.cells, colors);
    this.positions = vertices.positions;
    this.vertColors = vertices.vertColors;
  }

  build(device: Device): void {
    if (this.positions.length === 0) return;
    this.resources.destroy();
    this.model = this.resources.add(new Model(device, {
      id: this.id,
      vs: VERTEX,
      fs: FRAGMENT,
      topology: 'triangle-list',
      bufferLayout: [
        { name: 'a_pos', stepMode: 'vertex', format: 'float32x2' },
        { name: 'a_color', stepMode: 'vertex', format: 'float32x4' },
      ],
      vertexCount: this.positions.length / 2,
      attributes: {
        a_pos: this.resources.add(device.createBuffer({ data: this.positions })),
        a_color: this.resources.add(device.createBuffer({ data: this.vertColors })),
      },
      parameters: OVER_BLEND,
    }));
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const model = this.model;
    if (!model) return;
    (model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms =
      projectionUniforms(viewport as WebMercatorViewport);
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
    this.model = null;
  }
}
