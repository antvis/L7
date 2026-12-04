import {
  isBasemapInstance,
  resolveBasemap,
  type CameraProvider,
  type MapInput,
} from './basemap';
import { WebGLRenderer, WebMercatorViewport } from './engine';
import {
  createLayer,
  type LayerConfig,
  type LayerDataInput,
  type LayerUpdate,
  type Layer,
  type PickInfo,
} from './layer';
import { eventPixel, getProperties, isLayer, resolveContainer } from './utils';

export interface MapOptions {
  /**
   * 容器：id 或 DOM 元素。底图工厂 / 裸跑 / CameraProvider 形态必填；
   * 实例直传时从实例派生（container 字段被忽略）。
   */
  container?: string | HTMLElement;
  /**
   * 底图。推荐工厂形态：L7 把容器递给实例化过程，SDK 加载/密钥仪式全在用户侧，
   * 构造签名差异（maplibre options 式 / 高德首参式）留在 lambda 内。
   * 亦接受已挂载的实例、CameraProvider 或 { type: 'none' } 裸跑配置。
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
  private readonly layers: Layer[] = [];
  private readonly layerConfigs = new globalThis.Map<string, LayerConfig>();
  private readonly detach: (() => void)[] = [];
  private readonly mapInput: MapInput | undefined;
  private provider: CameraProvider | null = null;
  private ownsProvider = true;
  private basemapInstance: unknown = null;
  private renderer: WebGLRenderer | null = null;
  private viewport: WebMercatorViewport | null = null;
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

  private async init(): Promise<void> {
    const basemap = await resolveBasemap(this.container, this.mapInput);
    if (this.destroyed) {
      if (basemap.ownsProvider) {
        (basemap.provider as unknown as { destroy?: () => void }).destroy?.();
      }
      return;
    }

    // buffer 尺寸 = CSS 尺寸 × dpr，由 L7 完全拥有（v0 不处理 resize）
    this.dpr = window.devicePixelRatio || 1;
    this.canvas.width = this.canvas.clientWidth * this.dpr;
    this.canvas.height = this.canvas.clientHeight * this.dpr;
    const renderer = await WebGLRenderer.create(this.canvas);
    if (this.destroyed) {
      renderer.device.destroy();
      if (basemap.ownsProvider) {
        (basemap.provider as unknown as { destroy?: () => void }).destroy?.();
      }
      return;
    }
    this.provider = basemap.provider;
    this.ownsProvider = basemap.ownsProvider;
    this.basemapInstance = basemap.instance;
    this.renderer = renderer;
    this.provider.onCameraChange(this.onCameraChange);
    this.render();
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
    const viewport = this.provider!.createViewport
      ? this.provider!.createViewport(this.canvas.width, this.canvas.height, this.dpr)
      : new WebMercatorViewport(
          this.provider!.getCameraState(),
          this.canvas.width,
          this.canvas.height,
          this.dpr,
        );
    this.viewport = viewport;
    renderer.render((renderPass) => {
      const masks = this.layers.filter(
        (layer) => layer.visible && layer.maskTargets && layer.drawMask,
      );
      for (const layer of this.layers) {
        if (!layer.visible) continue;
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
  };

  /** rAF 渲染循环：仅脏标记（相机/图层变化、瓦片等异步资源就绪）时重绘。 */
  private readonly loop = (): void => {
    this.frameId = requestAnimationFrame(this.loop);
    if (!this.renderer || !this.provider) return;
    let layerDirty = false;
    for (const layer of this.layers) {
      if (layer.needsRedraw) {
        layer.needsRedraw = false;
        layerDirty = true;
      }
    }
    if (!this.dirty && !layerDirty) return;
    this.dirty = false;
    this.render();
  };

