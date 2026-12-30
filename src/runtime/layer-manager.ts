import {
  createLayer,
  type Layer,
  type LayerConfig,
  type LayerContext,
  type LayerDisplayOptions,
  type LayerUpdate,
  type PickInfo,
} from '../layer';
import { assert, isLayer } from '../utils';
import { LineLayer } from '../layer/line';
import { ColumnLayer } from '../layer/column';
import { MvtLayer } from '../layer/mvt';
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

/** Manages layer build transactions, ordering and resource ownership. */
export class LayerManager {
  private readonly entries: LayerEntry[] = [];
  private buildController: AbortController | null = null;
  private queue: Promise<void> = Promise.resolve();
  private destroyed = false;

  constructor(private readonly options: LayerManagerOptions) {}

  waitForIdle(): Promise<void> {
    return this.queue;
  }

  add(layerOrConfig: Layer | LayerConfig, display?: LayerDisplayOptions): Promise<Layer> {
    return this.enqueue(async () => {
      await this.options.ready();
      assert(!this.destroyed, 'Cannot add a layer to a destroyed map');
      const id = layerOrConfig.id;
      assert(!this.get(id), `Duplicate layer.id: ${id}`);
      const custom = isLayer(layerOrConfig);
      assert(custom || display === undefined, 'Set display options directly on the layer config');
      const layer = custom ? layerOrConfig : await createLayer(layerOrConfig);
      if (this.destroyed) {
        layer.destroy();
        assert(false, 'Cannot add a layer to a destroyed map');
      }
      await this.build(layer);
      if (this.destroyed) {
        layer.destroy();
        assert(false, 'Cannot add a layer to a destroyed map');
      }
      const config = custom ? undefined : this.cacheResolvedData(layerOrConfig, layer);
      const requiresGeographicView =
        (config?.type === 'raster-tile' && config.tileScheme !== 'geodetic') ||
        config?.type === 'mvt' ||
        config?.type === 'terrain-tile';
      if (requiresGeographicView && this.options.context().viewport.projection === 'cartesian') {
        console.warn(`[l7] ${config.type} layer "${layer.id}" requires a geographic view; Cartesian views are not supported`);
      }
      const { zIndex, minVisibleZoom, maxVisibleZoom } = config ?? display ?? {};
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
      assert(!this.destroyed, 'Cannot update a layer on a destroyed map');
      const entry = this.entries.find(({ layer }) => layer.id === id);
      assert(entry, `Layer not found: ${id}`);
      const { layer: previous, config: current, display } = entry;
      const keys = Object.keys(patch);
      if (keys.length && keys.every((key) => key === 'zIndex' || key === 'minVisibleZoom' || key === 'maxVisibleZoom')) {
        entry.display = { ...display, ...patch };
        this.options.invalidate();
        return previous;
      }
      assert(current, 'Remove and re-add class-based layers to update their configuration');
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
        assert(false, 'Cannot update a layer on a destroyed map');
      }
      await this.build(layer);
      const interaction = this.createInteraction(layer, config);
      try {
        if (!this.destroyed && this.entries.includes(entry)) this.options.beforeDestroy?.(previous);
        assert(!this.destroyed && this.entries.includes(entry), `Layer removed before update completed: ${id}`);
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
      if (layer instanceof MvtLayer && previous instanceof MvtLayer) {
        layer.inheritVisibleTiles(previous);
      }
      entry.layer = layer;
      entry.config = this.cacheResolvedData(config, layer);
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

  layersForRender(zoom: number): Layer[] {
    const layers = this.visible(zoom);
    const visible = new Set(layers);
    for (const { layer } of this.entries) {
      if (layer instanceof MvtLayer && !visible.has(layer)) layer.releaseVisibleTiles();
    }
    return layers;
  }

  destroy(): void {
    if (this.destroyed) return;
    this.destroyed = true;
    this.buildController?.abort();
    this.buildController = null;
    for (const { layer } of this.entries) layer.destroy();
    this.entries.length = 0;
  }

  private cacheResolvedData(config: LayerConfig, layer: Layer): LayerConfig {
    // S2Layer extends PolygonLayer (exposing a DataTable on layer.data), while S2LayerConfig.data is raw rows.
    return layer.data && config.type !== 's2' && 'data' in config
      ? { ...config, data: layer.data } as LayerConfig
      : { ...config };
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
