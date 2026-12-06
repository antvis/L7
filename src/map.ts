import {
  isBasemapInstance,
  resolveBasemap,
  type CameraProvider,
  type MapInput,
} from './basemap';
import {
  type ControlConfig,
  type ControlUpdate,
  type PopupConfig,
  type PopupUpdate,
  type ScaleConfig,
  type ScaleUpdate,
} from './component';
import { Control } from './component/control';
import { Popup } from './component/popup';
import { Scale } from './component/scale';
import { createControlOverlay } from './component/utils';
import {
  GlobeSurface,
  GlobeViewport,
  WebGLRenderer,
  WebMercatorViewport,
  type CameraState,
  type RenderViewport,
} from './engine';
import {
  createLayer,
  type CogLayerConfig,
  type LayerConfig,
  type LayerDataInput,
  type LayerDisplayOptions,
  type LayerUpdate,
  type Layer,
  type PickInfo,
} from './layer';
import type { CogLayer } from './layer/cog';
import { cameraForBounds, eventPixel, getProperties, isLayer, resolveContainer } from './utils';

interface LayerEntry {
  layer: Layer;
  config?: LayerConfig;
  display: LayerDisplayOptions;
}

export interface MapOptions {
  /**
   * 容器：id 或 DOM 元素。底图工厂 / 裸跑 / CameraProvider 形态必填；
   * 实例直传时从实例派生（container 字段被忽略）。
   */
  container?: string | HTMLElement;
  /**
   * 底图。推荐工厂形态：L7 把容器递给实例化过程，SDK 加载/密钥仪式全在用户侧，
   * 构造签名差异（maplibre options 式 / 高德首参式）留在 lambda 内。
   * 亦接受已挂载的实例、CameraProvider 或 none / simple / globe 内置视图。
   */
  map?: MapInput;
}

/**
 * L7 顶级入口：虚拟地图容器。
 * 同步构造，内部异步初始化（底图工厂 / GPU 设备创建），就绪前 addLayer 自动入队。
 * L7 不实例化、不销毁任何底图 SDK——实例归用户所有。
 */
export class Map {
  private readonly container: HTMLElement;
  private readonly canvas: HTMLCanvasElement;
  private readonly layers: LayerEntry[] = [];
  private readonly detach: (() => void)[] = [];
  private readonly mapInput: MapInput | undefined;
  private readonly components = new globalThis.Map<string, Control | Popup | Scale>();
  private controlOverlay?: HTMLElement;
  private initialCamera!: CameraState;
  private provider: CameraProvider | null = null;
  private ownsProvider = true;
  private basemapInstance: unknown = null;
  private renderer: WebGLRenderer | null = null;
  private viewport: RenderViewport | null = null;
  private globeSurface: GlobeSurface | null = null;
  private resizeObserver: ResizeObserver | null = null;
  private hovered: PickInfo | null = null;
  private destroyed = false;
  private dpr = 1;
  private readonly readyPromise: Promise<void>;
  private layerQueue: Promise<void> = Promise.resolve();
  private readonly layerBuilds = new Set<AbortController>();