  /** 添加图层：按调用顺序串行构建，返回图层实例并向调用者传播错误。 */
  addLayer(layerOrConfig: Layer | LayerConfig): Promise<Layer> {
    const task = this.layerQueue.then(async () => {
      await this.readyPromise;
      if (this.destroyed) throw new Error('[l7] Map 已销毁，不能添加图层');
      if (!isLayer(layerOrConfig) && this.layers.some((layer) => layer.id === layerOrConfig.id)) {
        throw new Error(`[l7] layer.id 重复：${layerOrConfig.id}`);
      }
      const layer = isLayer(layerOrConfig) ? layerOrConfig : await createLayer(layerOrConfig);
      if (this.layers.some((current) => current.id === layer.id)) {
        throw new Error(`[l7] layer.id 重复：${layer.id}`);
      }
      if (this.destroyed) {
        layer.destroy();
        throw new Error('[l7] Map 已销毁，不能添加图层');
      }
      const controller = new AbortController();
      this.layerBuilds.add(controller);
      try {
        await layer.build(this.renderer!.device, controller.signal);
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
      this.layers.push(layer);
      if (!isLayer(layerOrConfig)) {
        this.layerConfigs.set(layer.id, { ...layerOrConfig });
      }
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
    return this.layers.find((layer) => layer.id === id);
  }

  /** 更新配置式图层：新实例构建成功后在原顺序位置替换。 */
  updateLayer(id: string, patch: LayerUpdate): Promise<Layer> {
    const task = this.layerQueue.then(async () => {
      await this.readyPromise;
      if (this.destroyed) throw new Error('[l7] Map 已销毁，不能更新图层');
      const previous = this.layers.find((layer) => layer.id === id);
      if (!previous) throw new Error(`[l7] 图层不存在：${id}`);
      const current = this.layerConfigs.get(id);
      if (!current) throw new Error('[l7] 类式图层不支持 updateLayer，请移除后重新添加');
      const config = {
        ...current,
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
        await layer.build(this.renderer!.device, controller.signal);
      } catch (error) {
        layer.destroy();
        throw error;
      } finally {
        this.layerBuilds.delete(controller);
      }
      const index = this.layers.indexOf(previous);
      if (this.destroyed || index < 0) {
        layer.destroy();
        throw new Error('[l7] 图层更新完成前已被移除');
      }
      if (this.hovered?.layer === previous) {
        previous.onHover?.(null);
        this.hovered = null;
      }
      this.layers[index] = layer;
      this.layerConfigs.set(id, config);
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
    const index = this.layers.findIndex((layer) => layer.id === id);
    if (index < 0) return false;
    const [layer] = this.layers.splice(index, 1);
    this.layerConfigs.delete(id);
    if (this.hovered?.layer === layer) {
      layer.onHover?.(null);
      this.hovered = null;
    }
    layer.destroy();
    this.dirty = true;
    return true;
  }

  /** 命中检测：自顶层向下，返回首个命中要素的信息。 */
  pick(pixel: [number, number]): PickInfo | null {
    if (!this.viewport) return null;
    const masks = this.layers.filter(
      (layer) => layer.visible && layer.maskTargets && layer.containsMaskPoint,
    );
    for (let i = this.layers.length - 1; i >= 0; i--) {
      if (!this.layers[i].visible || !this.layers[i].pickable) continue;
      const layer = this.layers[i];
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
    cancelAnimationFrame(this.frameId);
    for (const controller of this.layerBuilds) controller.abort();
    this.layerBuilds.clear();
    for (const fn of this.detach) fn();
    this.detach.length = 0;
    this.provider?.offCameraChange(this.onCameraChange);
    if (this.ownsProvider) {
      (this.provider as unknown as { destroy?: () => void })?.destroy?.();
    }
    for (const layer of this.layers) layer.destroy();
    this.layers.length = 0;
    this.layerConfigs.clear();
    this.renderer?.device.destroy();
    // 底图实例归用户所有，L7 不销毁
    this.canvas.remove();
  }

  /** hover / click 事件代理（overlay canvas 不接事件，监听挂容器） */
  private attachEvents(): void {
    const onMove = (e: MouseEvent): void => {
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
