import {
  createLayer,
  type Layer,
  type LayerConfig,
  type LayerContext,
  type LayerDisplayOptions,
  type LayerUpdate,
  type PickInfo,
} from '../layer';
import { isLayer } from '../utils';
import { LineLayer } from '../layer/line';
import { ColumnLayer } from '../layer/column';
import { FeatureInteraction } from './feature-interaction';

interface LayerEntry {
  layer: Layer;
  config?: LayerConfig;
  display: LayerDisplayOptions;
  interaction?: FeatureInteraction;
}

interface LayerManagerOptions {
  ready(): Promise<void>;
  context(): LayerContext;
  invalidate(): void;
  beforeDestroy?(layer: Layer): void;
}

/** 管理图层构建事务、顺序和资源所有权。 */
export class LayerManager {
  private readonly entries: LayerEntry[] = [];
  private buildController: AbortController | null = null;
  private queue: Promise<void> = Promise.resolve();
  private destroyed = false;

  constructor(private readonly options: LayerManagerOptions) {}

  waitForIdle(): Promise<void> {
    return this.queue;
  }

  add(layerOrConfig: Layer | LayerConfig, display: LayerDisplayOptions = {}): Promise<Layer> {
    return this.enqueue(async () => {
      await this.options.ready();
      if (this.destroyed) throw new Error('[l7] Map 已销毁，不能添加图层');
      if (this.get(layerOrConfig.id)) {
        throw new Error(`[l7] layer.id 重复：${layerOrConfig.id}`);
      }
      const custom = isLayer(layerOrConfig);
      const layer = custom ? layerOrConfig : await createLayer(layerOrConfig);
      if (this.destroyed) {
        layer.destroy();
        throw new Error('[l7] Map 已销毁，不能添加图层');
      }
      await this.build(layer);
      if (this.destroyed) {
        layer.destroy();
        throw new Error('[l7] Map 已销毁，不能添加图层');
      }
      const config = custom ? undefined : { ...layerOrConfig };
      const { zIndex, minVisibleZoom, maxVisibleZoom } = { ...config, ...display };
      this.entries.push({
        layer, config, display: { zIndex, minVisibleZoom, maxVisibleZoom },
        interaction: this.createInteraction(layer, config),
      });
      this.options.invalidate();
      return layer;
    });
  }

  get(id: string): Layer | undefined {
    return this.entries.find(({ layer }) => layer.id === id)?.layer;
  }

  getInteraction(layer: Layer): FeatureInteraction | undefined {
    return this.entries.find((entry) => entry.layer === layer)?.interaction;
  }

  hasHoverStyles(): boolean {
    return this.entries.some(({ interaction }) => interaction?.hasHoverStyle);
  }

  selectFeature(info: PickInfo | null): void {
    for (const { interaction } of this.entries) interaction?.click(info);
  }

  update(id: string, patch: LayerUpdate): Promise<Layer> {
    return this.enqueue(async () => {
      await this.options.ready();
      if (this.destroyed) throw new Error('[l7] Map 已销毁，不能更新图层');
      const entry = this.entries.find(({ layer }) => layer.id === id);
      if (!entry) throw new Error(`[l7] 图层不存在：${id}`);
      const { layer: previous, config: current, display } = entry;
      const keys = Object.keys(patch);
      if (keys.length && keys.every((key) => key === 'zIndex' || key === 'minVisibleZoom' || key === 'maxVisibleZoom')) {
        entry.display = { ...display, ...patch };
        this.options.invalidate();
        return previous;
      }
      if (!current) throw new Error('[l7] 类式图层不支持 updateLayer，请移除后重新添加');
      if (keys.length === 1 && 'elevationScale' in patch &&
          (previous instanceof LineLayer || previous instanceof ColumnLayer)) {
        previous.elevationScale.setTarget(patch.elevationScale ?? 1);
        entry.config = { ...current, elevationScale: patch.elevationScale } as LayerConfig;
        this.options.invalidate();
        return previous;
      }
      const config = {
        ...current,
        ...display,
        ...patch,
        id: current.id,
        type: current.type,
      } as LayerConfig;
      const layer = await createLayer(config);
      if (this.destroyed) {
        layer.destroy();
        throw new Error('[l7] Map 已销毁，不能更新图层');
      }
      await this.build(layer);
      const interaction = this.createInteraction(layer, config);
      try {
        if (!this.destroyed && this.entries.includes(entry)) this.options.beforeDestroy?.(previous);
        if (this.destroyed || !this.entries.includes(entry)) {
          throw new Error('[l7] 图层更新完成前已被移除');
        }
        interaction?.restoreSelection(entry.interaction);
      } catch (error) {
        layer.destroy();
        throw error;
      }
      const { zIndex, minVisibleZoom, maxVisibleZoom } = config;
      if ((layer instanceof LineLayer || layer instanceof ColumnLayer) &&
          (previous instanceof LineLayer || previous instanceof ColumnLayer)) {
        layer.elevationScale.inherit(previous.elevationScale);
      }
      entry.layer = layer;
      entry.config = config;
      entry.display = { zIndex, minVisibleZoom, maxVisibleZoom };
      entry.interaction = interaction;
      previous.destroy();
      this.options.invalidate();
      return layer;
    });
  }

  remove(id: string): boolean {
    const index = this.entries.findIndex(({ layer }) => layer.id === id);
    if (index < 0) return false;
    const [{ layer }] = this.entries.splice(index, 1);
    this.options.beforeDestroy?.(layer);
    layer.destroy();
    this.options.invalidate();
    return true;
  }

  visible(zoom: number): Layer[] {
    return this.entries
      .filter(({ layer, display }) => layer.visible &&
        zoom >= (display.minVisibleZoom ?? -Infinity) &&
        zoom <= (display.maxVisibleZoom ?? Infinity))
      .sort((a, b) => (a.display.zIndex ?? 0) - (b.display.zIndex ?? 0))
      .map(({ layer }) => layer);
  }

  destroy(): void {
    if (this.destroyed) return;
    this.destroyed = true;
    this.buildController?.abort();
    this.buildController = null;
    for (const { layer } of this.entries) layer.destroy();
    this.entries.length = 0;
  }

  private createInteraction(layer: Layer, config?: LayerConfig): FeatureInteraction | undefined {
    if (!layer.pickable || !layer.setFeatureHighlights || !config) return;
    const hover = 'hover' in config ? config.hover : undefined;
    const selection = 'selection' in config ? config.selection : undefined;
    if (hover || selection) return new FeatureInteraction(layer, hover, selection);
  }

  private enqueue<T>(task: () => Promise<T>): Promise<T> {
    const result = this.queue.then(task);
    this.queue = result.then(
      () => undefined,
      () => undefined,
    );
    return result;
  }

  private async build(layer: Layer): Promise<void> {
    const controller = new AbortController();
    this.buildController = controller;
    try {
      await layer.build(this.options.context(), controller.signal);
    } catch (error) {
      layer.destroy();
      throw error;
    } finally {
      this.buildController = null;
    }
  }
}
