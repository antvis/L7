import type { Device, RenderPass } from '@luma.gl/core';
import type { Viewport } from '../engine';
import type { DataTable, FeatureId } from '../source';
import type { AccessorValue, ColorValue } from './utils/attributes';
import type { CollisionSymbol } from './utils/symbol-layout';

export interface GlowStyle<Radius = AccessorValue<number>> {
  /** Distance the outer glow extends (CSS pixels). 0 disables the glow for that feature. */
  radius: Radius;
  /** Defaults to the point fill color or the line stroke color. */
  color?: ColorValue;
  /** Glow starting opacity, range 0–1, defaults to 0.5. */
  opacity?: number;
}

/** Runtime capabilities available while a layer builds. */
export interface LayerContext {
  readonly device: Device;
  readonly viewport: Viewport;
  /** Requests the next frame after data, animation or async resources change. */
  invalidate(): void;
}

/** Pick information. */
export interface PickInfo {
  layer: Layer;
  featureIndex: number;
  /** Stable feature identifier (when the layer provides one). */
  featureId?: FeatureId;
  /** CSS-pixel coordinates relative to the map container's top-left corner. */
  pixel: [number, number];
  /** Intersection of the pointer with the map plane or globe (same datum as the basemap); null when there is no intersection. */
  coordinate: [number, number] | null;
  /** Non-geometric properties of the hit feature */
  properties: Record<string, unknown> | null;
}

/** Base config shared by all layers. */
export interface BaseLayerOptions {
  /** Unique layer id. Required in the config-style API; the class-style API falls back to the layer's default name. */
  id?: string;
  /** Layer opacity 0-1, defaults to 1 */
  opacity?: number;
  /** Whether the layer is visible, defaults to true (invisible layers are skipped in rendering and picking) */
  visible?: boolean;
}

/** Layer stacking order and visibility range on the map. */
export interface LayerDisplayOptions {
  /** Higher values stack on top. Defaults to 0; ties draw in insertion order. */
  zIndex?: number;
  /** Minimum visible zoom level (inclusive). */
  minVisibleZoom?: number;
  /** Maximum visible zoom level (inclusive). */
  maxVisibleZoom?: number;
}

/** Layer config with feature picking (deck.gl pickable semantics). */
export interface PickableLayerOptions extends BaseLayerOptions {
  /** Whether the layer participates in picking, defaults to false; supplying an event callback implies true. */
  pickable?: boolean;
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
}

export interface FeatureStyleOptions extends PickableLayerOptions {
  /** Defaults to GeoJSON feature.id, falling back to the row index. Features sharing an ID share state. */
  featureId?: AccessorValue<FeatureId>;
}

export interface FeatureState {
  visible?: boolean;
  fill?: ColorValue;
  stroke?: ColorValue;
}

export interface MeshPick {
  featureIndex: number;
  /** Normalized clip depth; smaller is closer. */
  depth: number;
}

export type FeatureHighlight = Pick<FeatureState, 'fill' | 'stroke'>;

/** Runtime layer interface: Map completes build before draw/pick. */
export interface Layer {
  /** Stable identifier within the scene. */
  readonly id: string;
  /** Feature data; layers without a feature concept (e.g. image overlay) may omit it */
  readonly data?: DataTable;
  /** When invisible, Map skips rendering and picking */
  readonly visible: boolean;
  /** When false, Map skips picking for this layer. */
  readonly pickable: boolean;
  /** Layer event callbacks (proxied by Map on the container, then dispatched) */
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
  /** Layers with async resources (e.g. image textures) may be async; Map awaits them. */
  build(context: LayerContext, signal?: AbortSignal): void | Promise<void>;
  draw(renderPass: RenderPass, viewport: Viewport): void;
  /** MaskLayer clip target; regular layers do not implement it. */
  readonly maskTargets?: readonly string[];
  /** Whether the target layer keeps the mask's inside or outside; regular layers do not implement it. */
  readonly maskMode?: 'inside' | 'outside';
  /** Writes the current mask into the stencil; regular layers do not implement it. */
  drawMask?(renderPass: RenderPass, viewport: Viewport): void;
  /**
   * @internal Engine-internal contract: pixel is in canvas physical pixels (the output unit of viewport.project).
   * Whether a screen point lies inside the mask clip region; regular layers do not implement it.
   */
  containsMaskPoint?(pixel: [number, number], viewport: Viewport): boolean;
  /**
   * @internal Engine-internal contract: pixel is in canvas physical pixels (the output unit of viewport.project).
   * For user-facing picking use Map.pick (CSS pixels). Returns the hit feature index, or null on miss.
   */
  pick(pixel: [number, number], viewport: Viewport): number | null;
  /**
   * @internal Engine-internal contract: pixel is in canvas physical pixels (the output unit of viewport.project).
   * Returns null on miss, or undefined when depth picking is unavailable.
   */
  pickDepth?(pixel: [number, number], viewport: Viewport): MeshPick | null | undefined;
  readonly collisionGroup?: string;
  getCollisionSymbols?(viewport: Viewport): CollisionSymbol[];
  applyCollisionSymbols?(visible: ReadonlyMap<number, number>, viewport: Viewport): void;
  /**
   * Properties of the picked feature (the source of PickInfo.properties).
   * Aggregation layers return cell stats; by default non-geometric properties come from the data row.
   */
  getFeatureProperties?(index: number): Record<string, unknown> | null;
  /** ID of the picked feature (the source of PickInfo.featureId); by default it comes from the data row. */
  getFeatureId?(index: number): FeatureId | undefined;
  /** Whether an explicit ID exists, used to restore selection after data replacement. */
  hasStableFeatureId?(id: FeatureId): boolean;
  /** Replaces state by ID; null clears the override. */
  setFeatureStates?(updates: ReadonlyMap<FeatureId, FeatureState | null>): void;
  /** Engine-generated hover or selection styling, independent of app-set feature state. */
  setFeatureHighlights?(updates: ReadonlyMap<FeatureId, FeatureHighlight | null>): void;
  destroy(): void;
}
