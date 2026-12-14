# 三维图层

用高度表达统计量时，选择柱体或挤出面。需要描绘地表起伏、真实物体或实测点位时，可用地形、模型和点云。

## 柱体和挤出面

`column` 在每个 `Point` 上画一个方柱。设置 `shape: 'cylinder'` 可改为圆柱，此时 `radius` 是圆形底面的半径。底面固定在 `Z=0`，`elevation` 设置柱顶高程，默认 100 米。`radius` 是方形底面从中心到边的距离，单位为米，默认 50 米。例如 `radius: 35` 对应边长 70 米的方形底面。想用建筑轮廓作为底面时，在 [`polygon`](/documentation/layers/vector/) 中设置 `elevation`。

```javascript
await map.ready;
map.setPitch(45);
await map.addLayer({
  id: 'visit-columns',
  type: 'column',
  data: points,
  elevation: ({ properties }) => Number(properties.visits) * 5,
  radius: 35,
  fill: '#1677ff',
});
```

示例中的 `points` 来自 [GeoJSON 指南](/documentation/data/)。提高俯仰角后能看到侧面。按实际业务选择合适的数值到高度的换算关系。

## 地形

`terrain` 的 `data` 可传 WGS84 高程 COG 地址，也可传 `{ bounds, width, height, elevations }`。`elevations` 按行从北到南、每行从西到东排列，单位是米，长度为 `width * height`。`elevationScale` 默认 1。`maxSize` 默认 128，限制从 COG 采样的最大边长。

使用 DEM COG URL 前，安装 `geotiff`，并在应用入口执行一次 `import '@antv/l7/loaders/cog';`。传入内存高程网格时不需要。

可以用 `image` 给地形贴上同一区域的图片，或用 `fill` 显示单色网格。贴图可以是 URL，或 `{ width, height, pixels }` 的 RGBA 数据。叠加的普通矢量图层按各自的坐标和高度绘制。

下面使用站点中的阿尔卑斯山 DEM 和影像文件。

```javascript
await map.addLayer({
  id: 'alps-dem',
  type: 'terrain',
  data: '/example-data/alps-dem.tif',
  image: '/example-data/alps-relief.png',
});
```

`terrain-tile` 在 L7 内置墨卡托和球面视图中按相机加载地形瓦片。`data` 接受 Terrarium PNG XYZ URL 模板，`image` 可使用同一 XYZ 网格的卫星影像模板。`maxTileZoom` 指两个数据源共同支持的最高瓦片层级，默认 15。参见[勃朗峰三维地形与卫星影像](/zh/examples/terrain-relief-texture/)。

用 `layer.projectOnTerrain([longitude, latitude], offset)` 可以将地面位置投影为相对于地图容器的 CSS 像素，用于定位自定义 DOM 或 SVG 图层。偏移以米为单位，默认 0。投影跟随当前绘制的地形倍率和垂直基准。当前位置没有已绘制的高程时返回 `null`。杭州路书示例用此方法定位路线和播放标记。

## 模型与点云

| `type` | 数据与定位 | 显示选项 |
| --- | --- | --- |
| `model` | glTF、GLB URL 或三角网格，`coordinates` 为 `[经度, 纬度, 高度?]` | `scale` 指每模型单位对应的米数，可分 XYZ 三轴。`rotation` 按模型 XYZ 轴给度数。`animation` 可循环播放模型中对应名称的动画。 |
| `point-cloud` | PLY、LAS、LAZ URL 或 `{ positions, colors? }`，同样用 `coordinates` 定位 | `pointDiameter` 是直径，默认 2 CSS 像素。`fill` 用作没有逐点颜色时的颜色。`lod: true` 随视距减少绘制的点数。 |

URL 文件输入需要在应用入口注册对应 loader：

- glTF、GLB：安装 `@loaders.gl/core` 和 `@loaders.gl/gltf`，导入 `@antv/l7/loaders/model`。
- PLY、LAS、LAZ：安装 `@loaders.gl/core`、`@loaders.gl/las` 和 `@loaders.gl/ply`，导入 `@antv/l7/loaders/point-cloud`。

三角网格和内存点云不需要这些可选依赖。完整说明见[数据格式](/documentation/data/formats/)。

对于内存点云，`positions` 是相对于锚点的东、北、上三个方向的米制坐标，按 XYZ 顺序展平；`colors` 可以是逐点 RGB 或 RGBA，通道值 0 到 255。读取点云文件时，L7 会把 XY 平移至文件范围中心，并以最低 Z 为基准，`coordinates` 应填该局部原点的地理位置。更多输入约定见[数据格式](/documentation/data/formats/)和[图层 API](/api/layers/)。

```javascript
await map.addLayer({
  id: 'airplane',
  type: 'model',
  data: '/example-data/airplane.glb',
  coordinates: [120.148, 30.249, 200],
});
```
