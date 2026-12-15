# Map

从 `@antv/l7` 导入 `Map`，在已有的 HTML 容器中管理底图、相机、图层和组件。

## MapOptions

| 字段 | 用法 |
| --- | --- |
| `container?: string \| HTMLElement` | 容器 ID 或 DOM 元素。除直接传入底图 SDK 实例外，此字段必填。 |
| `map?: MapInput` | [选择内置视图，或接入外部底图或相机](#map-的传入方式)。 |
| `tooltip?: (info: PickInfo) => string \| null \| undefined` | 为悬停命中的要素返回纯文本提示。返回 `null`、`undefined` 或空字符串时隐藏。不自动启用图层拾取。 |
| `onClick?: (event: MapPointerEvent) => void` | 地图点击，包括空白处。 |
| `onPointerMove?: (event: MapPointerEvent) => void` | 鼠标在地图内连续移动，包括同一要素内。 |

`MapPointerEvent` 包含容器内 CSS 像素 `pixel`、可为空的地图坐标 `coordinate`、命中结果 `pickInfo` 和原始事件 `originalEvent`。无命中时 `pickInfo` 为 `null`。

调用 `new Map(options)` 同步取得实例。下面假设页面有一个带高度的 `#map` 容器。

```typescript
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [120.148, 30.249], zoom: 12 },
});
```

### `map` 的传入方式

三个内置视图都支持 `center`（默认 `[0, 0]`）、`bearing` 和 `pitch`（都默认 `0°`）。`zoom` 默认值因视图而异。

| `map` 传入值 | 适用场景 | 配置与默认值 |
| --- | --- | --- |
| `{ type: 'none' }`，或省略 `map` | 不加载底图，只在 Web 墨卡托视图中绘制图层。`center` 是 `[经度, 纬度]`。 | `zoom` 默认 `3`，`wrapLongitude` 默认 `true`，[画布背景色 `backgroundColor`](/documentation/basemaps/#设置无底图背景色)默认透明。 |
| `{ type: 'cartesian' }` | 楼层图等本地平面图。`center` 是 `[x, y]`。 | `zoom` 默认 `0`。 |
| `{ type: 'globe' }` | 三维地球。`center` 是 `[经度, 纬度]`。 | `zoom` 默认 `0`。 |
| 工厂函数 `(container) => …` | 在 L7 提供的容器中创建外部底图。 | 在 SDK 构造函数中配置底图，同步或异步返回地图实例。 |
| 已挂载的 SDK 地图实例 | 在已有底图上叠加 L7 图层。 | 通过 SDK 配置底图；L7 使用实例的容器。 |
| 自定义 [`CameraProvider`](#cameraprovider) | 使用应用管理的相机。 | 将提供者传给 `map`，并在 `new Map(...)` 中设置 `container`。 |

支持 MapLibre GL、Mapbox GL、高德、百度、腾讯和 Google 地图。参见[底图接入示例](/documentation/basemaps/providers/)。

## API 速查

| API | 参考 |
| --- | --- |
| `ready`、`instance`、`getContainer`、`destroy` | [实例生命周期](#实例生命周期) |
| `exportImage` | [导出地图](#导出地图) |
| `getCamera`、`setCamera`、`getCenter`、`setCenter`、`getZoom`、`setZoom`、`getBearing`、`setBearing`、`getPitch`、`setPitch`、`fitBounds`、`project`、`unproject` | [相机和坐标](#相机和坐标) |
| `flyTo` | [相机飞行](#flyto) |
| `getProjection`、`setProjection` | [投影切换](#setprojection) |
| `subscribeView` | [订阅视口变化](#subscribeview) |
| `suspendGestures` | [暂时暂停手势](#suspendgestures) |
| `addLayer`、`getLayer`、`updateLayer`、`setData`、`removeLayer`、`pick` | [图层 API](/api/layers/) |
| `addComponent`、`getComponent`、`updateComponent`、`removeComponent` | [组件 API](/api/components/) |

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

## 导出地图

### `exportImage`

`map.exportImage(): Promise<Blob>`

以设备像素分辨率导出 PNG，合成当前底图画布和可见图层。支持 L7 内置视图和能提供可读画布的底图，例如 MapLibre GL、Mapbox GL 和高德。导出前等待底图和瓦片加载，Mapbox GL 需启用 `preserveDrawingBuffer`。DOM 控件与弹窗留在页面上。参见 [PNG 导出示例](/examples/map-export-png/)。

```typescript
const png = await map.exportImage();
console.log(png.type); // image/png
```

## 相机和坐标

先执行 `await map.ready`。`project` 和 `unproject` 使用 CSS 像素，[拾取](/api/layers/#pick)使用物理像素。

### `setProjection`

`map.setProjection(projection: 'mercator' | 'globe'): void`

内置 `none` 和 `globe` 视图可在 Web Mercator 平面与球面之间切换。图层实例、瓦片缓存和相机参数继续使用。切到平面时，极区中心纬度会限制到 Web Mercator 的有效范围。`raster-tile` 和 `mvt` 使用同一套 XYZ 地址，球面的极区覆盖范围取决于瓦片数据。外部底图通过各自的 SDK 管理投影。

```typescript
await map.ready;
map.setProjection('globe');
```

### `flyTo`

`map.flyTo(options: CameraFlightOptions): Promise<boolean>`

在 L7 内置经纬度视图中按帧更新相机。指定 `projection` 可在 Globe 与 Mercator 之间平滑过渡，`zoom` 使用目标投影的级别。飞行结束返回 `true`，被新飞行、直接设置相机、手势或销毁打断时返回 `false`。`duration` 默认 1800 毫秒，设为 0 可立即到达。球面到平面的过渡在飞行后半段进行，适合飞入城市。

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

### `getProjection`

`map.getProjection(): 'mercator' | 'globe' | 'cartesian'`

读取 L7 图层当前使用的投影。见[球面和平面切换示例](/examples/camera-globe-cities/)。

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

读取 L7 的缩放级别。各服务的级别换算参见[底图接入](/documentation/basemaps/providers/)。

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

`map.fitBounds(bounds: [[number, number], [number, number]], options?: { padding?: number }): void`

`bounds` 为 `[[西, 南], [东, 北]]`，`cartesian` 视图使用 `[x, y]`。`padding` 为各边 CSS 像素留白，默认 0。重新计算中心和缩放，并将旋转、俯仰设为 0。

```typescript
map.fitBounds([[120.10, 30.20], [120.22, 30.30]], { padding: 24 });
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

## CameraProvider 和 tdtStyle

### `CameraProvider`

将应用已有相机传给 `map`，并提供 `container`。必须实现 `getCameraState`、`onCameraChange`、`offCameraChange`。实现 `setCameraState` 可接收 L7 的相机更新，视角改变时通知监听器。

`createViewport(width, height, dpr)` 可选。宽、高是物理像素。自定义渲染视口还需提供 `zoom`、`viewProjectionMatrix`、`centerWorld`、`unitsPerMeter` 等。可选的 `getCanvas()` 为导出提供底图画布。

```typescript
import { Map, type CameraProvider, type CameraState } from '@antv/l7';

let camera: CameraState = { longitude: 120.148, latitude: 30.249, zoom: 12, bearing: 0, pitch: 0 };
const listeners = new Set<(state: CameraState) => void>();
const provider: CameraProvider = {
  getCameraState: () => camera,
  onCameraChange: (listener) => { listeners.add(listener); },
  offCameraChange: (listener) => { listeners.delete(listener); },
  setCameraState(patch) {
    camera = { ...camera, ...patch };
    for (const listener of listeners) listener(camera);
  },
};
const customMap = new Map({ container: 'map', map: provider });
```

### `tdtStyle`

`tdtStyle(token: string, type?: 'vector' | 'image' | 'terrain')`

`token` 是天地图开发者密钥。返回 MapLibre v8 样式对象，可直接用作 `MapLibreMap` 的 `style`。默认 `vector`，三种类型都包含注记图层。

```typescript
import { tdtStyle } from '@antv/l7';

const style = tdtStyle('YOUR_TOKEN', 'image');
```
