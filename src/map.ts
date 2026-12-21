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
  type MarkerConfig,
  type MarkerUpdate,
  type PopupConfig,
  type PopupUpdate,
  type ScaleConfig,
  type ScaleUpdate,
} from './component';
import { Attribution, type AttributionOptions } from './component/attribution';
import { Control } from './component/control';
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
  type GeographicProjection,
  type RenderViewport,
} from './engine';
import {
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
import type { CogLayer } from './layer/cog';
import type { TerrainTileLayer } from './layer/terrain-tile';
import { placeSymbolLayers } from './layer/utils/symbol-layout';
import { FrameScheduler, LayerManager, StandaloneNavigation } from './runtime';
import type { FeatureId } from './source';
import { assert, cameraForBounds, eventPixel, getBasemapContainer, getProperties, isMapControlTarget, parseCSSPadding, resolveContainer } from './utils';

export interface MapViewState {
  readonly camera: Readonly<CameraState>;
  readonly projection: GeographicProjection | 'cartesian';
  /** CSS pixels. */
  readonly width: number;
  readonly height: number;
  readonly dpr: number;
}

export interface MapPointerEvent {
  /** 相对地图容器左上角的 CSS 像素坐标。 */
  pixel: [number, number];
  /** 与底图同坐标基准的地图坐标。 */
  coordinate: [number, number] | null;
  pickInfo: PickInfo | null;
  originalEvent: MouseEvent;
}

export interface MapOptions {
  /**
   * 容器：id 或 DOM 元素。底图工厂 / 裸跑 / CameraProvider 形态必填；
   * 实例直传时从实例派生（container 字段被忽略）。
   */
  container?: string | HTMLElement;
  /**
   * 底图。推荐工厂形态：L7 把容器递给实例化过程，SDK 加载/密钥仪式全在用户侧，
   * 不同 SDK 的构造方法留在工厂内。
   * 亦接受已挂载的实例、CameraProvider 或 none / cartesian / globe 内置视图。
   */
  map?: MapInput;
  /** 内置视图的最小缩放级别。外置底图和自定义 Provider 自行配置。 */
  minZoom?: number;
  /** 内置视图的最大缩放级别。外置底图和自定义 Provider 自行配置。 */
  maxZoom?: number;
  /** 内置视图的相机中心范围，按 [最小坐标, 最大坐标] 排列，不跨日期变更线。 */
  maxBounds?: [[number, number], [number, number]];
  /** 为鼠标命中的可拾取要素返回提示文本；返回空值时隐藏提示。 */
  tooltip?: (info: PickInfo) => string | null | undefined;
  /** 点击地图时调用，空白处的 pickInfo 为 null。 */
  onClick?: (event: MapPointerEvent) => void;
  /** 指针在地图内移动时调用，包括同一要素内的连续移动。 */
  onPointerMove?: (event: MapPointerEvent) => void;
  /** L7 为内置视图渲染的署名条目；外置底图 SDK 自带署名。 */
  attribution?: AttributionOptions;
}

/**
 * L7 顶级入口：虚拟地图容器。
 * 同步构造，内部异步初始化（底图工厂 / GPU 设备创建），就绪前 addLayer 自动入队。
 * L7 不实例化、不销毁任何底图 SDK——实例归用户所有。
 */
export class Map {
  private readonly container: HTMLElement;
  private readonly canvas: HTMLCanvasElement;
  private readonly detach: (() => void)[] = [];
  private readonly mapInput: MapInput | undefined;
  private readonly scheduler: FrameScheduler;
  private readonly layerManager: LayerManager;
  private readonly components = new globalThis.Map<string, Control | Marker | Popup | Scale>();
  private readonly tooltipCallback?: MapOptions['tooltip'];
  private tooltip?: Popup;
  private readonly attributionOptions?: AttributionOptions;
  private attribution?: Attribution;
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

    // 容器解析：实例直传 → 从实例派生；其余形态（工厂/裸跑/Provider）→ 必须显式提供
    const basemap = options.map;
    let container: HTMLElement;
    if (isBasemapInstance(basemap)) {
      container = getBasemapContainer(basemap);
      assert(container instanceof HTMLElement, 'Basemap container is unavailable');
    } else {
      container = resolveContainer(options.container);
    }
    this.container = container;

    // overlay canvas 需要容器作为定位基准
    if (getComputedStyle(container).position === 'static') {
      container.style.position = 'relative';
    }
    const canvas = document.createElement('canvas');
    // z-index 保证 overlay 盖在底图 canvas 之上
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
    // 无人 await ready 时不产生 unhandled rejection
    ready.catch((e) => console.error('[l7] Map init failed:', e));
    this.readyPromise = ready;
  }

  get ready(): Promise<void> {
    return this.readyPromise;
  }

  /** 外置底图实例（工厂返回或用户直传），无底图或自带 Provider 时为 null */
  get instance(): unknown {
    return this.basemapInstance;
  }

  getContainer(): HTMLElement {
    return this.container;
  }

  /** 将当前底图和可见图层合成为设备像素分辨率的 PNG。 */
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
  addComponent(config: MarkerConfig): Promise<Marker>;
  addComponent(config: PopupConfig): Promise<Popup>;
  addComponent(config: ScaleConfig): Promise<Scale>;
  addComponent(config: ControlConfig | MarkerConfig | PopupConfig | ScaleConfig): Promise<Control | Marker | Popup | Scale>;
  async addComponent(config: ControlConfig | MarkerConfig | PopupConfig | ScaleConfig): Promise<Control | Marker | Popup | Scale> {
    await this.readyPromise;
    assert(!this.destroyed, 'Cannot add a component to a destroyed map');
    const { type } = config;
    assert(type === 'control' || type === 'marker' || type === 'popup' || type === 'scale', `Unsupported component type: ${type}`);
    assert(!this.components.has(config.id), `Duplicate component.id: ${config.id}`);
    this.controlOverlay ??= createControlOverlay(this.container);
    const component = config.type === 'control'
      ? new Control(this, this.controlOverlay, config, this.initialCamera)
      : config.type === 'popup'
        ? new Popup(this, this.controlOverlay, config)
        : config.type === 'marker'
          ? new Marker(this, this.controlOverlay, config)
          : new Scale(this.controlOverlay, config, this.viewport!);
    this.components.set(component.id, component);
    return component;
  }

  getComponent(id: string): Control | Marker | Popup | Scale | undefined {
    return this.components.get(id);
  }

  async updateComponent(id: string, patch: ControlUpdate | MarkerUpdate | PopupUpdate | ScaleUpdate): Promise<Control | Marker | Popup | Scale> {
    await this.readyPromise;
    const component = this.components.get(id);
    assert(component, `Component not found: ${id}`);
    component.update(patch);
    return component;
  }

  removeComponent(id: string): boolean {
    const control = this.components.get(id);
    if (!control) return false;
    this.components.delete(id);
    control.destroy();
    return true;
  }

  /** 相机方法在 ready 完成后可用。平面视图将 longitude / latitude 用作 X / Y，也可用 getCenter / setCenter。 */
  getCamera(): CameraState {
    assert(this.provider, 'Camera is not ready; await map.ready');
    return this.provider.getCameraState();
  }

  getProjection(): GeographicProjection | 'cartesian' {
    assert(this.viewport, 'Viewport is not ready; await map.ready');
    return this.viewport.projection ?? 'mercator';
  }

  /** 切换内置经纬度视图的投影，保留相机参数和已添加的图层。 */
  setProjection(projection: GeographicProjection): void {
    assert(this.provider, 'Viewport is not ready; await map.ready');
    assert(this.provider instanceof StandaloneCameraProvider, 'setProjection requires a built-in geographic view');
    this.provider.setProjection(projection);
  }

  /** 飞到内置经纬度视图中的目标相机，可同时平滑切换投影。被打断时返回 false。 */
  flyTo(options: CameraFlightOptions): Promise<boolean> {
    assert(this.provider instanceof StandaloneCameraProvider, 'flyTo requires a ready built-in geographic view');
    return this.provider.flyTo(options, () => {
      const { width, height, dpr } = this.viewport!;
      return [width, height, dpr];
    });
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

  /** 地图中心，与底图同坐标基准：高德/腾讯=GCJ-02，百度=BD-09，其余=WGS-84。 */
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

  /** 球面光照（globe 视图）：太阳直射点驱动的昼夜明暗。传 null 关闭。 */
  setLighting(lighting: GlobeLightingOptions | null): void {
    this.globeLighting = lighting;
    this.globeSurface?.setLighting(lighting);
    this.scheduler.renderNow();
  }

  getLighting(): GlobeLightingOptions | null {
    return this.globeLighting;
  }

  /**
   * 适配 southwest / northeast 范围。padding 遵循 CSS 简写规则，单位为 CSS 像素，默认 0。
   * bounds 与底图同坐标基准；球面保留 globeOffset，按可用空间缩放。
   * duration 为毫秒；大于 0 时平滑飞行到目标视野（复用 flyTo），缺省瞬时到达。
   * 瞬时适配返回 undefined；动画适配返回与 flyTo 一致的 Promise，被打断时 resolve false。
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

  /** 地图坐标（与底图同基准）→ 相对容器左上角的 CSS 像素。球面背面返回 null。 */
  project(coordinates: [number, number]): [number, number] | null {
    const viewport = this.viewport;
    if (!viewport || (viewport.projectDepth?.(coordinates) ?? 0) > 1) return null;
    const [x, y] = viewport.project(coordinates);
    return [x / viewport.dpr, y / viewport.dpr];
  }

  /** 相对容器左上角的 CSS 像素 → 地图坐标（与底图同基准）。球面外返回 null。 */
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

    // 部分 SDK 初始化时会清空容器，在底图工厂完成后挂载画布。
    this.container.appendChild(this.canvas);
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
    if (!entries?.length || this.attribution) return;
    this.controlOverlay ??= createControlOverlay(this.container);
    this.attribution = new Attribution(this.controlOverlay, options);
    // 底图适配器的默认条目未来在此拼在用户条目之前；按 id 去重，先到先得。
    const byId = new globalThis.Map<string, NonNullable<AttributionOptions['entries']>[number]>();
    for (const entry of entries) if (!byId.has(entry.id)) byId.set(entry.id, entry);
    this.attribution.setEntries([...byId.values()]);
  }

  private readonly onCameraChange = (): void => {
    // 相机事件同步渲染（mapbox beforeRender 同款思路）：底图事件触发时
    // 相机状态已是新值，立即重绘让 overlay 与底图同帧上屏——
    // 置 dirty 走 rAF 会落后底图一帧，快速拖拽时表现为图层错位。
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

  /** 添加图层：按调用顺序串行构建，返回图层实例并向调用者传播错误。 */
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

  /** 更新配置式图层：新实例构建成功后在原顺序位置替换。 */
  updateLayer(id: string, patch: LayerUpdate): Promise<Layer> {
    return this.layerManager.update(id, patch);
  }

  setData(id: string, data: LayerDataInput): Promise<Layer> {
    return this.updateLayer(id, { data } as LayerUpdate);
  }

  /** 批量覆盖线或面要素的颜色和可见性，保留现有几何。null 清除覆盖。 */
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

  /** 以相对容器左上角的 CSS 像素拾取，与 project / MapPointerEvent.pixel 同口径。重叠三维网格按深度判断。 */
  pick(pixel: [number, number]): PickInfo | null {
    const viewport = this.viewport;
    if (!viewport) return null;
    return this.pickDevice([pixel[0] * viewport.dpr, pixel[1] * viewport.dpr]);
  }

  /** @internal 以画布物理像素拾取（viewport.project 输出口径），供内部事件链路复用。 */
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
    const featureId = layer.getFeatureId?.(featureIndex) ?? layer.data?.featureIds?.[featureIndex];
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
    this.attribution?.destroy();
    this.attribution = undefined;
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
    // 底图实例归用户所有，L7 不销毁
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
    // 等待当前帧完成，拾取时瓦片子图层和符号布局都已更新。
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

  /** hover / click 事件代理（overlay canvas 不接事件，监听挂容器） */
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
