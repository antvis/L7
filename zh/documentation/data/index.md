# 数据格式

按 GeoJSON、栅格或矢量瓦片、GeoTIFF、高程网格、glTF 模型和点云选图层，查必填字段和解析器依赖。

## 按格式选图层

| 格式 | 输入 | 图层配置 |
| --- | --- | --- |
| [GeoJSON](#geojson) | 点、线和面 | [`point`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#point) |
| [Bitmap](#bitmap) | PNG、JPEG 等图片 | [`bitmap`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#bitmap) |
| [XYZ](#xyz) | XYZ 栅格瓦片 | [`raster-tile`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#raster-tile) |
| [MVT](#mvt) | MVT 矢量瓦片 | [`mvt`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#mvt) |
| [COG](#cog) | 与底图坐标系一致的 COG 影像 | [`cog`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#cog) |
| [DEM](#dem) | 高程 COG 或规则高程网格 | [`terrain`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#terrain) |
| [glTF / GLB](#gltf-glb) | 三维模型 | [`model`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#model) |
| [PLY / LAS / LAZ](#ply-las-laz) | 点云 | [`point-cloud`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#point-cloud) |

代码中的 `map` 来自[快速开始](https://l7.antv.vision/zh/documentation/quickstart/index.md)。将 `/tiles/` 模板换成实际服务。加载后可用 [`fitBounds`](https://l7.antv.vision/zh/documentation/map/index.md#fitbounds) 或 [`setCenter`](https://l7.antv.vision/zh/documentation/map/index.md#setcenter) 对准数据。

### 按需启用文件解析器

主入口 `@antv/l7` 和独立 UMD（`l7.min.js`）都不内置 `geotiff`、`@loaders.gl/*` 等专用解析器，也不内置 glTF 渲染后端。

`model` 图层始终需要加载其扩展，即使传入内存网格。其余图层只在 `data` 传入相应文件 URL 时需要解析器。使用模块入口时，先安装表中列出的依赖，再导入对应入口一次。通过 `<script>` 使用 UMD 时，先加载 `l7.min.js`，再加载所需的扩展文件，最后添加图层。UMD 文件均位于 `@antv/l7` npm 包的 `dist/` 目录，请使用同一版本的文件。

| 图层 `type` | 需要解析器的 `data` | 模块依赖 | 模块入口导入 | UMD 解析器文件 |
| --- | --- | --- | --- | --- |
| [`cog`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#cog) | COG 影像 URL | `geotiff` | `import '@antv/l7/loaders/cog';` | `l7-loaders-cog.min.js` |
| [`terrain`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#terrain) | DEM COG URL | `geotiff` | `import '@antv/l7/loaders/cog';` | `l7-loaders-cog.min.js` |
| [`model`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#model) | glTF / GLB URL 或内存网格 | `@loaders.gl/core`、`@loaders.gl/gltf` | `import '@antv/l7/loaders/model';` | `l7-loaders-model.min.js` |
| [`point-cloud`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#point-cloud) | PLY / LAS / LAZ URL | `@loaders.gl/core`、`@loaders.gl/las`、`@loaders.gl/ply` | `import '@antv/l7/loaders/point-cloud';` | `l7-loaders-point-cloud.min.js` |

### GeoJSON

`data` 接收 GeoJSON 对象、URL、UTF-8 字节或 `DataTable`。点用 `point`，线用 `line`，面用 `polygon`。输入的几何和图层必须匹配。

单几何和多几何的混用规则，以及空集合的处理方式，见 [GeoJSON 几何类型](https://l7.antv.vision/zh/documentation/data/geojson/index.md#%E6%9F%A5%E7%9C%8B%E5%9D%90%E6%A0%87%E5%92%8C%E5%87%A0%E4%BD%95)。

> L7 不校验输入坐标的合法性，`NaN`、非数值等脏数据会原样进入渲染管线，到渲染阶段才报错。请在上游保证数据质量。

```javascript
await map.addLayer({
  id: 'point-data',
  type: 'point',
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
});
```

### Bitmap

`image` 是图片 URL，`bounds` 是 `[西, 南, 东, 北]`。可以用具名四角来对齐旋转的影像。

```javascript
await map.addLayer({
  id: 'bitmap-data',
  type: 'bitmap',
  image: 'https://mdn.alipayobjects.com/afts/file/LVABTphrpZAAAAAAR5AAAAgAetugAQFr',
  bounds: [6.6796875, 45.583289756, 7.03125, 46.073230625],
});
```

### XYZ

`data` 为含 `{z}`、`{x}`、`{y}` 的 URL 模板。需要时用 `minTileZoom` 和 `maxTileZoom` 匹配服务能提供的层级。

```javascript
await map.addLayer({
  id: 'raster-tile-data',
  type: 'raster-tile',
  data: '/tiles/{z}/{x}/{y}.png',
});
```

### MVT

`data.tiles` 为 XYZ PBF URL 模板。`sourceLayer` 选瓦片文件中的子图层。多个绘制层传入同一个 `data` 对象即可共享瓦片。需要交互时，可使用图层的 `onClick`。

```javascript
await map.addLayer({
  id: 'mvt-data',
  type: 'mvt',
  data: { tiles: '/tiles/{z}/{x}/{y}.pbf' }, sourceLayer: 'roads',
});
```

### COG

`data` 可传 COG URL，或已解码的 RGBA 像素或多波段数据。栅格网格使用底图对应的经纬度坐标系。`maxSize` 限制 URL 解码后影像的长边，默认 2048 像素。

```javascript
await map.addLayer({
  id: 'cog-data',
  type: 'cog',
  data: 'https://mdn.alipayobjects.com/afts/file/6mT-SaNkjVcAAAAAT3AAAAgAetugAQFr',
});
```

### DEM

`data` 可传 WGS84 DEM COG URL 或 `{ bounds, width, height, elevations }` 米制高程网格。可通过 `image` 传入同区域影像作贴图。

```javascript
await map.addLayer({
  id: 'terrain-data',
  type: 'terrain',
  data: 'https://mdn.alipayobjects.com/afts/file/JaG-Qavs7MkAAAAAS0AAAAgAetugAQFr',
});
```

### glTF / GLB

`data` 是 glTF 或 GLB 文件 URL。`coordinates` 是 `[经度, 纬度, 高度?]`。如果 glTF 引用外部缓冲区或贴图，部署时一并保留相对路径。

```javascript
await map.addLayer({
  id: 'model-data',
  type: 'model',
  data: 'https://mdn.alipayobjects.com/afts/file/_0KlToIkzzIAAAAAgBAAAAgAetugAQFr',
  coordinates: [120.148, 30.249],
});
```

### PLY / LAS / LAZ

三种点云文件都使用 `point-cloud`。`data` 是文件 URL，`coordinates` 标记文件局部原点在地图上的位置。内存数据可用 `{ positions, colors? }`。

```javascript
await map.addLayer({
  id: 'point-cloud-data',
  type: 'point-cloud',
  data: 'https://mdn.alipayobjects.com/afts/file/jdYHRrJadRIAAAAARTAAAAgAetugAQFr',
  coordinates: [6.855, 45.828],
});
```

## 准备可访问的数据地址

本地文件可放到前端项目的静态资源目录。使用远程地址时，确认资源返回正确的内容，并允许当前站点跨域读取（CORS）。瓦片模板需要同时包含 `{z}`、`{x}` 和 `{y}`。要让远程 COG 按文件范围读取，文件服务还需支持 HTTP Range 请求。

如果一个 GeoJSON 文件下载或解析过慢，可以先简化几何、按区域拆分，或在服务端制作 MVT 瓦片。`mvt` 读取已经生成的瓦片服务。浏览器中的 GeoJSON 转换方法见 [`tableFromGeoJSON`](https://l7.antv.vision/zh/documentation/data/geojson/index.md#tablefromgeojson)，检查加载问题见[常见问题](https://l7.antv.vision/zh/documentation/faq/index.md)。
