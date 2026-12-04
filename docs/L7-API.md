# L7 3.0 API 文档

> 状态标注：✅ 已实现 ｜ 🚧 本轮迭代规划 ｜ 📌 远期（对应 `docs/L7-3.0-重构方案.md` 4.2 批次）
>
> 设计原则：
> - **一个顶级入口**：`Map` 是虚拟地图容器，Scene 从公开 API 移除（退化为内部编排）
> - **底图外置实例化（工厂形态）**：L7 持有容器，把容器递给用户定义的实例化过程。L7 不 import、不实例化、不销毁任何底图 SDK，也不声明 peerDependencies——`@antv/l7` 产物零底图依赖，用户按需自行安装底图 SDK
> - **配置对象式 API，不提供链式调用**（若未来提供链式，仅作为配置对象的语法糖）
> - **Overlay 模型**：引擎自带相机与画布，底图是 CameraProvider 协议背后的背景
> - **GeoArrow 列存为唯一内部数据表示**；视觉属性采用 deck.gl 风格 `get*` accessor
> - **AI 友好**：canonical `type`、必填 `id`、可序列化 `LayerSpec` 与字段/比例尺通道

## 1. 快速开始

```js
import { Map as MapLibreMap } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  // L7 把容器递给底图实例化过程；SDK 加载、样式、密钥仪式全在用户侧
  map: (container) =>
    new MapLibreMap({
      container,
      style: 'https://demotiles.maplibre.org/style.json',
      center: [121.47, 31.23],
      zoom: 3,
    }),
});

map.addLayer({
  id: 'cities',
  type: 'point',
  data: './cities.geojson',
  getRadius: 5,
  getFillColor: '#d93421',
  pickable: true,
  onHover: (info) => console.log(info),
});
```

## 2. Map —— 顶级入口 ✅

虚拟地图容器：包装外置底图实例、自建 overlay 画布、编排图层。**同步构造**，内部异步初始化（GPU 设备创建），就绪前 `addLayer` 自动入队。

### `new Map(options)`

| 参数 | 类型 | 说明 |
| --- | --- | --- |
| `container` | `string \| HTMLElement` | 容器。底图工厂 / 裸跑 / Provider 形态必填；实例直传时从实例派生（本字段被忽略） |
| `map` | `MapInput` | 底图：推荐工厂 `(container) => instance`（容器归 L7）；亦接受已挂载实例（存量地图场景）、`CameraProvider`、`{ type: 'none' }` |

### 实例成员

| 成员 | 状态 | 说明 |
| --- | --- | --- |
| `addLayer(layerOrConfig): Promise<Layer>` | ✅ | 按调用顺序串行解析与构建；重复 `id`、解析或资源错误通过 Promise 传播 |
| `getLayer(id): Layer \| undefined` | ✅ | 按稳定 `id` 查询已构建图层 |
| `updateLayer(id, patch): Promise<Layer>` | ✅ | 配置式图层在原顺序位置更新；新实例构建成功后才替换旧实例 |
| `setData(id, data): Promise<Layer>` | ✅ | 更新配置式图层的数据，语义等同于 `updateLayer(id, { data })` |
| `removeLayer(id): boolean` | ✅ | 销毁并移除图层；不存在时返回 `false` |
| `pick(pixel): PickInfo \| null` | ✅ | 命中检测（自顶层向下）。`pixel` 为画布物理像素坐标 |
| `ready: Promise<void>` | ✅ | 内部初始化完成信号；仅等待 init，不包含 addLayer 队列 |
| `instance: unknown` | ✅ | 传入的外置底图实例（原样返回）；裸跑或自带 Provider 时为 `null` |
| `destroy(): void` | ✅ | 解绑事件与相机监听、销毁图层与设备。**不销毁底图实例**（归用户所有） |

**DPR 处理** ✅：overlay buffer 尺寸 = CSS 尺寸 × `devicePixelRatio`（引擎拥有 buffer，物理像素渲染保证清晰度）；`getRadius` / `getSize` / `getWidth` 按 CSS 像素语义自动换算。**resize 处理待迭代**（v0 仅初始化时读取容器尺寸）。