  constructor(options: MapOptions) {
    this.mapInput = options.map;

    // 容器解析：实例直传 → 从实例派生；其余形态（工厂/裸跑/Provider）→ 必须显式提供
    const fromInstance = options.map ? isBasemapInstance(options.map) : false;
    let container: HTMLElement;
    if (fromInstance) {
      container = (options.map as { getContainer(): HTMLElement }).getContainer();
      if (!(container instanceof HTMLElement)) {
        throw new Error('[l7] 底图实例的容器不可用');
      }
    } else {
      container = resolveContainer(options.container);
    }
    this.container = container;

    // overlay canvas 需要容器作为定位基准
    if (getComputedStyle(container).position === 'static') {
      container.style.position = 'relative';
    }
    const canvas = document.createElement('canvas');
    // z-index 保证 overlay 盖在底图 canvas 之上（底图后插入 DOM，默认叠在上面）
    canvas.style.cssText =
      'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;';
    container.appendChild(canvas);
    this.canvas = canvas;

    // ownsProvider 由 init 的解析结果决定
    this.attachEvents();
    const ready = this.init();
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
    await this.layerQueue;
    await this.readyPromise;
    if (!this.provider) throw new Error('[l7] Map 已销毁，不能导出图片');
    const basemap = this.provider.getCanvas?.();
    if (this.basemapInstance && (!basemap?.width || !basemap.height)) {
      throw new Error('[l7] 底图画布不可用，不能导出图片');
    }
    this.render();
    const image = document.createElement('canvas');
    image.width = this.canvas.width;
    image.height = this.canvas.height;
    const context = image.getContext('2d');
    if (!context) throw new Error('[l7] 无法创建图片导出画布');
    if (basemap) context.drawImage(basemap, 0, 0, image.width, image.height);
    context.drawImage(this.canvas, 0, 0);
    return new Promise((resolve, reject) => {
      image.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error('[l7] 无法编码 PNG 图片'));
      }, 'image/png');
    });
  }

  /** @internal */
  canSetCamera(): boolean {
    return Boolean(this.provider?.setCameraState);
  }

  async addComponent(config: ControlConfig): Promise<Control>;
  async addComponent(config: PopupConfig): Promise<Popup>;
  async addComponent(config: ScaleConfig): Promise<Scale>;
  async addComponent(config: ControlConfig | PopupConfig | ScaleConfig): Promise<Control | Popup | Scale>;
  async addComponent(config: ControlConfig | PopupConfig | ScaleConfig): Promise<Control | Popup | Scale> {
    await this.readyPromise;
    if (this.destroyed) throw new Error('[l7] Map 已销毁，不能添加组件');
    if (config.type !== 'control' && config.type !== 'popup' && config.type !== 'scale') throw new Error(`[l7] 不支持的组件类型：${(config as { type: string }).type}`);
    if (this.components.has(config.id)) throw new Error(`[l7] component.id 重复：${config.id}`);
    this.controlOverlay ??= createControlOverlay(this.container);
    const component = config.type === 'control'
      ? new Control(this, this.controlOverlay, config, this.initialCamera)
      : config.type === 'popup'
        ? new Popup(this, this.controlOverlay, config)
        : new Scale(this.controlOverlay, config, this.viewport!);
    this.components.set(component.id, component);
    return component;
  }

  getComponent(id: string): Control | Popup | Scale | undefined {
    return this.components.get(id);
  }

  async updateComponent(id: string, patch: ControlUpdate | PopupUpdate | ScaleUpdate): Promise<Control | Popup | Scale> {
    await this.readyPromise;
    const component = this.components.get(id);
    if (!component) throw new Error(`[l7] 组件不存在：${id}`);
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

  /** 相机方法在 ready 完成后可用。simple 将 longitude / latitude 用作平面 X / Y。 */
  getCamera(): CameraState {
    if (!this.provider) throw new Error('[l7] 相机尚不可用，请等待 map.ready');
    return this.provider.getCameraState();
  }

  setCamera(patch: Partial<CameraState>): void {
    const provider = this.provider;
    if (!provider) throw new Error('[l7] 相机尚不可用，请等待 map.ready');
    if (!provider.setCameraState) throw new Error('[l7] 当前相机提供者不支持设置相机');
    const viewport = this.viewport;
    provider.setCameraState(patch);
    if (viewport === this.viewport) this.onCameraChange();
  }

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

  /** 适配 southwest / northeast 范围，padding 使用 CSS 像素。 */
  fitBounds(bounds: [[number, number], [number, number]], { padding = 0 } = {}): void {
    if (!this.viewport) throw new Error('[l7] 视口尚不可用，请等待 map.ready');
    this.setCamera(cameraForBounds(bounds, this.viewport, padding));
  }

  /** 地图坐标 → 相对容器左上角的 CSS 像素。球面背面返回 null。 */
  project(coordinates: [number, number]): [number, number] | null {
    const viewport = this.viewport;
    if (!viewport || (viewport.projectDepth?.(coordinates) ?? 0) > 1) return null;
    const [x, y] = viewport.project(coordinates);
    return [x / viewport.dpr, y / viewport.dpr];
  }

  /** 相对容器左上角的 CSS 像素 → 地图坐标。球面外返回 null。 */
  unproject([x, y]: [number, number]): [number, number] | null {
    const viewport = this.viewport;
    if (!viewport) return null;
    const coordinates = viewport.unproject([x * viewport.dpr, y * viewport.dpr]);
    return Number.isFinite(coordinates[0]) && Number.isFinite(coordinates[1]) ? coordinates : null;
  }

  private canvasSize(): [number, number] {
    this.dpr = window.devicePixelRatio || 1;
    return [
      Math.max(1, Math.round(this.canvas.clientWidth * this.dpr)),
      Math.max(1, Math.round(this.canvas.clientHeight * this.dpr)),
    ];
  }

  private async init(): Promise<void> {
    const basemap = await resolveBasemap(this.container, this.mapInput);
    if (this.destroyed) {
      if (basemap.ownsProvider) basemap.provider.destroy?.();
      return;
    }

    [this.canvas.width, this.canvas.height] = this.canvasSize();
    const renderer = await WebGLRenderer.create(this.canvas);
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
    this.provider.onCameraChange(this.onCameraChange);
    this.render();
    if (basemap.ownsProvider && basemap.instance === null) this.attachNavigation();
    this.resizeObserver = new ResizeObserver(() => { this.dirty = true; });
    this.resizeObserver.observe(this.canvas);
    this.frameId = requestAnimationFrame(this.loop);
  }

  private dirty = true;
  private frameId = 0;
  private readonly onCameraChange = (): void => {
    // 相机事件同步渲染（mapbox beforeRender 同款思路）：底图事件触发时
    // 相机状态已是新值，立即重绘让 overlay 与底图同帧上屏——
    // 置 dirty 走 rAF 会落后底图一帧，快速拖拽时表现为图层错位。
    this.dirty = false;
    if (!this.renderer || !this.provider) return;
    this.render();
  };

  private readonly render = (): void => {
    const renderer = this.renderer!;
    const [width, height] = this.canvasSize();
    renderer.device.getCanvasContext().setDrawingBufferSize(width, height);
    const viewport = this.provider!.createViewport
      ? this.provider!.createViewport(width, height, this.dpr)
      : new WebMercatorViewport(this.provider!.getCameraState(), width, height, this.dpr);
    this.viewport = viewport;
    const layers = this.visibleLayers(viewport.zoom);
    for (const component of this.components.values()) {
      component.refresh(viewport);
    }
    renderer.render((renderPass) => {
      if (viewport instanceof GlobeViewport) {
        this.globeSurface ??= new GlobeSurface(renderer.device);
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
    });
    if (this.hovered && !layers.includes(this.hovered.layer)) {
      const { layer } = this.hovered;
      this.hovered = null;
      layer.onHover?.(null);
    }
  };

  private visibleLayers(zoom: number): Layer[] {
    return this.layers
      .filter(({ layer, display }) => layer.visible &&
        zoom >= (display.minVisibleZoom ?? -Infinity) &&
        zoom <= (display.maxVisibleZoom ?? Infinity))
      .sort((a, b) => (a.display.zIndex ?? 0) - (b.display.zIndex ?? 0))
      .map(({ layer }) => layer);
  }

  /** rAF 渲染循环：仅脏标记（相机/图层变化、瓦片等异步资源就绪）时重绘。 */
  private readonly loop = (): void => {
    this.frameId = requestAnimationFrame(this.loop);
    if (!this.renderer || !this.provider) return;
    let layerDirty = false;
    for (const { layer } of this.layers) {
      if (layer.needsRedraw) {
        layer.needsRedraw = false;
        layerDirty = true;
      }
    }
    if (!this.dirty && !layerDirty && this.dpr === (window.devicePixelRatio || 1)) return;
    this.dirty = false;
    this.render();
  };

  /** 添加图层：按调用顺序串行构建，返回图层实例并向调用者传播错误。 */
  addLayer(config: CogLayerConfig, display?: LayerDisplayOptions): Promise<Layer & Pick<CogLayer, 'queryPixel'>>;
  addLayer(layerOrConfig: Layer | LayerConfig, display?: LayerDisplayOptions): Promise<Layer>;
  addLayer(layerOrConfig: Layer | LayerConfig, display: LayerDisplayOptions = {}): Promise<Layer> {
    const task = this.layerQueue.then(async () => {
      await this.readyPromise;
      if (this.destroyed) throw new Error('[l7] Map 已销毁，不能添加图层');
      if (this.getLayer(layerOrConfig.id)) {
        throw new Error(`[l7] layer.id 重复：${layerOrConfig.id}`);
      }
      const layer = isLayer(layerOrConfig) ? layerOrConfig : await createLayer(layerOrConfig);
      if (this.destroyed) {
        layer.destroy();
        throw new Error('[l7] Map 已销毁，不能添加图层');
      }
      const controller = new AbortController();
      this.layerBuilds.add(controller);
      try {
        await layer.build(this.renderer!.device, controller.signal, this.viewport!);
      } catch (error) {
        layer.destroy();
        throw error;
      } finally {
        this.layerBuilds.delete(controller);
      }
      if (this.destroyed) {
        layer.destroy();
        throw new Error('[l7] Map 已销毁，不能添加图层');
      }
      const config = isLayer(layerOrConfig) ? undefined : { ...layerOrConfig };
      const { zIndex, minVisibleZoom, maxVisibleZoom } = { ...config, ...display };
      this.layers.push({ layer, config, display: { zIndex, minVisibleZoom, maxVisibleZoom } });
      this.dirty = true;
      return layer;
    });
    this.layerQueue = task.then(
      () => undefined,
      () => undefined,
    );
    return task;
  }

  getLayer(id: string): Layer | undefined {
    return this.layers.find(({ layer }) => layer.id === id)?.layer;
  }

  /** 更新配置式图层：新实例构建成功后在原顺序位置替换。 */
  updateLayer(id: string, patch: LayerUpdate): Promise<Layer> {
    const task = this.layerQueue.then(async () => {
      await this.readyPromise;
      if (this.destroyed) throw new Error('[l7] Map 已销毁，不能更新图层');
      const entry = this.layers.find(({ layer }) => layer.id === id);
      if (!entry) throw new Error(`[l7] 图层不存在：${id}`);
      const { layer: previous, config: current, display } = entry;
      const keys = Object.keys(patch);
      if (keys.length && keys.every((key) => key === 'zIndex' || key === 'minVisibleZoom' || key === 'maxVisibleZoom')) {
        entry.display = { ...display, ...patch };
        this.dirty = true;
        return previous;
      }
      if (!current) throw new Error('[l7] 类式图层不支持 updateLayer，请移除后重新添加');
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
      const controller = new AbortController();
      this.layerBuilds.add(controller);
      try {
        await layer.build(this.renderer!.device, controller.signal, this.viewport!);
      } catch (error) {
        layer.destroy();
        throw error;
      } finally {
        this.layerBuilds.delete(controller);
      }
      if (this.destroyed || !this.layers.includes(entry)) {
        layer.destroy();
        throw new Error('[l7] 图层更新完成前已被移除');
      }
      if (this.hovered?.layer === previous) {
        previous.onHover?.(null);
        this.hovered = null;
      }
      const { zIndex, minVisibleZoom, maxVisibleZoom } = config;
      entry.layer = layer;
      entry.config = config;
      entry.display = { zIndex, minVisibleZoom, maxVisibleZoom };
      previous.destroy();
      this.dirty = true;
      return layer;
    });
    this.layerQueue = task.then(
      () => undefined,
      () => undefined,
    );
    return task;
  }

  setData(id: string, data: LayerDataInput): Promise<Layer> {
    return this.updateLayer(id, { data } as LayerUpdate);
  }

  removeLayer(id: string): boolean {
    const index = this.layers.findIndex(({ layer }) => layer.id === id);
    if (index < 0) return false;
    const [{ layer }] = this.layers.splice(index, 1);
    if (this.hovered?.layer === layer) {
      layer.onHover?.(null);
      this.hovered = null;
    }
    layer.destroy();
    this.dirty = true;
    return true;
  }

  /** 以画布物理像素拾取自顶层向下的首个命中要素。 */
  pick(pixel: [number, number]): PickInfo | null {
    if (!this.viewport) return null;
    const layers = this.visibleLayers(this.viewport.zoom);
    const masks = layers.filter((layer) => layer.maskTargets && layer.containsMaskPoint);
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
      const featureIndex = layer.pick(pixel, this.viewport);
      if (featureIndex !== null) {
        return {
          layer,
          featureIndex,
          x: pixel[0],
          y: pixel[1],
          properties: layer.getFeatureProperties
            ? layer.getFeatureProperties(featureIndex)
            : layer.data
              ? getProperties(layer.data, featureIndex)
              : null,
        };
      }
    }
    return null;
  }

  destroy(): void {
    if (this.destroyed) return;
    this.destroyed = true;
    for (const control of this.components.values()) control.destroy();
    this.components.clear();
    this.controlOverlay?.remove();
    this.controlOverlay = undefined;
    cancelAnimationFrame(this.frameId);
    this.resizeObserver?.disconnect();
    for (const controller of this.layerBuilds) controller.abort();
    this.layerBuilds.clear();
    for (const fn of this.detach) fn();
    this.detach.length = 0;
    this.provider?.offCameraChange(this.onCameraChange);
    if (this.ownsProvider) this.provider?.destroy?.();
    this.provider = null;
    this.viewport = null;
    for (const { layer } of this.layers) layer.destroy();
    this.layers.length = 0;
    this.globeSurface?.destroy();
    this.renderer?.device.destroy();
    // 底图实例归用户所有，L7 不销毁
    this.canvas.remove();
  }

  private attachNavigation(): void {
    const container = this.container;
    const touchAction = container.style.touchAction;
    container.style.touchAction = 'none';
    let drag: { id: number; pixel: [number, number] } | null = null;
    const onDown = (event: PointerEvent): void => {
      if (event.button !== 0 || drag) return;
      drag = { id: event.pointerId, pixel: eventPixel(event, container, this.canvas) };
      container.setPointerCapture(event.pointerId);
    };
    const onMove = (event: PointerEvent): void => {
      const viewport = this.viewport;
      if (!viewport || drag?.id !== event.pointerId) return;
      const pixel = eventPixel(event, container, this.canvas);
      const [x, y] = viewport.unproject(drag.pixel);
      const [nextX, nextY] = viewport.unproject(pixel);
      drag.pixel = pixel;
      if (!Number.isFinite(x) || !Number.isFinite(nextX)) return;
      const [centerX, centerY] = this.getCenter();
      let dx = x - nextX;
      if (viewport.projection === 'globe') dx -= 360 * Math.round(dx / 360);
      this.setCenter([centerX + dx, centerY + y - nextY]);
    };
    const onEnd = (event: PointerEvent): void => {
      if (drag?.id === event.pointerId) drag = null;
    };
    const onWheel = (event: WheelEvent): void => {
      event.preventDefault();
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? container.clientHeight : 1;
      const pixels = event.deltaY * unit;
      this.setZoom(Math.max(-10, Math.min(24, this.getZoom() - pixels * 0.002)));
    };
    container.addEventListener('pointerdown', onDown);
    container.addEventListener('pointermove', onMove);
    container.addEventListener('lostpointercapture', onEnd);
    container.addEventListener('wheel', onWheel, { passive: false });
    this.detach.push(() => {
      if (drag) container.releasePointerCapture(drag.id);
      container.removeEventListener('pointerdown', onDown);
      container.removeEventListener('pointermove', onMove);
      container.removeEventListener('lostpointercapture', onEnd);
      container.removeEventListener('wheel', onWheel);
      container.style.touchAction = touchAction;
    });
  }

  /** hover / click 事件代理（overlay canvas 不接事件，监听挂容器） */
  private attachEvents(): void {
    const onMove = (e: MouseEvent): void => {
      if (e.target instanceof Node && this.controlOverlay?.contains(e.target)) {
        onLeave();
        return;
      }
      const info = this.pick(eventPixel(e, this.container, this.canvas));
      const changed =
        info?.layer !== this.hovered?.layer ||
        info?.featureIndex !== this.hovered?.featureIndex;
      if (!changed) return;
      const prev = this.hovered;
      this.hovered = info;
      prev?.layer.onHover?.(null);
      info?.layer.onHover?.(info);
    };
    const onClick = (e: MouseEvent): void => {
      const info = this.pick(eventPixel(e, this.container, this.canvas));
      if (info) info.layer.onClick?.(info);
    };
    const onLeave = (): void => {
      const prev = this.hovered;
      this.hovered = null;
      prev?.layer.onHover?.(null);
    };
    this.container.addEventListener('mousemove', onMove);
    this.container.addEventListener('click', onClick);
    this.container.addEventListener('mouseleave', onLeave);
    this.detach.push(() => this.container.removeEventListener('mousemove', onMove));
    this.detach.push(() => this.container.removeEventListener('click', onClick));
    this.detach.push(() => this.container.removeEventListener('mouseleave', onLeave));
  }
}
