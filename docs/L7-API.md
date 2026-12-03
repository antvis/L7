# L7 3.0 API 文档

> 状态标注：✅ 已实现 ｜ 🚧 本轮迭代规划 ｜ 📌 远期（对应 `docs/L7-3.0-重构方案.md` 4.2 批次）
>
> 设计原则：
> - **一个顶级入口**：`Map` 是虚拟地图容器，Scene 从公开 API 移除（退化为内部编排）
> - **底图外置实例化**：用户在自己的工程里 `new MapLibreMap()` / `new AMap.Map()`，实例传入 L7。L7 不 import、不实例化、不销毁任何底图 SDK——`@antv/l7` 产物零底图依赖，maplibre-gl 等保持真 optional peer
> - **配置对象式 API，不提供链式调用**（若未来提供链式，仅作为配置对象的语法糖）
> - **Overlay 模型**：引擎自带相机与画布，底图是 CameraProvider 协议背后的背景
> - **GeoArrow 列存为唯一内部数据表示**；`size`/`color` 等用户尺寸均为 CSS 像素语义

## 1. 快速开始

```js
import { Map as MapLibreMap } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { Map } from '@antv/l7';

// 底图由用户实例化（SDK 加载、密钥等仪式归用户），实例传入 L7
const basemap = new MapLibreMap({
  container: 'map',
  style: 'https://demotiles.maplibre.org/style.json',
  center: [121.47, 31.23],
  zoom: 3,
});

const map = new Map({ map: basemap });

map.addLayer({
  type: 'scatter',
  data: './cities.geojson',
  size: 10,
  color: '#d93421',
  onHover: (info) => console.log(info),
});
```

## 2. Map —— 顶级入口 ✅

虚拟地图容器：包装外置底图实例、自建 overlay 画布、编排图层。**同步构造**，内部异步初始化（GPU 设备创建），就绪前 `addLayer` 自动入队。

### `new Map(options)`

| 参数 | 类型 | 说明 |
| --- | --- | --- |
| `map` | `MapInput` | 外置底图实例 / `CameraProvider` / `{ type: 'none' }` 裸跑配置；省略亦为裸跑 |
| `container` | `string \| HTMLElement` | 可选；传入底图实例时容器自动从实例派生（`instance.getContainer()`），裸跑时必填 |

### 实例成员

| 成员 | 状态 | 说明 |
| --- | --- | --- |
| `addLayer(layerOrConfig): void` | ✅ | 图层配置对象（`{ type, data, ... }`）或图层实例；未就绪时入队。内部数据解析是异步的，"已返回"不等于"已渲染" |
| `pick(pixel): PickInfo \| null` | ✅ | 命中检测（自顶层向下）。`pixel` 为画布物理像素坐标 |
| `ready: Promise<void>` | ✅ | 内部初始化完成信号；仅等待 init，不包含 addLayer 队列 |
| `instance: unknown` | ✅ | 传入的外置底图实例（原样返回）；裸跑或自带 Provider 时为 `null` |
| `destroy(): void` | ✅ | 解绑事件与相机监听、销毁图层与设备。**不销毁底图实例**（归用户所有） |

**DPR 处理** ✅：overlay buffer 尺寸 = CSS 尺寸 × `devicePixelRatio`（引擎拥有 buffer，物理像素渲染保证清晰度）；`size` 等 API 尺寸按 CSS 像素语义自动换算。**resize 处理待迭代**（v0 仅初始化时读取容器尺寸）。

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
type MapInput = MapLibreInstance | CameraProvider | NoneBasemap;

// 外置底图实例（鸭子类型，maplibre Map / AMap.Map 结构满足；高德判别见轴 A）
interface MapLibreInstance {
  getCenter(): { lng: number; lat: number };
  getZoom(): number;
  getBearing(): number;
  getPitch(): number;
  getContainer(): HTMLElement;
  on(event: string, listener: () => void): unknown;
  off(event: string, listener: () => void): unknown;
}