## 3. Basemap —— 底图

### CameraProvider 协议 ✅（引擎内部唯一契约）

```ts
interface CameraProvider {
  getCameraState(): CameraState;   // { longitude, latitude, zoom, bearing, pitch }
  onCameraChange(cb: (state: CameraState) => void): void;
  offCameraChange(cb: (state: CameraState) => void): void;
}
```

### MapInput ✅（map 字段的接受类型）

```ts
type MapInput = BasemapFactory | BasemapInstance | CameraProvider | NoneBasemap;

// 底图工厂（推荐形态）：L7 持有容器并递给实例化过程。
// 返回值允许 Promise——覆盖高德等需异步加载 SDK 的场景；
// 各家构造签名差异（maplibre options 式 / 高德首参式）留在 lambda 内
type BasemapFactory = (container: HTMLElement) => BasemapInstance | Promise<BasemapInstance>;

// 受支持的底图实例（完整方法面校验，构造期拒绝而非运行期静默半坏）
type BasemapInstance = MapLibreInstance | GaodeInstance;

// maplibre 形状（mapbox-gl 同族免费兼容）；旋转为 getBearing，事件 'move'
interface MapLibreInstance {
  getCenter(): { lng: number; lat: number };
  getZoom(): number;
  getBearing(): number;
  getPitch(): number;
  getContainer(): HTMLElement;
  on(event: string, listener: () => void): unknown;
  off(event: string, listener: () => void): unknown;
}

// 高德形状（AMap.Map）；旋转为 getRotation，事件 mapmove/zoomchange/rotatechange；
// zoom 与 maplibre 有 1 级像素口径差，由 GaodeCameraProvider 自动校准（-1）
interface GaodeInstance {
  getCenter(): { lng: number; lat: number };
  getZoom(): number;
  getRotation(): number;
  getPitch(): number;
  getContainer(): HTMLElement;
  on(event: string, listener: () => void): unknown;
  off(event: string, listener: () => void): unknown;
}

// 裸跑配置（deck standalone 模式的对应物）
interface NoneBasemap { type: 'none'; center?: [number, number]; zoom?: number }
```

- 底图工厂：L7 解析容器后调用工厂，按实例形状自动分发（maplibre / 高德），`map.instance` 可达
- 已挂载实例直传：存量地图场景，容器从 `instance.getContainer()` 派生
- 自带 `CameraProvider`：高级出口，直接使用
- `{ type: 'none' }`：无底图，恒定相机
- **高德**：`map: (container) => new AMap.Map(container, {...})`——SDK 加载与密钥仪式全在用户侧；底图为 GCJ02，数据需同坐标系（WGS84 转换待坐标系决策）
- **Mapbox GL**：方法形状与 maplibre 同族，直接复用现有 Provider；需使用 Mercator 投影，不包含 globe 模式
- **天地图**：`style: tdtStyle(tk, type)`，`type` 可为 `vector` / `image` / `terrain`，默认为矢量底图
- **离线 / 内网**：MapLibre raster source 可直接指向本地 XYZ 或内网 WMTS 瓦片，无需新增 Provider

本地 XYZ 和 WMTS 只需替换 MapLibre style 中的瓦片 URL：

```js
const rasterStyle = {
  version: 8,
  sources: {
    basemap: {
      type: 'raster',
      tiles: ['/tiles/{z}/{x}/{y}.png'],
      // WMTS 亦可使用包含 {z} / {x} / {y} 的 KVP URL
      tileSize: 256,
    },
  },
  layers: [{ id: 'basemap', type: 'raster', source: 'basemap' }],
};
```

Mapbox 示例从 `examples/.env.local` 读取 `VITE_MAPBOX_TOKEN`；天地图可通过 `VITE_TDT_TOKEN` 覆盖公共示例 key，避免共享额度限流。SDK 与 token 都只存在示例工程，`@antv/l7` 仍保持零底图依赖。

### `CameraProvider`（自定义出口）

想接入非 maplibre 形状的底图或自定义相机（动画、联动），实现 3 个方法即可：`getCameraState` / `onCameraChange` / `offCameraChange`。`MapLibreCameraProvider` 是 L7 内部对 maplibre 形状实例的包装实现，不公开导出。

