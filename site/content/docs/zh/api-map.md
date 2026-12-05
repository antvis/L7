# Map

`Map` 管理一个渲染容器中的视口、图层与组件。从 `@antv/l7` 导入 `Map`，然后调用 `new Map(options)`。

## MapOptions

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `container` | 容器 ID 或 `HTMLElement` | 使用内置视图、工厂或 `CameraProvider` 时提供。直接传入 SDK 实例时，从实例取得容器。 |
| `map` | `MapInput` | 可以是 `StandaloneBasemap`、`BasemapFactory`、SDK 实例或 `CameraProvider`。省略时为 `none` 视图。 |

`StandaloneBasemap` 用 `type` 选择 `none`、`simple` 或 `globe`，可配置 `center`、`zoom`、`bearing`、`pitch`。`NoneBasemap` 还可配置 `wrapLongitude`。工厂 `BasemapFactory` 接收容器 `HTMLElement`，返回 `BasemapInstance` 或其 Promise。实例结构为 `MapLibreInstance` 或 `GaodeInstance`。详见[底图指南](/documentation/basemaps/)。

## 实例生命周期

| 成员 | 返回 | 说明 |
| --- | --- | --- |
| `ready` | `Promise<void>` | 底图适配器、渲染器和视口初始化完成后兑现。 |
| `instance` | `unknown` | 就绪后的外部 SDK 实例。内置视图和自定义 `CameraProvider` 对应 `null`。 |
| `getContainer()` | `HTMLElement` | 返回地图容器。 |
| `destroy()` | `void` | 释放 L7 的画布、图层、组件、监听及渲染资源。SDK 实例由应用销毁。 |

图层与组件方法见[图层 API](/api/layers/)和[组件 API](/api/components/)。

## 相机和坐标

| 成员 | 说明 |
| --- | --- |
| `getCamera(): CameraState` | 读取 `longitude`、`latitude`、`zoom`、`bearing`、`pitch`。 |
| `setCamera(patch: Partial<CameraState>): void` | 更新给定的相机字段。 |
| `getCenter()` / `setCenter(center)` | 读写地理坐标对。平面视图使用 `[x, y]`。 |
| `getZoom()` / `setZoom(zoom)` | 读写缩放级别。 |
| `getBearing()` / `setBearing(bearing)` | 读写旋转角度。 |
| `getPitch()` / `setPitch(pitch)` | 读写俯仰角度。 |
| `fitBounds(bounds, options?)` | 根据西南角和东北角取景。`options.padding` 是每边的 CSS 像素留白，默认 0。 |
| `project(coordinates)` / `unproject(pixel)` | 转换地图坐标与容器相对 CSS 像素。视口未就绪或球面投影无效时返回 `null`。 |

先等 `ready`，再调用上述相机读写方法。示例见[相机与坐标转换](/documentation/basemaps/camera/)。

## CameraProvider 和 tdtStyle

`CameraProvider` 需要实现 `getCameraState()`、`onCameraChange(callback)` 和 `offCameraChange(callback)`。可选的 `setCameraState(patch)` 接受相机更新；`createViewport(width, height, dpr)` 提供自定义渲染视口，宽高使用物理像素。`Viewport` 提供 `width`、`height`、`dpr`、投影标记以及 `project`、`unproject`。渲染用的自定义视口还需提供 `viewProjectionMatrix` 和 `centerWorld`。应用传入的提供者由应用管理生命周期。

`tdtStyle(token, type?)` 返回天地图底图及注记的 MapLibre 样式。`type` 为 `vector`（默认）、`image` 或 `terrain`。接入方法见[底图服务](/documentation/basemaps/providers/)。
