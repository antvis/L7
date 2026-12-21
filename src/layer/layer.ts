import type { Device, RenderPass } from '@luma.gl/core';
import type { Viewport } from '../engine';
import type { DataTable, FeatureId } from '../source';
import type { AccessorValue, ColorValue } from './utils/attributes';
import type { CollisionSymbol } from './utils/symbol-layout';

export interface GlowStyle<Radius = AccessorValue<number>> {
  /** 外发光向外扩展的距离（CSS 像素）。0 关闭该要素的发光。 */
  radius: Radius;
  /** 默认使用点的填色或线的描边颜色。 */
  color?: ColorValue;
  /** 发光起始透明度，范围 0–1，默认 0.5。 */
  opacity?: number;
}

/** 图层构建时可用的运行时能力。 */
export interface LayerContext {
  readonly device: Device;
  readonly viewport: Viewport;
  /** 数据、动画或异步资源变化后请求下一帧。 */
  invalidate(): void;
}

/** 拾取信息。 */
export interface PickInfo {
  layer: Layer;
  featureIndex: number;
  /** 稳定要素标识（图层提供时）。 */
  featureId?: FeatureId;
  /** 相对地图容器左上角的 CSS 像素坐标。 */
  pixel: [number, number];
  /** 指针与地图平面或球面的交点（与底图同坐标基准），未相交时为 null。 */
  coordinate: [number, number] | null;
  /** 命中要素的非几何属性 */
  properties: Record<string, unknown> | null;
}

/** 所有图层共享的基础配置。 */
export interface BaseLayerOptions {
  /** 图层唯一标识。配置式 API 必填；类式 API 未提供时使用图层默认名。 */
  id?: string;
  /** 图层透明度 0-1，默认 1 */
  opacity?: number;
  /** 是否可见，默认 true（不可见图层不参与渲染与拾取） */
  visible?: boolean;
}

/** 图层在地图中的叠放顺序和可见范围。 */
export interface LayerDisplayOptions {
  /** 数值越大越靠上。默认 0，相同值按添加顺序绘制。 */
  zIndex?: number;
  /** 最低可见缩放级别（含）。 */
  minVisibleZoom?: number;
  /** 最高可见缩放级别（含）。 */
  maxVisibleZoom?: number;
}

/** 支持要素拾取的图层配置（deck.gl pickable 语义）。 */
export interface PickableLayerOptions extends BaseLayerOptions {
  /** 是否参与拾取，默认 false；提供事件回调时自动视为 true。 */
  pickable?: boolean;
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
}

export interface FeatureStyleOptions extends PickableLayerOptions {
  /** 默认使用 GeoJSON feature.id，缺失时使用行号。相同 ID 的要素共享状态。 */
  featureId?: AccessorValue<FeatureId>;
}

export interface FeatureState {
  visible?: boolean;
  fill?: ColorValue;
  stroke?: ColorValue;
}

export interface MeshPick {
  featureIndex: number;
  /** 归一化裁剪深度，越小越近。 */
  depth: number;
}

export type FeatureHighlight = Pick<FeatureState, 'fill' | 'stroke'>;

/** @deprecated 使用 BaseLayerOptions 或 PickableLayerOptions。 */
export type CommonLayerOptions = PickableLayerOptions;

/** 运行时图层接口：Map 负责在 draw/pick 之前完成 build。 */
export interface Layer {
  /** 场景内稳定标识。 */
  readonly id: string;
  /** 要素数据；无要素概念的图层（如图片叠加）可缺省 */
  readonly data?: DataTable;
  /** 不可见时 Map 跳过渲染与拾取 */
  readonly visible: boolean;
  /** false 时 Map 跳过该图层的拾取。 */
  readonly pickable: boolean;
  /** 图层事件回调（由 Map 在容器上代理后分发） */
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
  /** 异构资源（如图片纹理）的图层可为异步；Map 会 await。 */
  build(context: LayerContext, signal?: AbortSignal): void | Promise<void>;
  draw(renderPass: RenderPass, viewport: Viewport): void;
  /** MaskLayer 裁剪目标；普通图层不实现。 */
  readonly maskTargets?: readonly string[];
  /** 目标图层保留遮罩内部或外部；普通图层不实现。 */
  readonly maskMode?: 'inside' | 'outside';
  /** 向 stencil 写入当前遮罩；普通图层不实现。 */
  drawMask?(renderPass: RenderPass, viewport: Viewport): void;
  /**
   * @internal 引擎内部契约：pixel 为画布物理像素（viewport.project 输出口径）。
   * 判断屏幕点是否位于遮罩裁剪区域内；普通图层不实现。
   */
  containsMaskPoint?(pixel: [number, number], viewport: Viewport): boolean;
  /**
   * @internal 引擎内部契约：pixel 为画布物理像素（viewport.project 输出口径）。
   * 用户面拾取请使用 Map.pick（CSS 像素）。返回命中要素索引；未命中返回 null。
   */
  pick(pixel: [number, number], viewport: Viewport): number | null;
  /**
   * @internal 引擎内部契约：pixel 为画布物理像素（viewport.project 输出口径）。
   * 未命中返回 null，无深度拾取时返回 undefined。
   */
  pickDepth?(pixel: [number, number], viewport: Viewport): MeshPick | null | undefined;
  readonly collisionGroup?: string;
  getCollisionSymbols?(viewport: Viewport): CollisionSymbol[];
  applyCollisionSymbols?(visible: ReadonlyMap<number, number>, viewport: Viewport): void;
  /**
   * 拾取要素的属性（PickInfo.properties 的来源）。
   * 聚合图层返回单元格统计；默认从 data 行取非几何属性。
   */
  getFeatureProperties?(index: number): Record<string, unknown> | null;
  getFeatureId?(index: number): FeatureId | undefined;
  /** 判断是否存在显式 ID，供数据替换时恢复选中状态。 */
  hasStableFeatureId?(id: FeatureId): boolean;
  /** 按 ID 替换状态；null 清除覆盖。 */
  setFeatureStates?(updates: ReadonlyMap<FeatureId, FeatureState | null>): void;
  /** 引擎生成的悬停或选中样式，独立于应用设置的要素状态。 */
  setFeatureHighlights?(updates: ReadonlyMap<FeatureId, FeatureHighlight | null>): void;
  destroy(): void;
}
