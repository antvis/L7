# 快速开始

用 L7 在地图上标出西湖的位置。

## 准备容器

在页面上放一个 HTML 元素作为地图容器，并设置高度。

```html
<div id="map" style="height: 400px; background: #edf4f7"></div>
```

## 准备数据

用 GeoJSON 的 `Point` 表示西湖，坐标顺序为 `[经度, 纬度]`。将点放进 `FeatureCollection` 后，就可以交给点图层。更多几何类型见 [GeoJSON 与表格数据](/documentation/data/)。

```javascript
const coordinates = [120.148, 30.249];
const places = {
  type: 'FeatureCollection',
  features: [{
    type: 'Feature',
    geometry: { type: 'Point', coordinates },
    properties: { name: '西湖' },
  }],
};
```

## 实例化底图

容器挂载后，在 JavaScript 模块中创建 `Map`。这里使用 L7 自带的 `none` 视图，以西湖为中心。需要街道和地名时，参见[接入底图服务](/documentation/basemaps/providers/)。

```javascript
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: coordinates, zoom: 12 },
});
```

## 增加图层

将 `places` 传给 `point` 图层。每个图层需要一个唯一的 `id`。添加成功后，地图中央会出现一个蓝点。

```javascript
await map.addLayer({
  id: 'places',
  type: 'point',
  data: places,
  radius: 10,
  fill: '#1677ff',
});
```

用文件 URL 添加 `cog`、`terrain`、`model` 或 `point-cloud` 图层时，请[按需启用对应的解析器](/documentation/data/formats/)。独立 UMD（`l7.min.js`）不内置这些解析器；仅通过 `<script>` 加载 UMD 时，可以给这些图层传入已解码的数据。
