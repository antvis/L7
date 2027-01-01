import {
  isBasemapInstance,
  resolveBasemap,
  StandaloneCameraProvider,
  type CameraProvider,
  type GlobeAtmosphereOptions,
  type GlobeLightingOptions,
  type MapInput,
} from './basemap';
import {
  type ControlConfig,
  type ControlUpdate,
  type DrawConfig,
  type DrawUpdate,
  type MarkerConfig,
  type MarkerUpdate,
  type PopupConfig,
  type PopupUpdate,
  type ScaleConfig,
  type ScaleUpdate,
} from './component';
import type { BaseComponent } from './component/base';
import { Control } from './component/control';
import { Draw } from './component/draw';
import { Marker } from './component/marker';
import { Popup } from './component/popup';
import { Scale } from './component/scale';
import { createControlOverlay } from './component/utils';
import {
  GlobeSurface,
  GlobeViewport,
  WebGLRenderer,
  WebMercatorViewport,
  type CameraFlightOptions,
  type CameraState,
  type CartesianDepthBounds,
  type GeographicProjection,
  type RenderViewport,
  type Viewport,
} from './engine';
import {
  type ClusterLayerConfig,
  type CogLayerConfig,
  type FeatureState,
  type LayerConfig,
  type LayerContext,
  type LayerDataInput,
  type LayerDisplayOptions,
  type LayerUpdate,
  type Layer,
  type PickInfo,
  type TerrainTileLayerConfig,
} from './layer';
import type { ClusterLayer } from './layer/cluster';
import type { CogLayer } from './layer/cog';
import { RasterTileLayer } from './layer/raster-tile';
import type { TerrainTileLayer } from './layer/terrain-tile';
import { placeSymbolLayers } from './layer/utils/symbol-layout';
import { FrameScheduler, LayerManager, StandaloneNavigation } from './runtime';
import type { FeatureId } from './source';
import { assert, cameraForBounds, eventPixel, getBasemapContainer, getProperties, isMapControlTarget, parseCSSPadding, resolveContainer } from './utils';
import { createAttribution, type AttributionOptions } from './utils/attribution';

type Component = Control | Draw | Marker | Popup | Scale;
type ComponentConfig = ControlConfig | DrawConfig | MarkerConfig | PopupConfig | ScaleConfig;
// The registry retains each config type; Map only uses the common component lifecycle.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type ComponentHandle = BaseComponent<any>;

const ComponentMap = { control: Control, draw: Draw, marker: Marker, popup: Popup, scale: Scale };

export interface MapViewState {
  readonly camera: Readonly<CameraState>;
  readonly projection: GeographicProjection | 'cartesian';
  /** CSS pixels. */
  readonly width: number;
  readonly height: number;
  readonly dpr: number;
}

export interface MapPointerEvent {
  /** CSS-pixel coordinates relative to the map container's top-left corner. */
  pixel: [number, number];
  /** Map coordinates in the same datum as the basemap. */
  coordinate: [number, number] | null;
  pickInfo: PickInfo | null;
  originalEvent: MouseEvent;
}

export interface MapOptions {
  /**
   * container: id or DOM element. Required for basemap factory / built-in view / CameraProvider modes;
   * derived from the instance when one is passed directly (the container field is ignored).
   */
  container?: string | HTMLElement;
  /**
   * basemap. The factory form is recommended: L7 hands the container to the instantiation process, SDK loading and key handling stay on the user side,
   * and each SDK's construction details remain inside its factory.
   * Also accepts a mounted instance, a CameraProvider, or the built-in none / cartesian / globe views.
   */
  map?: MapInput;
  /** Minimum zoom of the built-in views. External basemaps and custom providers configure their own. */
  minZoom?: number;
  /** Maximum zoom of the built-in views. External basemaps and custom providers configure their own. */
  maxZoom?: number;
  /** Camera center bounds of the built-in views, as [min coordinate, max coordinate], without crossing the antimeridian. */
  maxBounds?: [[number, number], [number, number]];
  /** Returns tooltip text for the hovered pickable feature; hides the tooltip when an empty value is returned. */
  tooltip?: (info: PickInfo) => string | null | undefined;
  /** Called when the map is clicked; pickInfo is null on empty areas. */
  onClick?: (event: MapPointerEvent) => void;
  /** Called when the pointer moves within the map, including continuous movement within the same feature. */
  onPointerMove?: (event: MapPointerEvent) => void;
  /** L7 为内置视图渲染的署名条目；外置底图 SDK 自带署名。 */
  attribution?: AttributionOptions;
}

