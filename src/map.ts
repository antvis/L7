import type { CameraProvider, MapConfig } from './basemap';
import { resolveBasemap } from './basemap/factory';
import { WebGLRenderer } from './engine/renderer';
import { WebMercatorViewport } from './engine/web-mercator';
import { createLayer, type LayerConfig } from './layer/factory';
import type { Layer, PickInfo } from './layer/layer';
import type { DataTable } from './source/table';

export interface MapOptions {
  /** 容器：id 字符串或 DOM 元素 */
  container: string | HTMLElement;
  /** 底图：声明式配置或 CameraProvider 实例；省略则无底图裸跑 */
  map?: MapConfig | CameraProvider;
}

/**
 * L7 顶级入口：虚拟地图容器。
 * 同步构造，内部异步初始化（底图 SDK 加载 / GPU 设备创建），就绪前 addLayer 自动入队。
 */
export class Map {
  private readonly container: HTMLElement;
  private readonly canvas: HTMLCanvasElement;
  private readonly layers: Layer[] = [];
  private readonly detach: (() => void)[] = [];
  private renderer: WebGLRenderer | null = null;
  private provider: CameraProvider | null = null;
  private basemapInstance: unknown = null;
  private ownsBasemap = false;
  private viewport: WebMercatorViewport | null = null;
  private hovered: PickInfo | null = null;
  private dpr = 1;
  private readonly readyPromise: Promise<void>;

  constructor(options: MapOptions) {
    const container =
      typeof options.container === 'string'
        ? (document.getElementById(options.container) ??
          (document.querySelector<HTMLElement>(options.container) as HTMLElement | null))
        : options.container;
    if (!(container instanceof HTMLElement)) {
      throw new Error(`[l7] container not found: ${options.container}`);
    }
    this.container = container;
    // overlay canvas 需要容器作为定位基准
    if (getComputedStyle(this.container).position === 'static') {
      this.container.style.position = 'relative';
    }
    const canvas = document.createElement('canvas');
    // z-index 保证 overlay 盖在底图 canvas 之上（底图后插入 DOM，默认叠在上面）
    canvas.style.cssText =
      'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;';
    this.container.appendChild(canvas);
    this.canvas = canvas;

    this.attachEvents();
    const ready = this.init(options.map);
    // 无人 await ready 时不产生 unhandled rejection
    ready.catch((e) => console.error('[l7] Map init failed:', e));
    this.readyPromise = ready;
  }

  get ready(): Promise<void> {
    return this.readyPromise;
  }

  /** 真实底图实例（maplibre Map / AMap.Map），无底图或自带 Provider 时为 null */
  get instance(): unknown {
    return this.basemapInstance;
  }

  private async init(map?: MapConfig | CameraProvider): Promise<void> {
    const basemap = await resolveBasemap(this.container, map);
    this.provider = basemap.provider;
    this.basemapInstance = basemap.instance;
    this.ownsBasemap = basemap.owns;
    // buffer 尺寸 = CSS 尺寸 × dpr，由 L7 完全拥有（v0 不处理 resize）
    this.dpr = window.devicePixelRatio || 1;
    this.canvas.width = this.canvas.clientWidth * this.dpr;
    this.canvas.height = this.canvas.clientHeight * this.dpr;
    this.renderer = await WebGLRenderer.create(this.canvas);
    this.provider.onCameraChange(this.render);
    this.render();
  }

  private readonly render = (): void => {
    const provider = this.provider!;
    const renderer = this.renderer!;
    const viewport = new WebMercatorViewport(
      provider.getCameraState(),
      this.canvas.width,
      this.canvas.height,
      this.dpr,
    );
    this.viewport = viewport;
    renderer.render((renderPass) => {
      for (const layer of this.layers) layer.draw(renderPass, viewport);
    });
  };

  /** 添加图层：配置对象（type 判别）或图层实例。就绪前自动入队。 */
  addLayer(layerOrConfig: Layer | LayerConfig): void {
    void this.readyPromise
      .then(async () => {
        const layer =
          'type' in layerOrConfig ? await createLayer(layerOrConfig) : layerOrConfig;
        layer.build(this.renderer!.device);
        this.layers.push(layer);
        this.render();
      })
      .catch((e) => console.error('[l7] addLayer failed:', e));
  }

  /** 命中检测：自顶层向下，返回首个命中要素的信息。 */
  pick(pixel: [number, number]): PickInfo | null {
    if (!this.viewport) return null;
    for (let i = this.layers.length - 1; i >= 0; i--) {
      const featureIndex = this.layers[i].pick(pixel, this.viewport);
      if (featureIndex !== null) {
        return {
          layer: this.layers[i],
          featureIndex,
          x: pixel[0],
          y: pixel[1],
          properties: getProperties(this.layers[i].data, featureIndex),
        };
      }
    }
    return null;
  }

  destroy(): void {
    for (const fn of this.detach) fn();
    this.detach.length = 0;
    this.provider?.offCameraChange(this.render);
    for (const layer of this.layers) layer.destroy();
    this.layers.length = 0;
    this.renderer?.device.destroy();
    const instance = this.basemapInstance as { remove?: () => void } | null;
    if (this.ownsBasemap && instance?.remove) instance.remove();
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

/** 事件坐标：CSS 像素 → 画布物理像素。 */
function eventPixel(
  e: MouseEvent,
  container: HTMLElement,
  canvas: HTMLCanvasElement,
): [number, number] {
  const rect = container.getBoundingClientRect();
  return [
    (e.clientX - rect.left) * (canvas.width / rect.width),
    (e.clientY - rect.top) * (canvas.height / rect.height),
  ];
}

/** 提取要素的非几何属性。 */
function getProperties(data: DataTable, index: number): Record<string, unknown> | null {
  const geometry = data.geometryColumn ?? 'geometry';
  const out: Record<string, unknown> = {};
  for (const field of data.arrow.schema.fields) {
    if (field.name === geometry) continue;
    const value = data.arrow.getChild(field.name)?.get(index);
    if (value !== null) out[field.name] = value;
  }
  return Object.keys(out).length > 0 ? out : null;
}
