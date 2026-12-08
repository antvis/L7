# 接入底图服务

L7 在底图容器上方绘制业务图层，并跟随底图的中心、缩放、旋转和俯仰。底图样式、密钥和 SDK 的生命周期由应用管理。

## MapLibre GL

运行 `npm install maplibre-gl`。在[快速开始](/documentation/quickstart/)的容器里，用下列配置替换 `new Map(…)`。这里的工厂接收 L7 传入的容器并返回 SDK 实例。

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
```

MapLibre 的样式包括瓦片源、样式图层和注记。要做离线或内网底图，可用 SDK 的 `raster` source 配置自己的 XYZ 瓦片地址。要把瓦片作为业务数据叠加，用 L7 的[瓦片图层](/documentation/layers/imagery/)。

## Mapbox GL、天地图与高德

| 服务 | 接入方式 |
| --- | --- |
| Mapbox GL JS | 安装 `mapbox-gl` 并导入其 CSS，将上例的构造器替换为 `mapbox-gl` 的 `Map`，传入自己的 `accessToken` 和 `style`。 |
| 天地图 | 使用上例的 MapLibre 工厂，将 `style` 替换为 `tdtStyle(token, 'vector')`，从 `@antv/l7` 导入 `tdtStyle`。类型可选 `vector`、`image`、`terrain`，每种预设都包含对应注记。 |
| 高德地图 | 按高德的 SDK 加载方式配置应用密钥，使用异步工厂 `async (container) => { const AMap = await loadAMap(); return new AMap.Map(container, options); }`。`loadAMap` 由你的应用提供。需要倾斜视图时，按 SDK 要求使用 3D 模式。 |

高德地图采用 GCJ-02。叠加国内的经纬度数据前，先核对业务数据和底图的坐标基准，以免点线整体偏移。高德 SDK 的缩放级别比 L7 适配后的级别大 1。同一视角下，SDK 的 `zoom: 12` 对应 L7 的 `map.getZoom() === 11`。

### Mapbox GL JS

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
```

### 天地图

在上面的 MapLibre 工厂中替换 `style`。

```javascript
import { tdtStyle } from '@antv/l7';

const style = tdtStyle('YOUR_TIANDITU_KEY', 'vector');
```

### 高德地图

以下示例假设应用已按高德的要求加载 SDK，此时可从 `window.AMap` 创建实例。

```javascript
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) => new window.AMap.Map(container, {
    center: [120.148, 30.249], zoom: 12, viewMode: '3D',
  }),
});
```

## 百度、腾讯与 Google 地图

应用使用自己的浏览器 Key 加载 SDK，再从底图工厂返回已初始化的地图实例。叠加数据沿用底图的坐标基准。

| 服务 | 初始化 | 图层坐标 | L7 缩放 |
| --- | --- | --- | --- |
| 百度地图 WebGL | `new BMapGL.Map(container)` 后调用 `centerAndZoom(new BMapGL.Point(lng, lat), zoom)`。见[北京中轴线](/examples/baidu-basic/)。 | BD-09 | SDK 缩放减 1.75 |
| 腾讯地图 JavaScript API GL | `new TMap.Map(container, { center: new TMap.LatLng(lat, lng), zoom })`。见[西湖双堤](/examples/tencent-basic/)。 | GCJ-02 | SDK 缩放减 1 |
| Google Maps JavaScript API | `new google.maps.Map(container, { center: { lat, lng }, zoom })`。见[金门海峡](/examples/google-maps-basic/)。 | 使用底图经纬度，示例使用 WGS84 | SDK 缩放减 1 |

旋转和俯仰取决于 SDK 的渲染模式。Google 示例使用俯视卫星影像，L7 图层跟随底图的缩放动画。

## 复用现有底图

已有挂载好的 SDK 地图时，直接写 `new Map({ map: existingMap })`，L7 会从实例获取容器。使用工厂时，等 `map.ready` 完成后可通过 `map.instance` 访问返回的底图实例。卸载整个地图时，先调用 `map.destroy()`，再按 SDK 的方法销毁底图。如果底图还需在页面上继续使用，只销毁 L7 即可。

```javascript
const map = new Map({ map: existingMap });
await map.ready;
```

相机接口参见 [Map API](/api/map/)和[相机与坐标转换](/documentation/basemaps/camera/)。

可运行的瓦片样式见 [XYZ 栅格底图](/examples/xyz/)。
