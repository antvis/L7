# L7 3.0 API 文档

> 状态标注：✅ 已实现 ｜ 🚧 本轮迭代规划 ｜ 📌 远期（对应 `docs/L7-3.0-重构方案.md` 4.2 批次）
>
> 设计原则：
> - **配置对象式 API，不提供链式调用**（2.x 的 `.color()/.size()/.shape()` 链式以 `encoding`/`style` 配置对象替代；若未来提供链式，仅作为配置对象的语法糖）
> - **Overlay 模型**：引擎自带相机与画布，底图只是 CameraProvider 协议背后的背景
> - **GeoArrow 列存为唯一内部数据表示**，数据加载显式、Loader 纯函数

## 1. 快速开始

```js
import { Scene, ScatterLayer, geojsonLoader } from '@antv/l7';

const scene = await Scene.create({
  container: 'map',
  basemap: {
    type: 'maplibre',
    style: 'https://demotiles.maplibre.org/style.json',
    center: [121.47, 31.23],
    zoom: 3,
  },
});

const data = await geojsonLoader('./cities.geojson');
scene.addLayer(new ScatterLayer(data, {
  size: 10,
  color: '#d93421',
  onHover: (info) => console.log(info),
}));
```

## 2. Scene —— 场景

场景是唯一入口，负责 overlay 画布管理、相机同步与图层编排。

### `Scene.create(options): Promise<Scene>` 🚧

| 参数 | 类型 | 说明 |
| --- | --- | --- |
| `container` | `string \| HTMLElement` | 地图容器（对齐 2.x 的 `id` 用法）🚧；当前实现为 `canvas: HTMLCanvasElement` |
| `basemap` | `BasemapSpec \| CameraProvider` | 声明式底图配置 🚧，或协议实例 ✅ |

异步静态工厂（GPU 设备创建天然异步）；Scene 自建 overlay canvas 并插入容器。

### 实例方法

| 方法 | 状态 | 说明 |
| --- | --- | --- |
| `addLayer(layer: Layer): void` | ✅ | 构建并渲染图层 |
| `pick(pixel: [number, number]): { layer, featureIndex } \| null` | ✅ | 屏幕坐标命中检测，自顶层向下；返回值是否携带要素属性数据（Arrow row）**待定** |
| `destroy(): void` | ✅ | 解绑相机监听、销毁图层与设备 |
| `removeLayer(layer)` | 📌 | |

## 3. Basemap —— 底图

### CameraProvider 协议 ✅

任何底图实现以下三方法即可接入引擎（引擎不 import 任何底图 SDK）：

```ts
interface CameraProvider {
  getCameraState(): CameraState;   // { longitude, latitude, zoom, bearing, pitch }
  onCameraChange(cb: (state: CameraState) => void): void;
  offCameraChange(cb: (state: CameraState) => void): void;
}
```

### 声明式 BasemapSpec 🚧

```ts
type BasemapSpec =
  | { type: 'maplibre'; style: string | object; center?: [number, number]; zoom?: number }
  | { type: 'gaode'; /* 轴 A：高德配置面 */ }
  | { type: 'none' };  // 无底图裸跑，引擎自持相机
```

- `type: 'maplibre'`：内部经 `createMapLibreBasemap()` 工厂创建 maplibre Map 并包装为 Provider，maplibre-gl 以 **dynamic import** 引入，保持 optional peer 语义
- 底图实例必须可达：`provider.map` 公开 🚧（用户挂 maplibre 原生控件时使用）

### `MapLibreCameraProvider(map)` ✅

maplibre-gl `Map` 实例的协议实现。单监听器转发（内部维护 listener 集合，`move` 事件统一分发），`destroy()` 解绑。

## 4. Source —— 数据

### `DataTable` ✅

引擎内部统一数据表示，基于 apache-arrow：

```ts
interface DataTable {
  readonly arrow: Table;            // GeoArrow 列存
  readonly geometryColumn?: string;  // 几何列名，非空间数据为 undefined
  readonly length: number;
}
```

### `geojsonLoader: Loader` ✅

```ts
(input: string | Uint8Array) => Promise<DataTable>
```

GeoJSON FeatureCollection（Point）→ GeoArrow 列存。字符串输入按 URL fetch，二进制输入直接解析。

### `Loader<TOptions>` 类型 ✅

纯函数签名 `(input: string | Uint8Array, options?) => Promise<DataTable>`，为 Worker 化与后续格式预留。

### 数据格式路线 📌

