import type { Model } from '@luma.gl/engine';
import type { RenderPass } from '@luma.gl/core';
import type { Viewport } from '../../engine';
import type { BaseLayerOptions, Layer, LayerContext } from '../layer';
import {
  buildTerrainMesh,
  loadImage,
  loadCogTerrain,
  resolveLayerId,
  resolveOpacity,
  resolveVisible,
  type ColorValue,
  type TerrainData,
} from '../utils';
import { parseColor } from '../../utils/color';
import { ResourceTracker } from '../utils/resource-tracker';
import { createTerrainModel, drawTerrainModel, type TerrainImageData } from '../utils/terrain-model';

export type { TerrainImageData } from '../utils/terrain-model';

export interface TerrainOptions extends BaseLayerOptions {
  /** WGS84 DEM COG URL，或规则高程网格。 */
  data: string | TerrainData;
  /** 高程倍率，默认 1。 */
  elevationScale?: number;
  /** 长边最大采样数，默认 128。 */
  maxSize?: number;
  /** 贴地影像 URL/data URL，或已解码 RGBA 像素。 */
  image?: string | TerrainImageData;
  color?: ColorValue;
}

/** 规则 DEM 地形图层：坡面阴影与可选影像贴地。 */
export class TerrainLayer implements Layer {
  readonly id: string;
  readonly visible: boolean;
  readonly pickable = false;
  private readonly input: string | TerrainData;
  private readonly elevationScale: number;
  private readonly maxSize: number;
  private readonly image?: string | TerrainImageData;
  private readonly color: [number, number, number, number];
  private readonly resources = new ResourceTracker();
  private model: Model | null = null;

  constructor(options: TerrainOptions) {
    this.id = resolveLayerId(options, 'terrain-layer');
    this.visible = resolveVisible(options);
    this.input = options.data;
    this.elevationScale = options.elevationScale ?? 1;
    this.maxSize = options.maxSize ?? 128;
    this.image = options.image;
    const color = parseColor(options.color ?? '#6c9f5d');
    this.color = [color[0], color[1], color[2], color[3] * resolveOpacity(options)];
  }

  async build({ device }: LayerContext, signal?: AbortSignal): Promise<void> {
    this.resources.destroy();
    const terrain =
      typeof this.input === 'string'
        ? await loadCogTerrain(this.input, this.maxSize, signal)
        : this.input;
    const mesh = buildTerrainMesh(terrain);
    const image = typeof this.image === 'string'
      ? await loadImage(this.image, signal)
      : this.image;
    this.model = createTerrainModel(device, this.resources, this.id, mesh, image);
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    if (!this.model) return;
    drawTerrainModel(this.model, renderPass, viewport, this.elevationScale, this.color, Boolean(this.image));
  }

  pick(): number | null {
    return null;
  }

  destroy(): void {
    this.resources.destroy();
    this.model = null;
  }
}