/**
 * L7 top-level entry: a virtual map container.
 * Constructed synchronously, initialized asynchronously (basemap factory / GPU device creation); addLayer calls are queued automatically until ready.
 * L7 neither instantiates nor destroys any basemap SDK — instances belong to the user.
 */
export class Map {
  private readonly container: HTMLElement;
  private readonly canvas: HTMLCanvasElement;
  private readonly detach: (() => void)[] = [];
  private readonly mapInput: MapInput | undefined;
  private readonly scheduler: FrameScheduler;
  private readonly layerManager: LayerManager;
  private readonly components = new globalThis.Map<string, ComponentHandle>();
  private readonly tooltipCallback?: MapOptions['tooltip'];
  private tooltip?: Popup;
  private readonly attributionOptions?: AttributionOptions;
  private attributionCleanup?: () => void;
  private controlOverlay?: HTMLElement;
  private initialCamera!: CameraState;
  private provider: CameraProvider | null = null;
  private ownsProvider = true;
  private basemapInstance: unknown = null;
  private renderer: WebGLRenderer | null = null;
  private viewport: RenderViewport | null = null;
  private globeSurface: GlobeSurface | null = null;
  private globeAtmosphere?: GlobeAtmosphereOptions;
  private globeLighting: GlobeLightingOptions | null = null;
  private resizeObserver: ResizeObserver | null = null;
  private navigation?: StandaloneNavigation;
  private readonly viewListeners = new Set<(view: MapViewState) => void>();
  private viewKey = '';
  private hovered: PickInfo | null = null;
  private lastPointer?: MouseEvent;
  private hoverRefreshQueued = false;
  private destroyed = false;
  private dpr = 1;
  private readonly readyPromise: Promise<void>;

  constructor(options: MapOptions) {
    this.mapInput = options.map;
    this.tooltipCallback = options.tooltip;
    this.attributionOptions = options.attribution;

    // Container resolution: instance passed directly → derived from it; other modes (factory / built-in view / Provider) → must be provided explicitly
    const basemap = options.map;
    let container: HTMLElement;
    if (isBasemapInstance(basemap)) {
      container = getBasemapContainer(basemap);
      assert(container instanceof HTMLElement, 'Basemap container is unavailable');
    } else {
      container = resolveContainer(options.container);
    }
    this.container = container;

    // the overlay canvas needs the container as its positioning reference
    if (getComputedStyle(container).position === 'static') {
      container.style.position = 'relative';
    }
    const canvas = document.createElement('canvas');
    // z-index keeps the overlay above the basemap canvas
    canvas.style.cssText =
      'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;';
    this.canvas = canvas;

    this.scheduler = new FrameScheduler(this.render);
    this.layerManager = new LayerManager({
      ready: () => this.readyPromise,
      context: () => this.layerContext(),
      invalidate: this.scheduler.invalidate,
      beforeDestroy: this.beforeLayerDestroy,
    });
    this.attachEvents(options.onClick, options.onPointerMove);
    window.addEventListener('resize', this.scheduler.invalidate);
    this.detach.push(() => window.removeEventListener('resize', this.scheduler.invalidate));
    const { minZoom, maxZoom, maxBounds } = options;
    const ready = this.init({ minZoom, maxZoom, maxBounds });
    // avoids unhandled rejections when nobody awaits ready
    ready.catch((e) => console.error('[l7] Map init failed:', e));
    this.readyPromise = ready;
  }

  get ready(): Promise<void> {
    return this.readyPromise;
  }

  /** External basemap instance (returned by a factory or passed directly); null with no basemap or when a Provider is supplied */
  get instance(): unknown {
    return this.basemapInstance;
  }

  getContainer(): HTMLElement {
    return this.container;
  }