// 裸跑配置（deck standalone 模式的对应物）
interface NoneBasemap { type: 'none'; center?: [number, number]; zoom?: number }
```

- 底图实例：同步包装为 `MapLibreCameraProvider`（`move` 事件 → 相机状态转发），`map.instance` 可达
- 自带 `CameraProvider`：高级出口，直接使用
- `{ type: 'none' }`：无底图，恒定相机
- 轴 A（高德）：用户自行 `new AMap.Map()`（含 key/安全码仪式）后传实例，或显式包 `GaodeCameraProvider`

### `MapLibreCameraProvider(instance)` ✅

外置 maplibre 实例的协议实现，亦可单独使用。构造参数为结构类型 `MapLibreInstance`——L7 的产物（含 d.ts）不依赖 maplibre-gl。

## 4. Source —— 数据 ✅

`DataTable`（GeoArrow 列存）是内部唯一数据表示。图层配置的 `data` 字段接受：

| 输入 | 解析 |
| --- | --- |
| URL 字符串 | `geojsonLoader` fetch + 解析 |
| `Uint8Array` | `geojsonLoader` 直接解析 |
| GeoJSON 对象 | `tableFromGeoJSON` 直转 |
| `DataTable` | 直接使用 |

`geojsonLoader` / `tableFromGeoJSON` 保留导出（纯数据处理场景）。数据格式路线 📌：MVT / PMTiles / COG / FlatGeobuf + Worker 池。

## 5. Layers —— 图层

### 配置式图层（主形态）✅

```ts
map.addLayer({
  type: 'scatter',
  data: DataInput,
  size?: number,                              // 直径，CSS 像素
  color?: string | [r, g, b, a],              // CSS 字符串或 0-1 元组
  onHover?: (info: PickInfo | null) => void,  // 命中变化时触发，离开为 null
  onClick?: (info: PickInfo) => void,
});
```

`type` 分发到图层工厂；后续图层并入 `LayerConfig` 联合与注册表。

### 类式图层（等价形态）✅

```ts
map.addLayer(new ScatterLayer(dataTable, { size, color, onHover, onClick }));
```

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

### 图层路线 📌

point / line / polygon / heatmap / raster 按方案 4.2 批次；拾取 GPU 化（当前 CPU O(n)）。

## 6. Encoding —— 视觉映射 📌（轴 C）

`encoding` 是映射唯一真源（类型已定，实现待轴 C）：

```ts
encoding?: Partial<Record<'color' | 'size' | 'opacity' | 'shape', Scale>>;
interface Scale { field: string; values: unknown[] | ((datum) => unknown); }
```

对应 2.x 体验：`.color('mag', ['#5B8FF9', '#5CCEA1'])` → `encoding: { color: { field: 'mag', values: ['#5B8FF9', '#5CCEA1'] } }`；scale 求值与 legend 自动派生由引擎完成。

## 7. Spec —— 声明式场景 📌（轴 B）

`SceneSpec { basemap?, layers: LayerData[] }`；`renderScene(spec)` 经 JSON Schema 校验后驱动渲染，可直接注册为 MCP tool。spec 的 layers 与 `addLayer(config)` 参数形状一致。

## 8. 与 2.x 的 API 对照

| 2.x | 3.0 | 说明 |
| --- | --- | --- |
| `new Scene({ id, map: new GaodeMap({...}) })` | `new Map({ map: amapInstance })` | **形态几乎一致**：用户创建地图对象、传入；容器自动从实例派生 |
| 底图包装类转发 SDK 配置面 | 用户直接用 SDK 原生构造参数 | L7 零底图依赖 |
| `.source(data)` 数据进图层 | `data:` 字段进配置 | URL / GeoJSON / DataTable |
| `.color(field, values)` 链式 | `encoding` 配置对象（轴 C） | 图形语法保留，链式不做 |
| `layer.on('click')` / `.active()` | `onClick` / `onHover` 回调 | 容器级事件代理 |
| Popup / Marker / Control 全家桶 | 📌 widgets 模块 | 方案 4.2 第 6 批 |

## 附录 A：当前导出清单 ✅（3.0.0-alpha.0）

```ts
// @antv/l7
export const version: string;

export { Map };                                       // 顶级入口
export type { MapOptions };
export type { CameraState, Viewport, Renderer };      // engine
export { WebMercatorViewport, WebGLRenderer };
export type { CameraProvider, MapInput, NoneBasemap, MapLibreInstance };  // basemap
export { MapLibreCameraProvider, NullCameraProvider };
export type { DataTable, Loader, PointCollection, DataInput };  // source
export { geojsonLoader, tableFromGeoJSON };
export type { Layer, PickInfo, LayerConfig, ScatterOptions, ... };  // layer
export { ScatterLayer, pickNearest };
export type { SceneSpec, BasemapType };               // spec（形状已定）
export { parseColor };                                // utils
```

## 附录 B：规划导出 🚧📌

- 📌 `GaodeCameraProvider` + 高德实例判别（轴 A）；MVT/PMTiles/COG Loader + Worker 化；encoding/scale/legend（轴 C）；`renderScene()` + JSON Schema（轴 B）；widgets、`@antv/l7/react`
- 🚧 resize 处理（v0 仅初始化时读取容器尺寸）；pick 性能（CPU → GPU）
