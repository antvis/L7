# 快速开始

用 L7 在地图上标出西湖的位置。

## 安装 L7

在使用 Vite 等 npm 构建工具的浏览器项目中，安装 L7 3.0：

```sh
npm install @antv/l7@^3
```

把下面的 JavaScript 片段放在同一个入口模块里。这个例子使用 L7 内置视图，不需要底图 SDK 或 Key。

## 准备容器

在页面上放一个 HTML 元素作为地图容器，并设置高度。

```html
<div id="map" style="height: 400px; background: #edf4f7"></div>
```

## 准备数据

用 GeoJSON 的 `Point` 表示西湖，坐标顺序为 `[经度, 纬度]`。将点放进 `FeatureCollection` 后，就可以交给点图层。更多几何类型见 [GeoJSON 与表格数据](https://l7.antv.vision/zh/documentation/data/geojson/index.md)。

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

容器挂载后，在 JavaScript 模块中创建 `Map`。这里使用 L7 自带的 `none` 视图，以西湖为中心。需要街道和地名时，参见[接入底图 SDK](https://l7.antv.vision/zh/documentation/basemaps/index.md#%E6%8E%A5%E5%85%A5%E6%88%96%E5%A4%8D%E7%94%A8-sdk-%E5%BA%95%E5%9B%BE)。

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

添加 `model` 图层前请[加载模型扩展](https://l7.antv.vision/zh/documentation/data/index.md#%E6%8C%89%E9%9C%80%E5%90%AF%E7%94%A8%E6%96%87%E4%BB%B6%E8%A7%A3%E6%9E%90%E5%99%A8)，内存网格也一样。`cog`、`terrain` 和 `point-cloud` 只在传入文件 URL 时需要解析器。如果用 `<script>` 加载 `l7.min.js`，请另加载相应的 UMD 文件。

## 不用构建工具

没有 npm 构建环境（如数据演示、教学场景）时，用 `<script>` 直接引入 UMD 产物，再把上文代码里的 `import { Map } from '@antv/l7'` 换成 `const { Map } = L7`：

```html
<script src="https://unpkg.com/@antv/l7@3.0.0-rc.1/dist/l7.min.js"></script>
```

也可以使用 jsdelivr：`https://cdn.jsdelivr.net/npm/@antv/l7@3.0.0-rc.1/dist/l7.min.js`。版本号以 npm 上的最新 3.x 为准。`model` 等文件解析器需另引对应的 `l7-loaders-*.min.js`。
