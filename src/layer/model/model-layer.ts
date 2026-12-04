import type { Device, RenderPass } from '@luma.gl/core';
import type { Viewport, WebMercatorViewport } from '../../engine';
import { parseColor } from '../../utils/color';
import type { BaseLayerOptions, Layer } from '../layer';
import { resolveLayerId, resolveOpacity, resolveVisible, type ColorValue, type ModelData } from '../utils';
import { loadModelScene, type ModelSceneOptions } from '../utils/model-scene';

export interface ModelOptions extends BaseLayerOptions {
  /** glTF/GLB URL，或直接三角网格。 */
  data: string | ModelData;
  /** 地理锚点 [longitude, latitude, altitudeMeters?]。 */
  coordinates: [number, number] | [number, number, number];
  /** 每个模型单位对应的米数。 */
  scale?: number | [number, number, number];
  /** glTF 本地 XYZ 轴旋转角度（度）。 */
  rotation?: [number, number, number];
  /** 基础材质色乘色，默认白色。 */
  color?: ColorValue;
  /** 循环播放指定名称的 glTF 动画。 */
  animation?: string;
}

/** 地图锚定的模型图层。 */
export class ModelLayer implements Layer {
  readonly id: string;
  readonly visible: boolean;
  readonly pickable = false;
  needsRedraw = false;
  private readonly input: ModelOptions['data'];
  private readonly placement: ModelSceneOptions;
  private scene: Awaited<ReturnType<typeof loadModelScene>> | null = null;

  constructor(options: ModelOptions) {
    this.id = resolveLayerId(options, 'model-layer');
    this.visible = resolveVisible(options);
    this.input = options.data;

    const [longitude, latitude, altitude = 0] = options.coordinates;
    if (![longitude, latitude, altitude].every(Number.isFinite)) {
      throw new Error('[l7] model.coordinates 必须是有限经纬度与高程');
    }
    const scale = options.scale ?? 1;
    const scales: [number, number, number] = typeof scale === 'number' ? [scale, scale, scale] : [...scale];
    if (!scales.every(Number.isFinite)) {
      throw new Error('[l7] model.scale 只能包含有限数字');
    }
    const [r, g, b, a] = parseColor(options.color ?? '#ffffff');
    this.placement = {
      coordinates: [longitude, latitude, altitude],
      scale: scales,
      rotation: (options.rotation ?? [0, 0, 0]).map((angle) => angle * Math.PI / 180) as [number, number, number],
      color: [r, g, b, a * resolveOpacity(options)],
      animation: typeof options.data === 'string' ? options.animation : undefined,
    };
  }

  async build(device: Device, signal?: AbortSignal): Promise<void> {
    this.destroy();
    this.scene = await loadModelScene(device, this.input, this.placement, signal);
    this.needsRedraw = this.visible && Boolean(this.placement.animation);
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    if (!this.scene) return;
    this.scene.draw(renderPass, viewport as WebMercatorViewport);
    this.needsRedraw = Boolean(this.placement.animation);
  }

  pick(): number | null {
    return null;
  }

  destroy(): void {
    this.scene?.destroy();
    this.scene = null;
    this.needsRedraw = false;
  }
}

export type { ModelData, ModelPrimitiveData } from '../utils';