## 4. Source —— 数据 ✅

`DataTable`（GeoArrow 列存）是内部唯一数据表示。图层配置的 `data` 字段接受：

| 输入 | 解析 |
| --- | --- |
| URL 字符串 | `geojsonLoader` fetch + 解析 |
| `Uint8Array` | `geojsonLoader` 直接解析 |
| GeoJSON 对象 | `tableFromGeoJSON` 直转 |
| `DataTable` | 直接使用 |

`tableFromGeoJSON` 公开导出（纯数据场景构造 `DataTable`）；`geojsonLoader` 为内部实现，不导出。PointCloud 支持 PLY / LAS / LAZ URL 并在浏览器 Worker 中解析。MVT / COG 已有 v1 图层入口；数据格式后续路线为 PMTiles / FlatGeobuf + Worker 池、MVT Worker 解码和 COG 视口切窗。

## 5. Layers —— 图层

完整规范与逐图层配置表见 [`L7-Layer-Config.md`](./L7-Layer-Config.md)。

### 配置式图层（主形态）✅

```ts
const layer = await map.addLayer({
  id: 'earthquakes',
  type: 'point',
  data: './earthquakes.geojson',
  getRadius: {
    field: 'magnitude',
    scale: { type: 'sqrt', domain: [0, 10], range: [2, 20], clamp: true },
    fallback: 2,
  },
  getFillColor: '#d93421',
  pickable: true,
});
```

`LayerConfig` 服务运行时，允许 accessor 函数、事件回调、`DataTable`、`Uint8Array` 和图层专用栅格对象。`LayerSpec` 是其 JSON-safe 子集，供 AI / MCP / 持久化使用，不允许任意函数和非 JSON 数据。

Canonical `type`：`point`、`line`、`arc`、`polygon`、`heatmap`、`wind`、`grid`、`hexagon`、`cluster`、`bitmap`、`icon`、`text`、`mask`、`raster-tile`、`mvt`、`cog`、`trips`、`column`、`terrain`、`model`、`point-cloud`。

### 类式图层（等价形态）✅

```ts
map.addLayer(new PointLayer(dataTable, {
  id: 'runtime-points',
  getRadius: (datum) => Number(datum.properties.radius),
  getFillColor: '#1677ff',
}));
```

类名与配置 `type` 一一对应，包括 `ArcLayer`、`WindLayer`、`MvtLayer`、`CogLayer`、`TripsLayer`、`ColumnLayer`、`TerrainLayer`、`ModelLayer` 与 `PointCloudLayer`。

`PointCloudLayer` v1 接受锚点附近的东、北、上 XYZ 米制坐标与逐点 RGB/RGBA，也可直接传入 PLY / LAS / LAZ URL。配置 `lod: true` 时按固定空间块选择 1/16、1/4 或完整点数绘制。

### PickInfo ✅

```ts
interface PickInfo {
  layer: Layer;
  featureIndex: number;
  x: number; y: number;                        // 画布物理像素坐标
  properties: Record<string, unknown> | null; // 命中要素的非几何属性
}
```

### 事件代理 ✅

overlay canvas 为 `pointer-events: none` 且 `z-index: 2`（盖在底图 canvas 之上），鼠标事件由 `Map` 在容器上监听后经 `pick` 分发到命中图层的 `onHover`/`onClick`。

### 拾取与事件 ✅

`pickable` 默认 `false`；类式 API 提供 `onHover` / `onClick` 时自动视为可拾取，显式 `pickable: false` 可关闭。`Map.pick()` 从顶层向下跳过不可见或不可拾取图层。当前 CPU 拾取复杂度仍为 O(n)，GPU picking 为后续优化。

## 6. Channel / Scale —— 视觉映射 ✅（轴 C 基座）

每个 `get*` 属性接受常量、运行时 accessor 或可序列化 `ChannelSpec`：

```ts
getRadius: 5
getRadius: (datum, index) => Number(datum.properties.value) + index
getRadius: { value: 5 }
getRadius: {
  field: 'metrics.population',
  scale: { type: 'sqrt', domain: [0, 100], range: [2, 20], clamp: true },
  fallback: 2,
}
```

