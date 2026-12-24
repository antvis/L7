# 地图 Map

L7 `Map` API 参考：接入底图、控制相机、添加和更新图层与组件、拾取要素，以及导出 PNG。

## 最简案例

[安装 L7](https://l7.antv.vision/zh/documentation/quickstart/index.md#%E5%AE%89%E8%A3%85-l7) 后，为页面上的 `#map` 元素设置高度。构造函数同步返回实例；读取或修改相机之前，先等待 `ready`。

```typescript
import { Map } from '@antv/l7';

const map = new Map({ container: 'map' });
await map.ready;
```

## MapOptions

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `container` | `string \| HTMLElement` | - | 容器 ID 或 DOM 元素。除直接传入底图 SDK 实例外，此字段必填。 |
| `map` | `MapInput` | `{ type: 'none' }` | [选择内置视图，或接入外部底图或相机](#map-的传入方式)。 |
| `attribution` | `AttributionOptions` | - | 在内置视图角落展示版权信息。见[版权信息](#版权信息)。 |
| `tooltip` | `(info: PickInfo) => string \| null \| undefined` | - | 为悬停命中的要素返回纯文本提示。返回 `null`、`undefined` 或空字符串时隐藏。不自动启用图层拾取。 |
| `onClick` | `(event: MapPointerEvent) => void` | - | 地图点击，包括空白处。 |
| `onPointerMove` | `(event: MapPointerEvent) => void` | - | 鼠标在地图内连续移动，包括同一要素内。 |

### `map` 的传入方式

`MapInput` 接受内置视图（`none`、`cartesian`、`globe`）、底图工厂、已有 SDK 地图实例，或自定义 `CameraProvider`。省略 `map` 时选择 `none`。各视图默认值、手势配置及服务接入方式见[底图](https://l7.antv.vision/zh/documentation/basemaps/configuration/index.md)。

### 指针事件

`MapPointerEvent.pixel` 是相对容器左上角的 CSS 像素；`coordinate` 是对应的地图坐标，没有交点时为 `null`。未命中可拾取要素时，`pickInfo` 为 `null`。`originalEvent` 是浏览器的 `MouseEvent`。图层上的独立回调见[拾取与图层交互](https://l7.antv.vision/zh/documentation/advanced/picking/index.md)。

## 版权信息

`attribution` 在内置视图（`none`、`cartesian`、`globe`）的角落展示版权信息，收起为信息图标，点击展开。接入外部底图 SDK 时由 SDK 自行渲染版权信息，此配置不生效。

```typescript
const map = new Map({
  container: 'map',
  attribution: {
    entries: [
      { label: '© OpenStreetMap contributors', url: 'https://www.openstreetmap.org/copyright' },
      { label: 'Imagery © NASA' },
    ],
  },
});
```

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `entries` | `AttributionEntry[]` | - | 要展示的条目，按传入原样渲染，去重由调用方负责。为空或省略时不渲染。 |
| `position` | `ControlPosition` | `bottom-right` | 停靠位置：`top-left`、`top`、`top-right`、`bottom-left`、`bottom`、`bottom-right`、`left-top`、`left`、`left-bottom`、`right-top`、`right`、`right-bottom`。以 `left` 或 `right` 开头为纵向，其余为横向。 |
| `offsetX`, `offsetY` | `number` | `0` | 相对停靠角的像素偏移。 |
| `collapsible` | `boolean` | `true` | 收起为信息图标；`false` 时面板始终展开。 |

`AttributionEntry` 为 `{ label: string; url?: string }`，带 `url` 的条目在新标签页打开。公开展示前，请核对底图服务的授权和署名要求，见[底图](https://l7.antv.vision/zh/documentation/basemaps/index.md#%E6%8E%A5%E5%85%A5%E6%88%96%E5%A4%8D%E7%94%A8-sdk-%E5%BA%95%E5%9B%BE)。

## API 速查

| API | 参考 |
| --- | --- |
| `ready`、`instance`、`getContainer`、`destroy` | [实例生命周期](#实例生命周期) |
| `exportImage` | [导出地图](#导出地图) |
| `getCamera`、`setCamera`、`resetView`、`getViewport`、`getCenter`、`setCenter`、`getZoom`、`setZoom`、`getBearing`、`setBearing`、`getPitch`、`setPitch`、`fitBounds`、`resetCameraClippingRange`、`project`、`unproject` | [相机和坐标](#相机和坐标) |
| `flyTo` | [相机飞行](#flyto) |
| `getProjection`、`setProjection` | [投影切换](#setprojection) |
| `setLighting`、`getLighting` | [光照](#setlighting) |
| `subscribeView` | [订阅视口变化](#subscribeview) |
| `suspendGestures` | [暂时暂停手势](#suspendgestures) |
| `addLayer`、`getLayer`、`updateLayer`、`setData`、`setFeatureStates`、`removeLayer`、`pick` | [Map 上的图层方法](#map-上的图层方法) |
| `addComponent`、`getComponent`、`updateComponent`、`removeComponent` | [Map 上的组件方法](#map-上的组件方法) |

## 实例生命周期

### `ready`

`map.ready: Promise<void>`

相机、渲染器和视口初始化后兑现，初始化失败时拒绝。调用相机方法前先等待它。`addLayer` 和 `addComponent` 已在内部等待。

```typescript
await map.ready;
```

### `instance`

`map.instance: unknown`

就绪后读取应用提供的底图 SDK 实例。使用内置视图或自定义 `CameraProvider` 时返回 `null`。

```typescript
await map.ready;
console.log(map.instance);
```

### `getContainer`

`map.getContainer(): HTMLElement`

返回地图容器，可在构造后立即调用。传入外部底图实例时，返回该实例的容器。

```typescript
const container = map.getContainer();
```

### `destroy`

`map.destroy(): void`

释放 L7 的图层、组件、画布和监听器。外部底图 SDK 与应用传入的 `CameraProvider` 由应用管理。

```typescript
map.destroy();
```

## Map 上的图层方法

本节示例复用[快速开始](https://l7.antv.vision/zh/documentation/quickstart/index.md)中的 `map` 和 `places`，并使用新的图层 ID，可以在同一张地图上运行。

| 方法 | 用途 |
| --- | --- |
| [`addLayer`](#addlayer) | 构建并添加图层 |
| [`getLayer`](#getlayer) | 按 ID 查找图层 |
| [`updateLayer`](#updatelayer) | 更新图层配置 |
| [`setData`](#setdata) | 替换图层数据 |
| [`setFeatureStates`](#setfeaturestates) | 批量覆盖要素的颜色或可见性 |
| [`removeLayer`](#removelayer) | 移除图层 |
| [`pick`](#pick) | 按画布像素拾取 |
| [通用配置](#通用配置) | 图层配置、显示范围和序列化 |

### `addLayer`

`map.addLayer(config: LayerConfig): Promise<Layer>`

等待地图初始化，按调用顺序构建图层。`id` 必须唯一，显示选项直接写在图层配置中。图层构建失败时 Promise 拒绝。[`CogLayerConfig`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#querypixel) 和 [`TerrainTileLayerConfig`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#setelevationscale) 的重载会在返回类型中提供各自的专属方法。

```typescript
await map.addLayer({ id: 'sample-places', type: 'point', data: places, zIndex: 10 });
```

添加自定义 `Layer` 实例时，可以用 `map.addLayer(layer, display?)` 传入可选的 `LayerDisplayOptions`。

### `getLayer`

`map.getLayer(id: string): Layer | undefined`

按 ID 返回当前图层实例。图层还未添加完成或已移除时返回 `undefined`。

```typescript
const visible = map.getLayer('sample-places')?.visible;
```

### `updateLayer`

`map.updateLayer(id: string, patch: LayerUpdate): Promise<Layer>`

浅合并配置，保留 `id` 和 `type`。嵌套字段传入完整的新值。一般先构建新图层，成功后在原位置替换旧实例。只更新 `zIndex`、`minVisibleZoom` 或 `maxVisibleZoom` 时会原地更新，不重建图层。ID 不存在或更新失败时 Promise 拒绝。

```typescript
const layer = await map.updateLayer('sample-places', { radius: 12 });
```

### `setData`

`map.setData(id: string, data: LayerDataInput): Promise<Layer>`

替换配置式图层的 `data` 并返回更新后的图层。数据类型由图层决定，例如点图层可用 `DataInput`，矢量瓦片用 URL 模板。`bitmap` 使用 `updateLayer(id, { image })` 替换影像。

```typescript
await map.setData('sample-places', 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr');
```

### `hover` 和 `selection`

在 `addLayer()` 或 `updateLayer()` 中配置 `hover` 设置临时悬停样式，或配置 `selection` 启用点击单选。两项均接受 `{ fill?, stroke? }`，适用于能拾取且返回要素 ID 的 `point`、`polygon`、`line`、`arc` 和 `mvt` 图层。支持的颜色通道与 `setFeatureStates()` 相同。同一要素同时命中时，选中样式优先。高亮不会覆盖应用通过 `setFeatureStates()` 保存的状态。文本提示使用地图的 `tooltip` 选项。

### `setFeatureStates`

`map.setFeatureStates(layerId: string, updates: ReadonlyMap<FeatureId, FeatureState | null>): void`

适用于 `point`、`polygon`、`line`、`arc` 和 `mvt`。普通图层依次使用 `featureId`、GeoJSON `feature.id` 或行号。点和面可覆盖 `fill`，已配置描边的点和面可覆盖 `stroke`，线和弧线可覆盖 `stroke`。每项更新替换该 ID 的覆盖值。传入 `null` 恢复默认样式，`visible: false` 会同时隐藏要素并跳过拾取。

用拾取结果的 `featureId` 更新 MVT 要素状态。原始 ID 只在当前瓦片和源图层内有效；用 [`data.promoteId`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#mvt) 指定稳定的业务 ID 后，同一源图层中该 ID 相同的片段才会跨瓦片共享状态。覆盖值属于当前图层实例，瓦片重载后会重新应用。

下面添加一个点图层并覆盖第一个要素的填充色。`places` 没有显式要素 ID，所以使用行号 `0`。

```typescript
import type { FeatureId, FeatureState } from '@antv/l7';

await map.addLayer({ id: 'stateful-places', type: 'point', data: places, radius: 10, zIndex: 20 });
map.setFeatureStates('stateful-places', new globalThis.Map<FeatureId, FeatureState>([
  [0, { fill: '#f5222d' }],
]));
```

### `removeLayer`

`map.removeLayer(id: string): boolean`

按 ID 移除并销毁已添加的图层。找到时返回 `true`，ID 不存在时返回 `false`。

```typescript
const removed = map.removeLayer('sample-places');
```

### `pick`

`map.pick(pixel: [number, number]): PickInfo | null`

使用相对于容器左上角的 CSS 像素（与 `project` / `unproject` 同口径），从叠放顶层向下找首个可见、可拾取且位于遮罩范围内的命中。`PickInfo` 包含 `layer`、`featureIndex`、CSS 像素 `pixel`、可为空的地图坐标 `coordinate` 和 `properties`。图层提供要素标识时还返回 `featureId`。无命中时返回 `null`。

```typescript
await map.addLayer({ id: 'pickable-places', type: 'point', data: places, pickable: true });
const pixel = map.project([120.148, 30.249]);
if (pixel) {
  console.log(map.pick(pixel)?.properties);
}
```

### 通用配置

`LayerConfig` 是各内置图层配置的联合类型。每个配置需要唯一的 `id` 和一个 `type`。各类型的完整字段见[图层配置](https://l7.antv.vision/zh/documentation/layers/configuration/index.md)。

### `LayerDisplayOptions`

`LayerDisplayOptions` 控制叠放顺序（`zIndex`）和可见缩放范围（`minVisibleZoom`、`maxVisibleZoom`）。绘制、遮罩与拾取使用同一可见范围。瓦片配置中的 `minTileZoom` 和 `maxTileZoom` 用于选择瓦片层级。

```typescript
await map.updateLayer('sample-places', { zIndex: 10, minVisibleZoom: 6, maxVisibleZoom: 18 });
```

### `LayerSpec`

`LayerSpec` 用于 JSON 配置，可保存常量和字段映射。运行时函数、事件回调和 `DataTable` 使用 `LayerConfig`。外部 JSON 需要应用校验后再传给 `addLayer`。参见[可序列化图层](https://l7.antv.vision/zh/documentation/advanced/layer-spec/index.md)。

```typescript
import type { LayerSpec } from '@antv/l7';

const spec: LayerSpec = { id: 'saved-places', type: 'point', data: '/places.geojson' };
const json = JSON.stringify(spec);
```

## Map 上的组件方法

本节示例沿用[快速开始](https://l7.antv.vision/zh/documentation/quickstart/index.md)中的 `map`。各类型的参数、默认值和使用示例见[组件配置](https://l7.antv.vision/zh/documentation/components/configuration/index.md)。

| 方法 | 用途 |
| --- | --- |
| [`addComponent`](#addcomponent) | 添加控件、绘制编辑器、标记、弹窗或比例尺 |
| [`getComponent`](#getcomponent) | 按 ID 查找组件 |
| [`updateComponent`](#updatecomponent) | 更新组件配置 |
| [`removeComponent`](#removecomponent) | 移除组件 |

### `addComponent`

`map.addComponent(config: ControlConfig | DrawConfig | MarkerConfig | PopupConfig | ScaleConfig): Promise<Control | Draw | Marker | Popup | Scale>`

等待地图初始化后返回新组件。相同 ID 重复添加时 Promise 拒绝。

`type` 支持 `control`、`draw`、`marker`、`popup` 和 `scale`。TypeScript 根据 `config.type` 推断返回的组件类型。Draw 的完整用法和配置见[地图绘制](https://l7.antv.vision/zh/documentation/component/draw/index.md)。

```typescript
const control = await map.addComponent({ id: 'navigation', type: 'control' });
```

### `getComponent`

`map.getComponent(id: string): Control | Draw | Marker | Popup | Scale | undefined`

按 ID 查找当前实例。未添加或已移除时返回 `undefined`。用 `options` 读取配置。

```typescript
console.log(map.getComponent('navigation')?.options);
```

### `updateComponent`

`map.updateComponent(id: string, patch: ControlUpdate | DrawUpdate | MarkerUpdate | PopupUpdate | ScaleUpdate): Promise<Control | Draw | Marker | Popup | Scale>`

浅合并补丁并返回同一实例的 Promise。各更新类型允许修改原配置中除 `id` 和 `type` 外的字段。按目标组件类型传入补丁。ID 不存在时 Promise 拒绝。

```typescript
await map.updateComponent('navigation', { visible: false });
```

### `removeComponent`

`map.removeComponent(id: string): boolean`

移除组件并销毁其 DOM 和监听器。ID 存在时返回 `true`，否则返回 `false`。

```typescript
const removed = map.removeComponent('navigation');
```

## WebMCP

使用 `@antv/l7/webmcp` 可以把当前地图的视角、图层和样式操作开放给支持 WebMCP 的 AI。参见 [WebMCP 指南](https://l7.antv.vision/zh/documentation/advanced/webmcp/index.md)，了解如何注册工具、在 Chrome 中调试，以及连接 AI 助手。

## 导出地图

### `exportImage`

`map.exportImage(): Promise<Blob>`

以设备像素分辨率导出 PNG，合成当前底图画布和可见图层。支持 L7 内置视图和能提供可读画布的底图，例如 MapLibre GL、Mapbox GL 和高德。导出前等待底图和瓦片加载，Mapbox GL 需启用 `preserveDrawingBuffer`。DOM 控件与弹窗留在页面上。

返回值是 PNG `Blob`，不是 Base64 字符串。预览或下载时，用 `URL.createObjectURL(png)` 生成 URL，赋给 `img.src` 或下载链接的 `href`。不再需要该 URL 时，调用 `URL.revokeObjectURL(url)` 释放。参见 [PNG 导出示例](https://l7.antv.vision/zh/examples/map-export-png/index.md)。

```typescript
const png = await map.exportImage();
console.log(png.type); // image/png
```

## 相机和坐标

先执行 `await map.ready`。`project`、`unproject` 和[拾取](#pick)都使用 CSS 像素。

### `setProjection`

`map.setProjection(projection: 'mercator' | 'globe'): void`

内置 `none` 和 `globe` 视图可在 Web Mercator 平面与球面之间切换。图层实例、瓦片缓存和相机参数继续使用。切到平面时，极区中心纬度会限制到 Web Mercator 的有效范围。`raster-tile` 和 `mvt` 使用同一套 XYZ 地址，球面的极区覆盖范围取决于瓦片数据。外部底图通过各自的 SDK 管理投影。

```typescript
await map.ready;
map.setProjection('globe');
```

### `flyTo`

`map.flyTo(options: CameraFlightOptions): Promise<boolean>`

在 L7 内置经纬度视图中按帧更新相机。`CameraFlightOptions` 接受任意 `CameraState` 字段以及可选的 `projection`、`duration`。指定 `projection` 可在球面与墨卡托之间平滑过渡，`zoom` 使用目标投影的级别。飞行结束返回 `true`，被新飞行、直接设置相机、手势或销毁打断时返回 `false`。`duration` 默认 1800 毫秒，设为 0 可立即到达。

设置 `preloadOnly: true` 会提前请求可见 L7 栅格瓦片图层的沿途和落点影像，当前相机继续保持原有状态。搭配 `duration: 0` 时只预加载落点。返回 `true` 表示已安排请求，瓦片随后异步加载。

```typescript
await map.ready;
await map.flyTo({ projection: 'mercator', longitude: 6.8694, latitude: 45.9237, zoom: 12 });
```

### `subscribeView`

`map.subscribeView(listener: (view: MapViewState) => void): () => void`

在 `await map.ready` 之后订阅。监听器立即收到当前视口，并在相机、投影、视口尺寸或 DPR 变化时收到更新。此时 `map.project()` 使用同一视口。

`MapViewState` 包含 `camera`、`projection`、`width`、`height` 和 `dpr`。宽高以 CSS 像素计。调用返回的函数取消订阅。

```typescript
await map.ready;
const unsubscribe = map.subscribeView(({ camera }) => {
  console.log(camera.zoom);
});
map.setZoom(8);
unsubscribe();
```

### `suspendGestures`

`map.suspendGestures(): () => void`

在 `await map.ready` 之后调用，可暂停 L7 独立地图的内置手势。每次调用都返回一个释放函数，全部释放后手势才会恢复。同一个释放函数可以重复调用。相机 API 仍可用，第三方底图的手势由对应 SDK 管理。

```typescript
const release = map.suspendGestures();
try {
  await editGeometry();
} finally {
  release();
}
```

自定义 DOM 覆盖物可添加 `data-l7-no-gesture`，将覆盖物的输入与内置地图手势分开。

### `setLighting`

`map.setLighting(lighting: GlobeLightingOptions | null): void`

更新内置 `globe` 视图的光照。`GlobeLightingOptions` 的 `sun` 为必填的太阳直射点 `[经度, 纬度]`，单位为度；`ambient` 控制夜半球最低亮度，默认 0.06；`softness` 控制晨昏线过渡宽度，默认 0.12。传入 `null` 关闭光照。光照只在内置 `globe` 视图渲染，其他视图忽略。配置方式见[底图配置](https://l7.antv.vision/zh/documentation/basemaps/configuration/index.md#%E5%9C%B0%E7%90%83%E5%85%89%E7%85%A7)，效果参见[月球示例](https://l7.antv.vision/zh/examples/scene-moon/index.md)。

```typescript
await map.ready;
map.setLighting({ sun: [90, 0] });
```

### `getLighting`

`map.getLighting(): GlobeLightingOptions | null`

读取当前光照配置，未设置时返回 `null`。

```typescript
await map.ready;
console.log(map.getLighting()); // { sun: [90, 0] }
```

### `getProjection`

`map.getProjection(): 'mercator' | 'globe' | 'cartesian'`

读取 L7 图层当前使用的投影。见[球面和平面切换示例](https://l7.antv.vision/zh/examples/camera-globe-cities/index.md)。

```typescript
await map.ready;
console.log(map.getProjection()); // 初始的 none 视图输出 'mercator'
```

### `getCamera`

`map.getCamera(): CameraState`

读取 `longitude`、`latitude`、`zoom`、`bearing` 和 `pitch`。角度单位为度。`cartesian` 视图的 `longitude` 和 `latitude` 表示 X 和 Y。

```typescript
const camera = map.getCamera();
```

### `setCamera`

`map.setCamera(patch: Partial<CameraState>): void`

更新所提供的字段，适合同时调整多个相机参数。自定义相机提供者需要实现 `setCameraState`。

```typescript
map.setCamera({ zoom: 13, pitch: 35 });
```

### `resetView`

`map.resetView(): void`

恢复地图初始化时的相机，不切换当前投影。内置 `reset-view` 按钮使用此方法，要求相机提供者支持更新。如需切换到应用指定的相机状态，使用 [`setCamera`](#setcamera)。

```typescript
await map.addComponent({
  id: 'home-button', type: 'control',
  buttons: [{ id: 'home', label: '回到初始位置', icon: '首页', onClick: ({ map }) => map.resetView() }],
});
```

### `getViewport`

`map.getViewport(): Viewport`

等待 `map.ready` 后读取当前视口。只需要投影名称时，使用 [`getProjection`](#getprojection)。视口的尺寸和投影方法使用设备像素，而 Map 上的 [`project`](#project) 和 [`unproject`](#unproject) 使用 CSS 像素。

`getViewport()` 只读取当前状态；需要随视图变化更新时，使用 [`subscribeView`](#subscribeview)。例如，自定义平面比例尺可以在回调中读取 `metersPerUnit`，将 100 CSS 像素的线段换算为米：

```typescript
await map.ready;
const unsubscribe = map.subscribeView(({ width, height }) => {
  const { projection, metersPerUnit } = map.getViewport();
  if (projection !== 'cartesian' || metersPerUnit === undefined) return;
  const a = map.unproject([width / 2, height / 2]);
  const b = map.unproject([width / 2 + 100, height / 2]);
  if (a && b) console.log(Math.hypot(b[0] - a[0], b[1] - a[1]) * metersPerUnit);
});
```

移除自定义覆盖物时，调用 `unsubscribe()` 取消订阅。

### `getCenter`

`map.getCenter(): [number, number]`

返回当前中心 `[经度, 纬度]`。`cartesian` 视图返回 `[x, y]`。

```typescript
const [longitude, latitude] = map.getCenter();
```

### `setCenter`

`map.setCenter(center: [number, number]): void`

移动视图中心，坐标顺序与 `getCenter` 相同。

```typescript
map.setCenter([120.148, 30.249]);
```

### `getZoom`

`map.getZoom(): number`

读取 L7 的缩放级别。各服务的级别换算参见[底图接入](https://l7.antv.vision/zh/documentation/basemaps/configuration/index.md)。

```typescript
const zoom = map.getZoom();
```

### `setZoom`

`map.setZoom(zoom: number): void`

设置 L7 的缩放级别。

```typescript
map.setZoom(12);
```

### `getBearing`

`map.getBearing(): number`

读取以度为单位的旋转角度。

```typescript
const bearing = map.getBearing();
```

### `setBearing`

`map.setBearing(bearing: number): void`

以度为单位旋转视图，设为 0 可恢复朝向。

```typescript
map.setBearing(30);
```

### `getPitch`

`map.getPitch(): number`

读取以度为单位的俯仰角。

```typescript
const pitch = map.getPitch();
```

### `setPitch`

`map.setPitch(pitch: number): void`

以度为单位设置俯仰角，0 为俯视。

```typescript
map.setPitch(45);
```

### `fitBounds`

`map.fitBounds(bounds: [[number, number], [number, number]], options?: { padding?: number | number[], duration?: number }): Promise<boolean> | undefined`

`bounds` 为 `[[西, 南], [东, 北]]`，`cartesian` 视图使用 `[x, y]`。`padding` 遵循 CSS 简写规则，单位为 CSS 像素，默认 `0`。重新计算中心和缩放，并将旋转、俯仰设为 0。传入 `duration`（毫秒）时平滑飞行到目标视野而非瞬移；动画适配返回与 `flyTo` 一致的 Promise（被打断时 resolve `false`），瞬时适配返回 `undefined`。

```typescript
map.fitBounds([[120.10, 30.20], [120.22, 30.30]], { padding: 24 });
await map.fitBounds([[120.10, 30.20], [120.22, 30.30]], { padding: [24, 48], duration: 700 });
```

### `resetCameraClippingRange`

`map.resetCameraClippingRange(bounds: [[minX, minY, minZ], [maxX, maxY, maxZ]]): void`

根据场景包围盒调整内置平面视图的近、远裁剪面。X、Y 使用局部坐标单位，Z 使用米。请在 `map.ready` 后调用，并让包围盒覆盖需要显示的全部几何。相机旋转或俯仰时，视图会重新计算裁剪面。取景请使用 `fitBounds`。

```javascript
map.resetCameraClippingRange([[0, 0, 0], [60, 40, 3]]);
```

### `project`

`map.project(coordinates: [number, number]): [number, number] | null`

将地图坐标转换为相对于容器左上角的 CSS 像素。视口未就绪或坐标位于球面背面时返回 `null`。

```typescript
const pixel = map.project([120.148, 30.249]);
```

### `unproject`

`map.unproject(pixel: [number, number]): [number, number] | null`

将容器相对 CSS 像素转换为地图坐标。视口未就绪或像素在球面外时返回 `null`。

```typescript
const coordinates = map.unproject([100, 100]);
```
