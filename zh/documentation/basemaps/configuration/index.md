# 底图配置

配置 L7 的墨卡托、平面和球面视图，或接入 MapLibre、Mapbox、天地图、高德地图、百度地图、腾讯地图和 Google 地图。

运行案例前先设置 `#map` 容器的高度。SDK 表格只列出与 L7 接入相关的配置。实例复用和销毁顺序见[底图总览](https://l7.antv.vision/zh/documentation/basemaps/index.md)。

## 无底图（墨卡托）

使用没有底图的 Web 墨卡托视图。适合只展示业务图层的专题图，也适合不想依赖底图 SDK 的原型。省略 `map` 时默认进入此视图。

**最简案例**

```typescript
import { Map } from '@antv/l7';

const map = new Map({ container: 'map', map: { type: 'none', backgroundColor: '#20242b' } });
await map.ready;
```

**配置**

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `type` | `'none'` | - | 传入 `map` 配置对象时必填。省略 `map` 时也使用此视图。 |
| `center` | `[number, number]` | `[0, 0]` | 初始 `[经度, 纬度]`，单位为度。 |
| `zoom` | `number` | `3` | 初始墨卡托缩放级别。 |
| `bearing`、`pitch` | `number` | `0` | 初始方位角和倾角，单位为度。 |
| `backgroundColor` | `ColorValue` | 透明 | 画布填色。支持十六进制颜色或通道值为 0–1 的 RGBA 元组，PNG 导出会保留该背景。 |
| `wrapLongitude` | `boolean` | `true` | 投影到最近的世界副本。需要固定世界范围时设为 `false`，同时在 ±180° 处分割跨线几何。 |
| `interactive` | `boolean` | `true` | 设为 `false` 禁用全部内置手势，不影响相机方法。 |
| `dragPan` | `boolean` | `true` | 鼠标左键或单指拖动平移。 |
| `dragRotate` | `boolean` | `true` | 右键拖动或按住 Ctrl 拖动旋转和倾斜。 |
| `scrollZoom` | `boolean` | `true` | 滚轮缩放。 |
| `doubleClickZoom` | `boolean` | `true` | 鼠标双击或触屏双击缩放。 |
| `touchZoomRotate` | `boolean` | `true` | 双指捏合缩放、双指旋转。 |
| `touchPitch` | `boolean` | `true` | 双指同时上下滑动以倾斜。 |
| `cooperativeGestures` | `boolean` | `false` | 设为 `true` 后，普通滚轮和单指手势用于滚动页面；Ctrl/Cmd 加滚轮缩放地图，双指拖动平移地图。 |

[无底图示例](https://l7.antv.vision/zh/examples/basemap-none/index.md)。

## 平面视图

在正交 XY 平面上绘制室内图或其他局部数据。楼层平面图、展馆导览等数据使用局部坐标而不是经纬度时，选这个视图。

**最简案例**

```javascript
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'cartesian', metersPerUnit: 0.02 },
});

await map.ready;
map.fitBounds([[0, 0], [600, 400]], { padding: 24 });
```

**配置**

把下列选项传给 `new Map({ container, map: { ... } })` 的 `map` 字段。

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `type` | `'cartesian'` | - | 必填。选择平面视图。 |
| `center` | `[number, number]` | `[0, 0]` | 初始中心，使用局部 `[x, y]` 坐标。X 向右，Y 向上。 |
| `zoom` | `number` | `0` | 在 `zoom: 0` 时，一个坐标单位对应一个 CSS 像素。每增加一级，比例翻倍；负值适合查看更大范围。 |
| `bearing`、`pitch` | `number` | `0` | 相机的方位角和倾角，单位为度。 |
| `metersPerUnit` | `number` | - | 一个局部坐标单位代表的米数，必须是正有限数。例如 `0.02` 表示每单位 2 厘米。设置后可显示物理[比例尺](https://l7.antv.vision/zh/documentation/components/configuration/index.md#scale)，并将以米为单位的高度换算成局部单位。 |
| `maxBounds` | `[[number, number], [number, number]]` | 不限制 | 用 `[[minX, minY], [maxX, maxY]]` 限制相机中心移动范围，不裁剪图层，也不会自动调整取景。 |
| `interactive` | `boolean` | `true` | 设为 `false` 禁用全部内置手势，不影响相机方法。 |
| `dragPan` | `boolean` | `true` | 鼠标左键或单指拖动平移。 |
| `dragRotate` | `boolean` | `true` | 右键拖动或按住 Ctrl 拖动旋转和倾斜。 |
| `scrollZoom` | `boolean` | `true` | 滚轮缩放。 |
| `doubleClickZoom` | `boolean` | `true` | 鼠标双击或触屏双击缩放。 |
| `touchZoomRotate` | `boolean` | `true` | 双指捏合缩放、双指旋转。 |
| `touchPitch` | `boolean` | `true` | 双指同时上下滑动以倾斜。 |
| `cooperativeGestures` | `boolean` | `false` | 设为 `true` 后，普通滚轮和单指手势用于滚动页面；Ctrl/Cmd 加滚轮缩放地图，双指拖动平移地图。 |

地图就绪后，可以调用 [`map.resetCameraClippingRange(bounds)`](https://l7.antv.vision/zh/documentation/map/index.md#resetcameraclippingrange)，让深度裁剪范围贴合小型三维场景。

### 放置与取景

[GeoJSON](https://l7.antv.vision/zh/documentation/data/geojson/index.md) 使用局部 `[x, y]`。放置室内图图片时，把世界范围 `bounds: [minX, minY, maxX, maxY]` 传给 [位图图层](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#bitmap)，再用 [`map.fitBounds`](https://l7.antv.vision/zh/documentation/map/index.md#fitbounds) 将视角对准同一范围。图片像素尺寸不必等于世界范围；左上原点的图片标注 `[u, v]` 可按 `[minX + u / width * (maxX - minX), maxY - v / height * (maxY - minY)]` 转成局部坐标。

迁移 L7 2.x 的 SIMPLE 数据时可直接沿用原始 XY 坐标。常规地理 XYZ、MVT、DEM 瓦片需要地理视图。参见[室内图示例](https://l7.antv.vision/zh/examples/floor-plan/index.md)。

## 地球视图

将经纬度投影到球面。适合展示跨洲航线、全球点位分布，或从地球尺度观察地形，尤其是数据横跨日期变更线时。

**最简案例**

```typescript
import { Map } from '@antv/l7';

const map = new Map({ container: 'map', map: { type: 'globe', center: [120.15, 30.25] } });
await map.ready;
```

初始视图没有影像，可添加[栅格瓦片图层](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#raster-tile)来显示地表。球面不限于地球：用[位图图层](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#bitmap)铺一张全月球影像即可渲染月球，参见[月球示例](https://l7.antv.vision/zh/examples/scene-moon/index.md)。globe 视图支持 `lighting` 配置：传入太阳直射点经纬度即可渲染昼夜明暗与晨昏线，运行时可用 `map.setLighting()` 更新。

**配置**

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `type` | `'globe'` | - | 必填，选择球面视图。 |
| `lighting` | `GlobeLightingOptions` | - | 球面光照，见[地球光照](#地球光照)。 |
| `center` | `[number, number]` | `[0, 0]` | 初始 `[经度, 纬度]`，单位为度。 |
| `zoom` | `number` | `0` | 初始球面缩放级别。 |
| `bearing`、`pitch` | `number` | `0` | 初始方位角和倾角，单位为度。 |
| `interactive` | `boolean` | `true` | 设为 `false` 禁用全部内置手势，不影响相机方法。 |
| `dragPan` | `boolean` | `true` | 鼠标左键或单指拖动平移。 |
| `dragRotate` | `boolean` | `true` | 右键拖动或按住 Ctrl 拖动旋转和倾斜。 |
| `scrollZoom` | `boolean` | `true` | 滚轮缩放。 |
| `doubleClickZoom` | `boolean` | `true` | 鼠标双击或触屏双击缩放。 |
| `touchZoomRotate` | `boolean` | `true` | 双指捏合缩放、双指旋转。 |
| `touchPitch` | `boolean` | `true` | 双指同时上下滑动以倾斜。 |
| `cooperativeGestures` | `boolean` | `false` | 设为 `true` 后，普通滚轮和单指手势用于滚动页面；Ctrl/Cmd 加滚轮缩放地图，双指拖动平移地图。 |

用 [`map.setProjection`](https://l7.antv.vision/zh/documentation/map/index.md#setprojection) 切换到墨卡托投影，已有图层会保留。需要动画时用 [`map.flyTo`](https://l7.antv.vision/zh/documentation/map/index.md#flyto)。对球体背面的点调用 [`map.project`](https://l7.antv.vision/zh/documentation/map/index.md#project) 会返回 `null`。参见[交互地球示例](https://l7.antv.vision/zh/examples/globe-to-city/index.md)。

### 地球大气光环

内置 `globe` 支持从球缘平滑向外衰减的大气光环。设为 `atmosphere: true` 使用默认效果，也可以传入样式对象。省略或设为 `false` 时关闭。

```javascript
const map = new Map({
  container: 'map',
  map: { type: 'globe', atmosphere: { color: '#76b8ff', thickness: 0.04, opacity: 0.65 } },
});
```

`thickness` 是光环宽度占屏幕上地球半径的比例，默认 0.04。`opacity` 是边缘透明度，默认 0.65。颜色默认 `#76b8ff`。光环随 Globe 向墨卡托投影过渡淡出。

如需在布局中调整内置 `globe` 的屏幕位置，用 `map: { type: 'globe', globeOffset: [120, 0] }` 设置初始偏移，或用 `map.setCamera({ globeOffset: [0, 0] })` 回到画布中心。偏移以 CSS 像素计，向右、向下为正。

### 地球光照

内置 `globe` 支持按太阳直射点渲染昼夜明暗与晨昏线。在 `map` 配置中传入 `lighting`，或运行时用 [`map.setLighting`](https://l7.antv.vision/zh/documentation/map/index.md#setlighting) 更新：

```javascript
const map = new Map({
  container: 'map',
  map: { type: 'globe', lighting: { sun: [90, 0] } },
});
```

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `sun` | `[number, number]` | - | 必填，太阳直射点 `[经度, 纬度]`，单位为度。 |
| `ambient` | `number` | `0.06` | 夜半球最低亮度，范围 0 到 1。 |
| `softness` | `number` | `0.12` | 晨昏线过渡宽度，最小 0.01，越大晨昏线越柔和。 |

用 `map.setLighting(null)` 关闭光照。光照只在内置 `globe` 视图渲染，其他视图忽略该配置。参见[月球示例](https://l7.antv.vision/zh/examples/scene-moon/index.md)。

## 桌面和移动端手势

`none`（无底图 Mercator）、`cartesian`（平面坐标）和 `globe`（独立地球）使用同一套手势。默认启用下表各项，可在 `map` 配置中分别设为 `false`，或用 `interactive: false` 关闭全部手势。

| 配置 | 桌面端 | 移动端触屏 |
| --- | --- | --- |
| `dragPan` | 左键拖动平移 | 单指拖动平移，也可双指拖动 |
| `dragRotate` | 右键拖动或 Ctrl＋左键拖动旋转、倾斜 | — |
| `scrollZoom` | 鼠标滚轮或触控板滚动缩放 | — |
| `doubleClickZoom` | 双击放大，Shift＋双击缩小 | 双击放大 |
| `boxZoom` | Shift＋左键拖动框选缩放，Esc 取消 | — |
| `keyboard` | 聚焦后，方向键平移，Shift＋方向键旋转或倾斜，`+`、`=`、`-` 缩放，按住 Shift 时缩放两级 | — |
| `touchZoomRotate` | — | 双指捏合缩放、扭转旋转 |
| `touchPitch` | — | 双指平行上下滑动倾斜 |

在可滚动页面中设置 `cooperativeGestures: true`。普通滚动和单指滑动交给页面，Ctrl 或 ⌘＋滚动缩放地图，双指拖动平移，三指上下滑动倾斜。双指捏合和扭转仍可用。

自定义播放面板等覆盖在地图上的界面可添加 `data-l7-no-gesture`，使面板上的输入不触发地图手势。外置底图实例的手势通过对应 SDK 配置。

## MapLibre GL

使用 MapLibre GL 作为底图，在其地图样式上方绘制 L7 图层。适合自带样式和瓦片服务，或项目希望使用开源底图 SDK 的场景。

**最简案例**

安装 `maplibre-gl`。下面的公开示例样式不需要 Key。

```javascript
import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

const map = new Map({
  container: 'map',
  map: (container) => new MapLibreMap({
    container,
    style: 'https://demotiles.maplibre.org/style.json',
    center: [120.148, 30.249],
    zoom: 5,
  }),
});
await map.ready;
```

**配置**

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `container` | `HTMLElement` | - | 传入 L7 工厂收到的容器。 |
| `style` | `string \| StyleSpecification` | - | SDK 的样式 URL 或样式对象，包含数据源、图层和注记。是否需要 Key 取决于样式和瓦片源。 |
| `center` | `[number, number]` | SDK 默认 | 可选，初始 `[经度, 纬度]`，单位为度。 |
| `zoom` | `number` | SDK 默认 | 可选，SDK 的初始缩放级别；L7 使用相同的缩放级别。 |

XYZ 瓦片作为背景时使用 SDK 的栅格数据源；作为业务数据管理时使用 L7 的[栅格瓦片图层](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#raster-tile)。参见 [MapLibre 示例](https://l7.antv.vision/zh/examples/maplibre-basic/index.md)。

## Mapbox GL JS

在 Mapbox GL JS 底图上叠加 L7 图层。项目已经使用 Mapbox 样式、影像或已有地图实例时，可以接着用原来那张底图，不必换 SDK。

**最简案例**

安装 `mapbox-gl`，准备 Mapbox Access Token。

```javascript
import { Map } from '@antv/l7';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

const map = new Map({
  container: 'map',
  map: (container) => new mapboxgl.Map({
    container,
    accessToken: 'YOUR_MAPBOX_TOKEN',
    style: 'mapbox://styles/mapbox/streets-v12',
  }),
});
await map.ready;
```

**配置**

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `container` | `HTMLElement` | - | 传入 L7 工厂收到的容器。 |
| `accessToken` | `string` | - | 使用上例的 Mapbox 托管样式时必填。 |
| `style` | `string \| StyleSpecification` | - | Mapbox GL 样式 URL 或对象。 |
| `center` | `[number, number]` | SDK 默认 | 可选，初始 `[经度, 纬度]`，单位为度。 |
| `zoom` | `number` | SDK 默认 | 可选，SDK 的初始缩放级别；L7 使用相同的缩放级别。 |
| `preserveDrawingBuffer` | `boolean` | SDK 默认 | 如需 [`map.exportImage()`](https://l7.antv.vision/zh/documentation/map/index.md#exportimage)，在 SDK 选项中设为 `true`。 |

[Mapbox 街道底图示例](https://l7.antv.vision/zh/examples/mapbox-streets/index.md)。

## 天地图

### 接入天地图 JavaScript API

已有天地图应用可以直接把初始化完成的 `T.Map` 实例交给 L7，也可以通过工厂函数在 L7 提供的容器内创建实例。先按[官方指南](https://lbs.tianditu.gov.cn/api/js4.0/guide.html)加载带开发者密钥的 JavaScript API 4.0。

```javascript
import { Map } from '@antv/l7';

const basemap = new T.Map(document.getElementById('map'));
basemap.centerAndZoom(new T.LngLat(116.391, 39.916), 14);

const map = new Map({ map: basemap });
await map.ready;
```

使用 SDK 默认的墨卡托投影（`EPSG:900913`），图层坐标为 `[经度, 纬度]`。L7 的缩放级别比 SDK 小 1。L7 销毁时会移除自己的监听，底图实例仍由应用管理。

L7 用 CSS 变换跟随 SDK 的缩放动画，让底图与图层一起移动。

[天地图 SDK 示例](https://l7.antv.vision/zh/examples/tianditu-sdk/index.md)用 L7 点图层展示震级和震源深度，用原生 `T.Marker` 标出 M7+ 地震。圆点和图钉均可点击查看地震详情。

### 通过 MapLibre GL 加载天地图瓦片

安装 `maplibre-gl`，准备天地图开发者密钥。

```typescript
import { Map, tdtStyle } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

const map = new Map({
  container: 'map',
  map: (container) => new MapLibreMap({ container, style: tdtStyle('YOUR_TOKEN') }),
});
await map.ready;
```

### `tdtStyle`

`tdtStyle(tk: string, type?: 'vector' | 'image' | 'terrain')`

表中的 `tk` 和 `type` 传给 `tdtStyle()`，其余选项传给 MapLibre GL。

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `tk` | `string` | - | 必填，天地图开发者密钥。 |
| `type` | `'vector' \| 'image' \| 'terrain'` | `vector` | `vector` 为街道底图，`image` 为影像，`terrain` 为栅格地貌，不生成三维网格。三种预设都包含注记。 |
| `container` | `HTMLElement` | - | `MapLibreMap` 使用 L7 工厂提供的容器。 |
| `style` | `StyleSpecification` | - | 将 `tdtStyle()` 返回的 MapLibre v8 样式传给 SDK。 |
| `center` | `[number, number]` | SDK 默认 | 可选，初始 `[经度, 纬度]`，单位为度。 |
| `zoom` | `number` | SDK 默认 | 可选，MapLibre 的初始缩放级别；L7 使用同一级别。 |

## 高德地图

**国内合规**。适合用国内城市的街道和地名为门店、交通或城市运营数据提供参照，也可直接在已有高德地图的应用上叠加 L7 图层。

**最简案例**

使用官方的 [`@amap/amap-jsapi-loader`](https://www.npmjs.com/package/@amap/amap-jsapi-loader) 包加载高德地图 JS API。

```javascript
import { Map } from '@antv/l7';
import AMapLoader from '@amap/amap-jsapi-loader';

// 2021-12-02 之后申请的 Key 还需配置安全密钥，见高德官方文档。
window._AMapSecurityConfig = { securityJsCode: '你的安全密钥' };

const AMap = await AMapLoader.load({ key: '你的Key', version: '2.0' });

const map = new Map({
  container: 'map',
  map: (container) => new AMap.Map(container, {
    center: [120.148, 30.249], zoom: 12, viewMode: '3D',
  }),
});
await map.ready;
```

**配置**

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `key` | `string` | - | 加载高德 SDK 时使用应用的浏览器 Key。 |
| `container` | `HTMLElement` | - | `AMap.Map` 的第一个参数，使用 L7 工厂提供的容器。 |
| `center` | `[number, number]` | - | 初始 `[经度, 纬度]`。国内数据使用与底图一致的 GCJ-02 坐标。 |
| `zoom` | `number` | - | SDK 的初始缩放级别。L7 缩放级别比 SDK 小 `1`。 |
| `viewMode` | `'2D' \| '3D'` | - | 需要倾斜视角时使用 `3D`。 |

SDK 已通过其他方式加载时，直接使用 `window.AMap` 也可以。参见[高德地图示例](https://l7.antv.vision/zh/examples/amap-basic/index.md)。

## 百度地图

**国内合规**。项目已有百度地图 WebGL 底图（`BMapGL`），或业务数据已使用 BD-09 坐标时，可用这套接入方式绘制 L7 图层。

**最简案例**

使用官方的 [`@baidumap/jsapi-loader`](https://www.npmjs.com/package/@baidumap/jsapi-loader) 包加载百度地图 WebGL SDK。

```javascript
import { Map } from '@antv/l7';
import BMapLoader from '@baidumap/jsapi-loader';

const BMapGL = await BMapLoader.load({ ak: '你的AK', version: 'gl' });

const map = new Map({ container: 'map', map: (container) => {
  const { Map: BaiduMap, Point } = BMapGL;
  const basemap = new BaiduMap(container);
  basemap.centerAndZoom(new Point(116.397, 39.918), 12);
  return basemap;
} });
await map.ready;
```

**配置**

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `ak` | `string` | - | 加载 WebGL SDK 时使用的百度浏览器 Key。 |
| `container` | `HTMLElement` | - | `BMapGL.Map` 的容器来自 L7 工厂。 |
| `center` | `BMapGL.Point` | - | 使用 `new BMapGL.Point(lng, lat)` 作为 `centerAndZoom` 的第一个参数。叠加数据使用 BD-09。 |
| `zoom` | `number` | - | `centerAndZoom` 的第二个参数。L7 缩放级别比 SDK 小 `1.75`。 |

[百度地图示例](https://l7.antv.vision/zh/examples/baidu-basic/index.md)。SDK 已通过其他方式加载时，直接使用 `window.BMapGL` 也可以。

## 腾讯地图

**国内合规**。适合已接入腾讯地图 JavaScript API GL（`TMap`）的国内应用，在保留现有底图的同时，用 L7 叠加路线、兴趣点等业务数据。

**最简案例**

先用自己的浏览器 Key 加载腾讯 GL SDK。

```javascript
import { Map } from '@antv/l7';

const map = new Map({ container: 'map', map: (container) => new window.TMap.Map(container, {
  center: new window.TMap.LatLng(30.249, 120.148),
  zoom: 12,
}) });
await map.ready;
```

**配置**

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `key` | `string` | - | 加载 GL SDK 时使用的腾讯浏览器 Key。 |
| `container` | `HTMLElement` | - | `TMap.Map` 的第一个参数，使用 L7 工厂提供的容器。 |
| `center` | `TMap.LatLng` | - | 初始 `LatLng(lat, lng)`。L7 叠加数据始终按 `[经度, 纬度]` 传入 GCJ-02 坐标。 |
| `zoom` | `number` | - | SDK 的初始缩放级别。L7 缩放级别比 SDK 小 `1`。 |

[腾讯地图示例](https://l7.antv.vision/zh/examples/tencent-basic/index.md)。

## Google 地图

在 Google Maps JavaScript API 地图上叠加 L7 图层，并跟随底图相机。适合已有 Google 地图集成，或希望在其街道和卫星影像上展示业务数据的场景。

**最简案例**

使用官方的 [`@googlemaps/js-api-loader`](https://www.npmjs.com/package/@googlemaps/js-api-loader) 包加载 Maps JavaScript API。

```javascript
import { Map } from '@antv/l7';
import { setOptions, importLibrary } from '@googlemaps/js-api-loader';

setOptions({ key: '你的Google Maps Key' });
const { Map: GoogleMap } = await importLibrary('maps');

const map = new Map({ container: 'map', map: (container) => new GoogleMap(container, {
  center: { lat: 37.8199, lng: -122.4783 },
  zoom: 14,
  mapTypeId: 'satellite',
}) });
await map.ready;
```

**配置**

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `key` | `string` | - | 加载 Maps JavaScript API 时使用的浏览器 Key。 |
| `container` | `HTMLElement` | - | `google.maps.Map` 的第一个参数，使用 L7 工厂提供的容器。 |
| `center` | `{ lat: number; lng: number }` | - | 初始中心。L7 叠加数据使用 `[经度, 纬度]` 顺序，坐标基准应与底图一致。 |
| `zoom` | `number` | - | SDK 的初始缩放级别。L7 缩放级别比 SDK 小 `1`。 |
| `mapTypeId` | `string` | SDK 默认 | 可选的 SDK 底图类型，示例使用 `satellite`。 |

方位角和倾角支持取决于 SDK 渲染模式。参见 [Google 地图示例](https://l7.antv.vision/zh/examples/google-maps-basic/index.md)。API 已通过其他方式加载时，直接使用 `window.google.maps` 也可以。