MVT / PMTiles / COG / FlatGeobuf 各自一个 Loader（复用 loaders.gl 生态，禁止自研解析器）；Loader 进 Web Worker 池，主线程零解析。

## 5. Layers —— 图层

### 图层契约（内部接口）✅

```ts
interface Layer {
  build(device): void;                     // Scene.addLayer 时调用
  draw(renderPass, viewport): void;        // 每帧由 Scene 编排
  pick(pixel, viewport): number | null;    // 返回命中要素索引
  destroy(): void;
}
```

### `ScatterLayer(data: DataTable, options?)` ✅

```ts
interface ScatterOptions {
  size?: number;                             // 点直径（px），默认 10
  color?: [number, number, number, number];  // RGBA 0-1
  color?: string;                           // CSS 字符串（'#d93421'）🚧
  onHover?: (info) => void;                 // 🚧
  onClick?: (info) => void;                 // 🚧
}
```

渲染：GeoArrow Point 列 → `gl.POINTS`，世界像素投影在 vertex shader 中完成（WebGL2，经 luma.gl v10）。

### 图层路线 📌

按方案 4.2 批次：point / line / polygon / heatmap / raster，每批 3-5 个；picking 路线为 GPU 化（当前为 CPU O(n) 拾取）。

## 6. Encoding —— 视觉映射 📌（轴 C）

图层视觉通道从常量升级为字段映射，`encoding` 是唯一的映射真源：

```ts
interface LayerData {
  data: DataTable;
  encoding?: Partial<Record<EncodingChannel, Scale>>;  // 'color' | 'size' | 'opacity' | 'shape'
  style?: Record<string, unknown>;
}

interface Scale {
  field: string;
  values: unknown[] | ((datum) => unknown);
}
```

- scale 求值与 legend 自动派生（`LegendItem`）由引擎完成
- 对应 2.x 体验：`.color('mag', ['#5B8FF9', '#5CCEA1'])` → `encoding: { color: { field: 'mag', values: ['#5B8FF9', '#5CCEA1'] } }`

## 7. Spec —— 声明式场景 📌（轴 B）

```ts
interface SceneSpec {
  basemap?: { type: BasemapType };        // BasemapType = 'maplibre' | 'gaode' | 'tdt' | 'none'
  layers: LayerData[];                     // data 支持 URL（Loader 自动解析）
}
```

`renderScene(spec)`：spec 经 JSON Schema 校验后驱动渲染，可直接注册为 MCP tool（Agent 场景）；spec 与 `Scene.create` 的 options 同形。

## 8. 与 2.x 的 API 对照

| 2.x | 3.0 | 说明 |
| --- | --- | --- |
| `new Scene({ id, map: new Mapbox({...}) })` | `await Scene.create({ container, basemap: { type: 'maplibre', ... } })` | 异步化；id 习惯保留（`string \| HTMLElement`）|
| 底图包装类（l7-maps 六类） | `BasemapSpec` + `CameraProvider` 协议 | 不再包装 SDK API 面，实例经 `provider.map` 可达 |
| `.source(data)` 数据进图层 | 显式 `loader` → `DataTable` → 图层 | spec 渲染（§7）回归"URL 自动加载"体验 |
| `.color(field, values)` 链式 | `encoding` 配置对象（§6） | 图形语法保留，链式不做 |
| `layer.on('click')` / `.active()` | `onClick` / `onHover` 回调 | 事件由 Scene 在 container 上代理 |
| Popup / Marker / Control 全家桶 | 📌 widgets 模块 | 方案 4.2 第 6 批 |

## 附录 A：当前导出清单 ✅

```ts
// @antv/l7（3.0.0-alpha.0）
export const version: string;

// engine
export type { CameraState, Viewport, Renderer, SceneOptions };
export { WebMercatorViewport, WebGLRenderer, Scene };
// basemap
export type { CameraProvider };
export { MapLibreCameraProvider };
// source
export type { DataTable, Loader };
export { geojsonLoader };
// layer
export type { EncodingChannel, Scale, LayerData, LegendItem, Layer, ScatterOptions };
export { ScatterLayer, pickNearest };
// spec
export type { SceneSpec, BasemapType };
```

## 附录 B：规划导出 🚧📌

- 🚧 `createMapLibreBasemap()`、`pick` 返回值属性形状、`color: string`
- 📌 `renderScene()`、`@antv/l7-spec`（JSON Schema）、`@antv/l7-react`、widgets、后续 Loader（MVT/PMTiles/COG）、GaodeCameraProvider（轴 A）