比例尺支持 `identity`、`linear`、`log`、`sqrt`、`quantize`、`threshold`、`ordinal`。缺失或不可映射值必须配置 `fallback` / `scale.unknown`，否则抛错，避免静默生成无效顶点。图例自动派生仍待后续实现。

## 7. Spec —— 声明式场景 🚧（轴 B）

图层级 `LayerSpec` 已落地：只允许 URL / JSON-safe GeoJSON、常量和声明式通道，不允许 accessor、事件回调、`DataTable` 或 `Uint8Array`。场景级 `{ basemap?, layers: LayerSpec[] }`、运行时 JSON Schema 校验与 `renderScene()` 仍待实现。

## 8. 与 2.x 的 API 对照

| 2.x | 3.0 | 说明 |
| --- | --- | --- |
| `new Scene({ id, map: new GaodeMap({...}) })` | `new Map({ container, map: (container) => new AMap.Map(container, {...}) })` | 容器给 L7、由 L7 递给底图，秩序与 2.x 一致（2.x 的 wrapper 内部就是这么做的） |
| 底图包装类转发 SDK 配置面 | 用户直接用 SDK 原生构造参数 | L7 零底图依赖 |
| `.source(data)` 数据进图层 | `data:` 字段进配置 | URL / GeoJSON / DataTable |
| `.color(field, values)` 链式 | `getFillColor: { field, scale }` | accessor 命名对齐 deck.gl，声明式通道服务 AI / JSON |
| `layer.on('click')` / `.active()` | `pickable` + `onClick` / `onHover` | 容器级事件代理 |
| Popup / Marker / Control 全家桶 | 📌 widgets 模块 | 方案 4.2 第 6 批 |

## 附录 A：当前导出清单 ✅（3.0.0-alpha.0）

```ts
// @antv/l7 —— index.ts 导出即模块 API，仅保留有真实用户面的成员
export const version: string;

export { Map };                                  // 顶级入口
export type { MapOptions };
export type { MapInput, BasemapFactory, NoneBasemap, BasemapInstance, MapLibreInstance, GaodeInstance };  // 底图输入
export { tdtStyle };                               // 天地图 maplibre style preset
export type { CameraProvider };                  // 自定义相机出口
export type { CameraState, Viewport };           // 被公开类型签名引用
export type { DataTable, FeatureCollection, DataInput };  // 数据管道
export { tableFromGeoJSON };
export type { Layer, PickInfo, LayerType, LayerConfig, LayerUpdate, LayerDataInput, LayerSpec };  // 图层
export type { IconMapping, TerrainImageData, ModelData, ModelPrimitiveData, PointCloudData };
export type { AccessorValue, ChannelSpec, ScaleSpec, ColorValue };
export { LAYER_TYPES };                              // canonical type 运行时清单
export { PointLayer, LineLayer, ArcLayer, PolygonLayer, HeatmapLayer, WindLayer };
export { GridLayer, HexagonLayer };
export { ClusterLayer, BitmapLayer, IconLayer, TextLayer, MaskLayer, RasterTileLayer };
export { MvtLayer, CogLayer, TripsLayer, ColumnLayer, TerrainLayer, ModelLayer, PointCloudLayer };
```

曾清理收回的内部成员（需要时再导出）：`WebGLRenderer`、`WebMercatorViewport`、`Renderer`、`pickNearest`、`parseColor`、`NullCameraProvider`、`MapLibreCameraProvider`、`geojsonLoader`、`Loader`、`SceneSpec`、`BasemapType`、`LayerData`、`EncodingChannel`、`Scale`、`LegendItem`。

## 附录 B：规划导出 🚧📌

- 📌 PMTiles/FlatGeobuf + Worker 化；MVT/COG 的 Worker/切窗优化；legend 自动派生（轴 C）；`renderScene()` + JSON Schema（轴 B）；widgets、`@antv/l7/react`；百度/腾讯等其余底图
- 🚧 resize 处理（v0 仅初始化时读取容器尺寸）；pick 性能（CPU → GPU）
