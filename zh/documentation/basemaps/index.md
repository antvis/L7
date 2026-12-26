# 底图总览

底图为数据提供地理参照，L7 图层叠加在它上方。只需要展示业务数据时，也可以直接用 L7 内置视图。

## 最简案例

准备一个设置了高度的 `#map` 容器。在创建 [`Map`](https://l7.antv.vision/zh/documentation/map/index.md) 时，用 `map` 字段选择视图。下面使用不加载底图的内置视图：

```typescript
import { Map } from '@antv/l7';

const map = new Map({ container: 'map', map: { type: 'none' } });
await map.ready;
```

## 选择视图或底图

| `map` 入参 | 适用场景 | 案例和配置 |
| --- | --- | --- |
| `{ type: 'none' }` 或省略 `map` | 在 Web 墨卡托视图中只显示 L7 图层 | [无底图](https://l7.antv.vision/zh/documentation/basemaps/configuration/index.md#%E6%97%A0%E5%BA%95%E5%9B%BE-%E5%A2%A8%E5%8D%A1%E6%89%98) |
| `{ type: 'cartesian' }` | 绘制室内图或其他局部 XY 数据 | [平面视图](https://l7.antv.vision/zh/documentation/basemaps/configuration/index.md#%E5%B9%B3%E9%9D%A2%E8%A7%86%E5%9B%BE) |
| `{ type: 'globe' }` | 在球面展示地理数据 | [地球视图](https://l7.antv.vision/zh/documentation/basemaps/configuration/index.md#%E5%9C%B0%E7%90%83%E8%A7%86%E5%9B%BE) |
| SDK 实例或工厂 | 使用街道、影像或地形底图 | [接入或复用 SDK 底图](#接入或复用-sdk-底图) |
| `CameraProvider` | 跟随应用自行管理的相机 | [自定义 CameraProvider](#自定义-cameraprovider) |

如果影像或瓦片是业务数据，需要单独设置样式、顺序或显隐，应该添加为 L7 [图层](https://l7.antv.vision/zh/documentation/layers/index.md)，而不是写入底图 SDK 的样式。

## 接入或复用 SDK 底图

- **国内合规**：[天地图](https://l7.antv.vision/zh/documentation/basemaps/configuration/index.md#%E5%A4%A9%E5%9C%B0%E5%9B%BE)（JavaScript API 或 MapLibre）、[高德地图](https://l7.antv.vision/zh/documentation/basemaps/configuration/index.md#%E9%AB%98%E5%BE%B7%E5%9C%B0%E5%9B%BE)、[百度地图](https://l7.antv.vision/zh/documentation/basemaps/configuration/index.md#%E7%99%BE%E5%BA%A6%E5%9C%B0%E5%9B%BE)、[腾讯地图](https://l7.antv.vision/zh/documentation/basemaps/configuration/index.md#%E8%85%BE%E8%AE%AF%E5%9C%B0%E5%9B%BE)。
- **其他 SDK**：[MapLibre](https://l7.antv.vision/zh/documentation/basemaps/configuration/index.md#maplibre-gl)、[Mapbox](https://l7.antv.vision/zh/documentation/basemaps/configuration/index.md#mapbox-gl-js)、[Google 地图](https://l7.antv.vision/zh/documentation/basemaps/configuration/index.md#google-%E5%9C%B0%E5%9B%BE)。

「国内合规」标记提示可选的国内底图服务，不等于对应用合规性的认定。公开展示前，请核对服务授权和[署名要求](https://l7.antv.vision/zh/documentation/map/index.md#%E7%89%88%E6%9D%83%E4%BF%A1%E6%81%AF)，并按[《地图管理条例》](https://www.moj.gov.cn/pub/sfbgw/zcjd/201512/t20151214_390098.html)确认适用的地图审核和审图号要求。

先安装 `maplibre-gl`，用公开的演示样式即可接入，无需 Key：

```typescript
import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

const map = new Map({
  container: 'map',
  map: (container) => new MapLibreMap({ container, style: 'https://demotiles.maplibre.org/style.json' }),
});
await map.ready;
```

工厂从 L7 取得容器，也可以异步返回实例。如果 SDK 地图已经挂载，直接用 `new Map({ map: existingMap })`；L7 会从实例取得容器，无需再传 `container`。

`await map.ready` 后可通过 `map.instance` 取得 SDK 实例。凭证、署名、底图样式、手势和实例生命周期由应用管理。需要同时卸载两者时，先调用 `map.destroy()`，再按 SDK 的方式销毁底图。叠加前核对业务数据与底图的坐标系是否一致。

## 自定义 CameraProvider

让 L7 跟随应用管理的相机。已有自定义渲染器或视角控制器、不需要底图 SDK 适配时，可用这个接口同步相机。

**最简案例**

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
await customMap.ready;
```

**配置**

将 provider 对象传给 `map`，并为 L7 单独指定 `container`。

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `getCameraState` | `() => CameraState` | - | 必填，返回当前相机状态。 |
| `onCameraChange` | `(callback: (state: CameraState) => void) => void` | - | 必填，登记相机变化回调。 |
| `offCameraChange` | `(callback: (state: CameraState) => void) => void` | - | 必填，移除已登记的回调。 |
| `setCameraState` | `(patch: Partial<CameraState>) => void` | - | 可选。L7 相机设置方法和内置相机按钮需要它；更新后应通知监听器。 |
| `createViewport` | `NonNullable<CameraProvider['createViewport']>` | - | 可选。接收 `(width, height, dpr)`，宽高使用物理像素。返回的视口提供投影方法、`zoom`、`viewProjectionMatrix`、`centerWorld` 和 `unitsPerMeter`。省略时使用 L7 的 Web 墨卡托视口。 |
| `getCanvas` | `() => HTMLCanvasElement \| undefined` | - | 可选，提供可读底图画布用于导出 PNG。 |
| `destroy` | `() => void` | - | 可选。应用负责销毁自己传入的 provider，L7 不会代为调用。 |

相机由应用管理。相机变化时需要通知已订阅的监听器。相机字段见[地图 Map](https://l7.antv.vision/zh/documentation/map/index.md#getcamera)。