  /** Composites the current basemap and visible layers into a device-pixel-resolution PNG. */
  async exportImage(): Promise<Blob> {
    await this.layerManager.waitForIdle();
    await this.readyPromise;
    assert(this.provider, 'Cannot export an image from a destroyed map');
    const basemap = this.provider.getCanvas?.();
    assert(!this.basemapInstance || (basemap?.width && basemap.height), 'Cannot export an image without the basemap canvas');
    this.scheduler.renderNow();
    const image = document.createElement('canvas');
    image.width = this.canvas.width;
    image.height = this.canvas.height;
    const context = image.getContext('2d');
    assert(context, 'Could not create a 2D context for image export');
    if (basemap) context.drawImage(basemap, 0, 0, image.width, image.height);
    context.drawImage(this.canvas, 0, 0);
    return new Promise((resolve, reject) => {
      image.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error('[l7] Could not encode the PNG image'));
      }, 'image/png');
    });
  }

  /** @internal */
  canSetCamera(): boolean {
    return Boolean(this.provider?.setCameraState);
  }

  addComponent(config: ControlConfig): Promise<Control>;
  addComponent(config: DrawConfig): Promise<Draw>;
  addComponent(config: MarkerConfig): Promise<Marker>;
  addComponent(config: PopupConfig): Promise<Popup>;
  addComponent(config: ScaleConfig): Promise<Scale>;
  addComponent(config: ComponentConfig): Promise<Component>;
  async addComponent(config: ComponentConfig): Promise<ComponentHandle> {
    await this.readyPromise;
    assert(!this.destroyed, 'Cannot add a component to a destroyed map');
    const { type } = config;
    assert(Object.keys(ComponentMap).includes(type), `Unsupported component type: ${type}`);
    assert(!this.components.has(config.id), `Duplicate component.id: ${config.id}`);
    this.controlOverlay ??= createControlOverlay(this.container);
    // TypeScript cannot correlate a union of constructors with the config's discriminator.
    const component: ComponentHandle = new ComponentMap[type](this, this.controlOverlay, config as never);
    try {
      const initialized = component.initialize();
      if (initialized) await initialized;
    } catch (error) {
      component.destroy();
      throw error;
    }
    this.components.set(component.id, component);
    return component;
  }

  getComponent(id: string): Component | undefined {
    return this.components.get(id) as Component | undefined;
  }

  async updateComponent(id: string, patch: ControlUpdate | DrawUpdate | MarkerUpdate | PopupUpdate | ScaleUpdate): Promise<Component> {
    await this.readyPromise;
    const component = this.components.get(id);
    assert(component, `Component not found: ${id}`);
    component.update(patch);
    return component as Component;
  }

  removeComponent(id: string): boolean {
    const control = this.components.get(id);
    if (!control) return false;
    this.components.delete(id);
    control.destroy();
    return true;
  }

  /** Camera methods become available after ready. The planar view uses longitude / latitude as X / Y; getCenter / setCenter also work. */
  getCamera(): CameraState {
    assert(this.provider, 'Camera is not ready; await map.ready');
    return this.provider.getCameraState();
  }

  /** Restores the initial camera without switching the current projection. */
  resetView(): void {
    this.setCamera(this.getCamera().globeOffset
      ? { globeOffset: [0, 0], ...this.initialCamera }
      : this.initialCamera);
  }

  /** Returns the current viewport. Its projection methods use device pixels. */
  getViewport(): Viewport {
    assert(this.viewport, 'Viewport is not ready; await map.ready');
    return this.viewport;
  }

  getProjection(): GeographicProjection | 'cartesian' {
    return this.getViewport().projection ?? 'mercator';
  }

  /** Switches the projection of the built-in longitude/latitude view, keeping camera parameters and added layers. */
  setProjection(projection: GeographicProjection): void {
    assert(this.provider, 'Viewport is not ready; await map.ready');
    assert(this.provider instanceof StandaloneCameraProvider, 'setProjection requires a built-in geographic view');
    this.provider.setProjection(projection);
  }

  /** Flies to a target camera in the built-in geographic view, or queues raster imagery only when preloadOnly is set. */
  flyTo(options: CameraFlightOptions): Promise<boolean> {
    assert(this.provider instanceof StandaloneCameraProvider && this.viewport, 'flyTo requires a ready built-in geographic view');
    const layers = this.layerManager.visible(this.viewport.zoom).filter((layer) => layer instanceof RasterTileLayer);
    return this.provider.flyTo(
      options,
      () => {
        const { width, height, dpr } = this.viewport!;
        return [width, height, dpr];
      },
      layers.length ? (views) => {
        for (const layer of layers) layer.preload(views);
      } : undefined,
    );
  }

  /** Observe the current view and subsequent changes once the map is ready. */
  subscribeView(listener: (view: MapViewState) => void): () => void {
    const subscription = (view: MapViewState) => listener(view);
    this.viewListeners.add(subscription);
    const unsubscribe = () => {
      this.viewListeners.delete(subscription);
      if (this.viewListeners.size === 0) this.viewKey = '';
    };
    try {
      this.notifyViewChange(subscription);
    } catch (error) {
      unsubscribe();
      throw error;
    }
    return unsubscribe;
  }

  /** Pause built-in user gestures until the returned function is called. */
  suspendGestures(): () => void {
    return this.navigation?.suspend() ?? (() => {});
  }

  setCamera(patch: Partial<CameraState>): void {
    const provider = this.provider;
    assert(provider, 'Camera is not ready; await map.ready');
    assert(provider.setCameraState, 'Camera provider does not support camera updates');
    const viewport = this.viewport;
    provider.setCameraState(patch);
    if (viewport === this.viewport) this.onCameraChange();
  }

  /** Map center in the same datum as the basemap: AMap/Tencent = GCJ-02, Baidu = BD-09, others = WGS-84. */
  getCenter(): [number, number] {
    const { longitude, latitude } = this.getCamera();
    return [longitude, latitude];
  }

  setCenter([longitude, latitude]: [number, number]): void {
    this.setCamera({ longitude, latitude });
  }

  getZoom(): number {
    return this.getCamera().zoom;
  }

  setZoom(zoom: number): void {
    this.setCamera({ zoom });
  }

  getBearing(): number {
    return this.getCamera().bearing;
  }

  setBearing(bearing: number): void {
    this.setCamera({ bearing });
  }

  getPitch(): number {
    return this.getCamera().pitch;
  }

  setPitch(pitch: number): void {
    this.setCamera({ pitch });
  }

  /** Globe lighting (globe view): day/night shading driven by the sun's subsolar point. Pass null to disable. */
  setLighting(lighting: GlobeLightingOptions | null): void {
    this.globeLighting = lighting;
    this.globeSurface?.setLighting(lighting);
    this.scheduler.renderNow();
  }

  getLighting(): GlobeLightingOptions | null {
    return this.globeLighting;
  }

  /**
   * Fits the southwest / northeast bounds. padding follows CSS shorthand rules in CSS pixels, defaults to 0.
   * bounds share the basemap datum; the globe keeps globeOffset and scales to the available space.
   * duration is in milliseconds; when greater than 0 the map flies smoothly to the target view (reusing flyTo), otherwise it arrives instantly.
   * Instant fitting returns undefined; animated fitting returns the same Promise as flyTo, resolving false when interrupted.
   */
  fitBounds(
    bounds: [[number, number], [number, number]],
    { padding, duration = 0 }: { padding?: number | number[]; duration?: number } = {},
  ): Promise<boolean> | undefined {
    assert(this.viewport, 'Viewport is not ready; await map.ready');
    const camera = cameraForBounds(bounds, this.viewport, parseCSSPadding(padding));
    if (duration > 0) return this.flyTo({ ...camera, duration });
    this.setCamera(camera);
    return undefined;
  }

  /** Fits the Cartesian camera's depth clipping planes to a scene box. X/Y use local units and Z uses meters. */
  resetCameraClippingRange(bounds: CartesianDepthBounds): void {
    assert(this.viewport, 'Viewport is not ready; await map.ready');
    assert(this.viewport.projection === 'cartesian' && this.provider instanceof StandaloneCameraProvider,
      'resetCameraClippingRange requires a built-in Cartesian view');
    this.provider.setDepthBounds(bounds);
    this.onCameraChange();
  }

  /** Map coordinates (same datum as the basemap) → CSS pixels relative to the container's top-left corner. Returns null on the far side of the globe. */
  project(coordinates: [number, number]): [number, number] | null {
    const viewport = this.viewport;
    if (!viewport || (viewport.projectDepth?.(coordinates) ?? 0) > 1) return null;
    const [x, y] = viewport.project(coordinates);
    return [x / viewport.dpr, y / viewport.dpr];
  }

  /** CSS pixels relative to the container's top-left corner → map coordinates (same datum as the basemap). Returns null outside the globe. */
  unproject([x, y]: [number, number]): [number, number] | null {
    const viewport = this.viewport;
    if (!viewport) return null;
    return this.coordinateAt([x * viewport.dpr, y * viewport.dpr]);
  }

  private coordinateAt(pixel: [number, number]): [number, number] | null {
    const coordinates = this.viewport?.unproject(pixel);
    return coordinates && coordinates.every(Number.isFinite) ? coordinates : null;
  }

  private canvasSize(): [number, number] {
    this.dpr = window.devicePixelRatio || 1;
    return [
      Math.max(1, Math.round(this.canvas.clientWidth * this.dpr)),
      Math.max(1, Math.round(this.canvas.clientHeight * this.dpr)),
    ];
  }

  private async init(limits: Pick<MapOptions, 'minZoom' | 'maxZoom' | 'maxBounds'>): Promise<void> {
    const basemap = await resolveBasemap(this.container, this.mapInput, limits);
    if (this.destroyed) {
      if (basemap.ownsProvider) basemap.provider.destroy?.();
      return;
    }

    // Some SDKs clear the container during initialization, so the canvas is mounted after the basemap factory completes.
    if (basemap.overlayZIndex !== undefined) this.canvas.style.zIndex = String(basemap.overlayZIndex);
    this.container.appendChild(this.canvas);
    basemap.mountOverlay?.(this.canvas);
    [this.canvas.width, this.canvas.height] = this.canvasSize();
    const renderer = await WebGLRenderer.create(this.canvas, basemap.backgroundColor);
    if (this.destroyed) {
      renderer.device.destroy();
      if (basemap.ownsProvider) basemap.provider.destroy?.();
      return;
    }
    this.provider = basemap.provider;
    this.initialCamera = { ...basemap.provider.getCameraState() };
    this.ownsProvider = basemap.ownsProvider;
    this.basemapInstance = basemap.instance;
    this.renderer = renderer;
    this.globeAtmosphere = basemap.atmosphere;
    this.globeLighting = basemap.lighting ?? null;
    this.provider.onCameraChange(this.onCameraChange);
    this.mountAttribution();
    this.scheduler.renderNow();
    if (basemap.provider instanceof StandaloneCameraProvider && basemap.navigation
        && basemap.navigation.interactive !== false) {
      this.navigation = new StandaloneNavigation(
        this.container, this.canvas, basemap.provider, () => this.viewport, basemap.navigation,
      );
    }
    this.resizeObserver = new ResizeObserver(() => this.scheduler.renderNow());
    this.resizeObserver.observe(this.canvas);

    let resolution = window.matchMedia(`(resolution: ${this.dpr}dppx)`);
    const onResolutionChange = (): void => {
      resolution = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
      resolution.addEventListener('change', onResolutionChange, { once: true });
      this.scheduler.invalidate();
    };
    resolution.addEventListener('change', onResolutionChange, { once: true });
    this.detach.push(() => resolution.removeEventListener('change', onResolutionChange));
  }

  private mountAttribution(): void {
    const options = this.attributionOptions;
    const entries = options?.entries;
    if (!options || !entries?.length || this.attributionCleanup) return;
    this.controlOverlay ??= createControlOverlay(this.container);
    this.attributionCleanup = createAttribution(this.controlOverlay, options);
  }

  private readonly onCameraChange = (): void => {
    // Camera events render synchronously (same idea as mapbox beforeRender): when a basemap event fires,
    // the camera state already holds the new values, so redrawing immediately puts the overlay and basemap on screen in the same frame —
    // deferring via a dirty flag and rAF would lag one frame behind the basemap, showing as layer misalignment during fast drags.
    if (!this.renderer || !this.provider) return;
    this.scheduler.renderNow();
  };

  private readonly render = (): void => {
    const renderer = this.renderer;
    const provider = this.provider;
    if (!renderer || !provider) return;
    const [width, height] = this.canvasSize();
    renderer.device.getCanvasContext().setDrawingBufferSize(width, height);
    const viewport = provider.createViewport
      ? provider.createViewport(width, height, this.dpr)
      : new WebMercatorViewport(provider.getCameraState(), width, height, this.dpr);
    this.viewport = viewport;
    const layers = this.layerManager.layersForRender(viewport.zoom);
    placeSymbolLayers(layers, viewport);
    for (const component of this.components.values()) {
      component.refresh(viewport);
    }
    renderer.render((renderPass) => {
      if (viewport instanceof GlobeViewport) {
        this.globeSurface ??= new GlobeSurface(renderer.device, this.globeAtmosphere, this.globeLighting);
        this.globeSurface.draw(renderPass, viewport);
      }
      const masks = layers.filter((layer) => layer.maskTargets && layer.drawMask);
      for (const layer of layers) {
        if (layer.maskTargets && layer.drawMask) {
          layer.draw(renderPass, viewport);
          continue;
        }
        const mask = masks.find((candidate) => candidate.maskTargets?.includes(layer.id));
        if (!mask) {
          layer.draw(renderPass, viewport);
          continue;
        }
        renderPass.setParameters({ stencilReference: 1 });
        mask.drawMask!(renderPass, viewport);
        renderPass.setParameters({ stencilReference: mask.maskMode === 'outside' ? 0 : 1 });
        layer.draw(renderPass, viewport);
        renderPass.setParameters({ stencilReference: 0 });
        mask.drawMask!(renderPass, viewport);
      }
      if (viewport instanceof GlobeViewport) {
        this.globeSurface?.drawLighting(renderPass, viewport);
      }
    });
    if (this.hovered && !layers.includes(this.hovered.layer)) {
      this.clearHover();
    }
    if (this.lastPointer && (this.tooltipCallback || this.layerManager.hasHoverStyles() || layers.some((layer) => layer.onHover))) {
      this.scheduleHoverRefresh();
    }
    this.notifyViewChange();
  };

  private notifyViewChange(initial?: (view: MapViewState) => void): void {
    if (this.viewListeners.size === 0) return;
    const viewport = this.viewport;
    assert(viewport && this.provider, 'Viewport is not ready; await map.ready');
    const camera = this.provider.getCameraState();
    const { longitude, latitude, zoom, bearing, pitch } = camera;
    const { width, height, dpr, projection = 'mercator' } = viewport;
    const globe = viewport instanceof GlobeViewport ? viewport : undefined;
    const key = [
      width, height, dpr, projection, longitude, latitude, zoom, bearing, pitch,
      globe?.mercatorWeight, globe?.mercator?.zoom, ...viewport.viewProjectionMatrix,
    ].join(',');
    if (!initial && key === this.viewKey) return;
    this.viewKey = key;
    const view = Object.freeze({
      camera: Object.freeze({ ...camera }), projection, width: width / dpr, height: height / dpr, dpr,
    });
    if (initial) {
      initial(view);
      return;
    }
    for (const listener of [...this.viewListeners]) {
      if (this.viewKey !== key) break;
      if (this.viewListeners.has(listener)) listener(view);
    }
  }

  /** Adds a layer: built serially in call order; returns the layer instance and propagates errors to the caller. */
  addLayer(config: ClusterLayerConfig): Promise<Layer & Pick<ClusterLayer, 'getClusters'>>;
  addLayer(config: CogLayerConfig): Promise<Layer & Pick<CogLayer, 'queryPixel'>>;
  addLayer(config: TerrainTileLayerConfig): Promise<Layer & Pick<TerrainTileLayer, 'setElevationScale' | 'queryElevation' | 'projectOnTerrain'>>;
  addLayer(layer: Layer, display?: LayerDisplayOptions): Promise<Layer>;
  addLayer(layerOrConfig: Layer | LayerConfig): Promise<Layer>;
  addLayer(layerOrConfig: Layer | LayerConfig, display?: LayerDisplayOptions): Promise<Layer> {
    return this.layerManager.add(layerOrConfig, display);
  }

  getLayer(id: string): Layer | undefined {
    return this.layerManager.get(id);
  }

  /** Updates a config-style layer: the new instance replaces the old one in its original order after building successfully. */
  updateLayer(id: string, patch: LayerUpdate): Promise<Layer> {
    return this.layerManager.update(id, patch);
  }

  setData(id: string, data: LayerDataInput): Promise<Layer> {
    return this.updateLayer(id, { data } as LayerUpdate);
  }

  /** Bulk-overrides the color and visibility of line or polygon features while keeping existing geometry. null clears the overrides. */
  setFeatureStates(id: string, updates: ReadonlyMap<FeatureId, FeatureState | null>): void {
    const layer = this.getLayer(id);
    assert(layer?.setFeatureStates, `Layer not found or does not support feature state: ${id}`);
    layer.setFeatureStates(updates);
    const hovered = this.hovered;
    if (hovered?.layer === layer && hovered.featureId !== undefined && updates.get(hovered.featureId)?.visible === false) {
      this.clearHover();
    }
  }

  removeLayer(id: string): boolean {
    return this.layerManager.remove(id);
  }

  /** Picks using CSS pixels relative to the container's top-left corner, same convention as project / MapPointerEvent.pixel. Overlapping 3D meshes are resolved by depth. */
  pick(pixel: [number, number]): PickInfo | null {
    const viewport = this.viewport;
    if (!viewport) return null;
    return this.pickDevice([pixel[0] * viewport.dpr, pixel[1] * viewport.dpr]);
  }

  /** @internal Picks using canvas physical pixels (the viewport.project output convention), reused by internal event chains. */
  private pickDevice(pixel: [number, number]): PickInfo | null {
    if (!this.viewport) return null;
    const layers = this.layerManager.visible(this.viewport.zoom);
    const masks = layers.filter((layer) => layer.maskTargets && layer.containsMaskPoint);
    let hit: { layer: Layer; featureIndex: number; depth: number } | undefined;
    for (let i = layers.length - 1; i >= 0; i--) {
      const layer = layers[i];
      if (!layer.pickable) continue;
      const mask = masks.find((candidate) => candidate.maskTargets?.includes(layer.id));
      if (mask) {
        const inside = mask.containsMaskPoint!(pixel, this.viewport);
        if ((mask.maskMode === 'outside' && inside) || (mask.maskMode !== 'outside' && !inside)) {
          continue;
        }
      }
      const mesh = layer.pickDepth?.(pixel, this.viewport);
      if (mesh !== undefined) {
        if (mesh && (!hit || mesh.depth < hit.depth)) hit = { layer, ...mesh };
        continue;
      }
      if (hit) continue;
      const featureIndex = layer.pick(pixel, this.viewport);
      if (featureIndex !== null) {
        hit = { layer, featureIndex, depth: Infinity };
        break;
      }
    }
    if (!hit) return null;
    const { layer, featureIndex } = hit;
    const featureId = layer.getFeatureId
      ? layer.getFeatureId(featureIndex)
      : layer.data?.featureIds?.[featureIndex];
    return {
      layer,
      featureIndex,
      ...(featureId !== undefined && { featureId }),
      pixel: [pixel[0] / this.viewport.dpr, pixel[1] / this.viewport.dpr],
      coordinate: this.coordinateAt(pixel),
      properties: layer.getFeatureProperties
        ? layer.getFeatureProperties(featureIndex)
        : layer.data
          ? getProperties(layer.data, featureIndex)
          : null,
    };
  }

  destroy(): void {
    if (this.destroyed) return;
    this.destroyed = true;
    for (const control of this.components.values()) control.destroy();
    this.components.clear();
    this.tooltip?.destroy();
    this.tooltip = undefined;
    this.attributionCleanup?.();
    this.attributionCleanup = undefined;
    this.controlOverlay?.remove();
    this.controlOverlay = undefined;
    this.scheduler.destroy();
    this.navigation?.destroy();
    this.navigation = undefined;
    this.viewListeners.clear();
    this.viewKey = '';
    this.resizeObserver?.disconnect();
    for (const fn of this.detach) fn();
    this.detach.length = 0;
    this.provider?.offCameraChange(this.onCameraChange);
    if (this.ownsProvider) this.provider?.destroy?.();
    this.provider = null;
    this.viewport = null;
    this.hovered = null;
    this.lastPointer = undefined;
    this.layerManager.destroy();
    this.globeSurface?.destroy();
    this.renderer?.device.destroy();
    // the basemap instance belongs to the user; L7 does not destroy it
    this.canvas.remove();
  }

  private layerContext(): LayerContext {
    assert(this.renderer && this.viewport, 'Layer runtime is not ready');
    return {
      device: this.renderer.device,
      viewport: this.viewport,
      invalidate: this.scheduler.invalidate,
    };
  }

  private readonly beforeLayerDestroy = (layer: Layer): void => {
    if (this.hovered?.layer === layer) this.clearHover();
  };

  private clearHover(): void {
    this.updateHover(null);
  }

  private scheduleHoverRefresh(): void {
    if (this.hoverRefreshQueued) return;
    this.hoverRefreshQueued = true;
    // Waits for the current frame so tile sublayers and symbol layout are up to date at pick time.
    queueMicrotask(() => {
      this.hoverRefreshQueued = false;
      if (!this.lastPointer) return;
      const pixel = eventPixel(this.lastPointer, this.canvas);
      const [x, y] = pixel;
      this.updateHover(x >= 0 && y >= 0 && x < this.canvas.width && y < this.canvas.height ? this.pickDevice(pixel) : null);
    });
  }

  private updateHover(info: PickInfo | null): void {
    const prev = this.hovered;
    const changed = info?.layer !== prev?.layer || (info?.featureId !== undefined
      ? info.featureId !== prev?.featureId
      : prev?.featureId !== undefined || info?.featureIndex !== prev?.featureIndex);
    this.hovered = info;
    if (prev && prev.layer !== info?.layer) this.layerManager.getInteraction(prev.layer)?.leave();
    if (info) this.layerManager.getInteraction(info.layer)?.move(info.featureId);
    this.updateTooltip(info);
    if (changed) {
      prev?.layer.onHover?.(null);
      info?.layer.onHover?.(info);
    }
  }

  private updateTooltip(info: PickInfo | null): void {
    if (!this.tooltipCallback) return;
    const coordinates = info?.coordinate;
    const content = info && coordinates ? this.tooltipCallback(info) : undefined;
    if (this.destroyed || this.hovered !== info) return;
    const tooltip = this.tooltip;
    if (!coordinates || content == null || content === '') {
      if (tooltip?.options.visible) tooltip.update({ visible: false });
    } else if (!tooltip) {
      this.controlOverlay ??= createControlOverlay(this.container);
      this.tooltip = new Popup(this, this.controlOverlay, {
        id: 'map-tooltip', type: 'popup', coordinates, content,
        visible: true, closeButton: false, interactive: false, offsetY: -10,
      });
    } else if (!tooltip.options.visible || content !== tooltip.options.content
      || coordinates.some((value, index) => value !== tooltip.options.coordinates[index])) {
      tooltip.update({ coordinates, content, visible: true });
    } else {
      tooltip.refresh();
    }
  }

  /** hover / click event proxy (the overlay canvas takes no events; listeners attach to the container) */
  private attachEvents(onMapClick?: MapOptions['onClick'], onPointerMove?: MapOptions['onPointerMove']): void {
    const pointerEvent = (originalEvent: MouseEvent, pixel: [number, number], pickInfo: PickInfo | null): MapPointerEvent => {
      const dpr = this.viewport?.dpr ?? this.dpr;
      return {
        pixel: pickInfo?.pixel ?? [pixel[0] / dpr, pixel[1] / dpr],
        coordinate: pickInfo ? pickInfo.coordinate : this.coordinateAt(pixel),
        pickInfo,
        originalEvent,
      };
    };
    const onMove = (e: MouseEvent): void => {
      if (isMapControlTarget(e.target, this.container)) {
        this.lastPointer = undefined;
        this.clearHover();
        return;
      }
      this.lastPointer = e;
      const pixel = eventPixel(e, this.canvas);
      const info = this.pickDevice(pixel);
      this.updateHover(info);
      onPointerMove?.(pointerEvent(e, pixel, info));
    };
    const onClick = (e: MouseEvent): void => {
      if (isMapControlTarget(e.target, this.container)) return;
      const pixel = eventPixel(e, this.canvas);
      const info = this.pickDevice(pixel);
      this.layerManager.selectFeature(info);
      if (info) info.layer.onClick?.(info);
      onMapClick?.(pointerEvent(e, pixel, info));
    };
    const onLeave = (): void => {
      this.lastPointer = undefined;
      this.clearHover();
    };
    this.container.addEventListener('mousemove', onMove);
    this.container.addEventListener('click', onClick);
    this.container.addEventListener('mouseleave', onLeave);
    this.detach.push(() => this.container.removeEventListener('mousemove', onMove));
    this.detach.push(() => this.container.removeEventListener('click', onClick));
    this.detach.push(() => this.container.removeEventListener('mouseleave', onLeave));
  }
}
