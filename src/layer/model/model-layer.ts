import type { RenderPass } from '@luma.gl/core';
import type { Viewport, RenderViewport } from '../../engine';
import { assert } from '../../utils/assert';
import { parseColor } from '../../utils/color';
import type { PickableLayerOptions, Layer, LayerContext, PickInfo } from '../layer';
import { resolveLayerId, resolveOpacity, resolvePickable, resolveVisible, type ColorValue, type ModelData } from '../utils';
import { loadModelScene, type ModelSceneOptions } from '../utils/model-scene';

export interface ModelOptions extends PickableLayerOptions {
  /** glTF/GLB URL，或直接三角网格。 */
  data: string | ModelData;
  /** 地理锚点 [longitude, latitude, altitudeMeters?]。 */
  coordinates: [number, number] | [number, number, number];
  /** 每个模型单位对应的米数。 */
  scale?: number | [number, number, number];
  /** glTF 本地 XYZ 轴旋转角度（度）。 */
  rotation?: [number, number, number];
  /** 基础材质色乘色，默认白色。 */
  tint?: ColorValue;
  /** 循环播放指定名称的 glTF 动画。 */
  animation?: string;
}

/** 地图锚定的模型图层。 */
export class ModelLayer implements Layer {
  readonly id: string;
  readonly visible: boolean;
  readonly pickable: boolean;
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
  private readonly input: ModelOptions['data'];
  private readonly placement: ModelSceneOptions;
  private scene: Awaited<ReturnType<typeof loadModelScene>> | null = null;
  private invalidate: () => void = () => {};

  constructor(options: ModelOptions) {
    this.id = resolveLayerId(options, 'model-layer');
    this.visible = resolveVisible(options);
    this.pickable = resolvePickable(options);
    this.onHover = options.onHover;
    this.onClick = options.onClick;
    this.input = options.data;

    const [longitude, latitude, altitude = 0] = options.coordinates;
    assert([longitude, latitude, altitude].every(Number.isFinite), 'model.coordinates must contain finite longitude, latitude, and altitude');
    const scale = options.scale ?? 1;
    const scales: [number, number, number] = typeof scale === 'number' ? [scale, scale, scale] : [...scale];
    assert(scales.every(Number.isFinite), 'model.scale must contain only finite numbers');
    const [r, g, b, a] = parseColor(options.tint ?? '#ffffff');
    this.placement = {
      coordinates: [longitude, latitude, altitude],
      scale: scales,
      rotation: (options.rotation ?? [0, 0, 0]).map((angle) => angle * Math.PI / 180) as [number, number, number],
      color: [r, g, b, a * resolveOpacity(options)],
      animation: typeof options.data === 'string' ? options.animation : undefined,
    };
  }

  async build({ device, invalidate }: LayerContext, signal?: AbortSignal): Promise<void> {
    this.destroy();
    this.invalidate = invalidate;
    this.scene = await loadModelScene(device, this.input, this.placement, signal);
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    if (!this.scene) return;
    this.scene.draw(renderPass, viewport as RenderViewport);
    if (this.placement.animation) this.invalidate();
  }

  pick(pixel: [number, number], viewport: Viewport): number | null {
    return this.pickable && this.placement.color[3] > 0 && this.scene?.pick(pixel, viewport as RenderViewport) ? 0 : null;
  }

  destroy(): void {
    this.scene?.destroy();
    this.scene = null;
    this.invalidate = () => {};
  }
}

export type { ModelData, ModelPrimitiveData } from '../utils';
