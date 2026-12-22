# 图层总览

比较 L7 的 22 种内置图层，按绘制目标选择点、线、面、热力图、矢量瓦片或地形等图层。

## 选择图层

| 图层 | 绘制内容 | 使用场景 |
| --- | --- | --- |
| [`point`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#point) | 固定屏幕尺寸的点标记 | 标记门店、站点或观测位置 |
| [`line`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#line) | 实线或虚线路径 | 绘制道路、河流或沿已知坐标经过的路线 |
| [`arc`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#arc) | 可带高度的大圆弧线 | 展示跨洲航线和远距离流向 |
| [`polygon`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#polygon) | 填充区域或拉伸后的立体区域 | 展示行政区、土地利用或建筑轮廓 |
| [`s2`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#s2) | 按预计算的 S2 Cell ID 绘制格子 | 配送区、地理围栏等区域着色 |
| [`icon`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#icon) | 放在点位上的图片符号 | 区分设施、交通站点等类别 |
| [`text`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#text) | 点位或路径上的文字 | 标注地名、道路名，并减少文字重叠 |
| [`mask`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#mask) | 区域裁剪或外部遮盖 | 限定分析范围或突出选中的区域 |
| [`heatmap`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#heatmap) | 连续的密度色带 | 不逐点展示，直接观察活动热点 |
| [`grid`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#grid) | 按点数或权重统计的方格 | 按规则方格比较数量或权重 |
| [`hexagon`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#hexagon) | 按点数或权重统计的六边形 | 用六边形网格比较空间聚合结果 |
| [`cluster`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#cluster) | 随缩放变化的邻近点簇 | 密集点位在缩小时聚合，放大后查看细节 |
| [`bitmap`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#bitmap) | 一张按范围或角点定位的图片 | 叠加室内图、扫描地图或单张影像 |
| [`raster-tile`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#raster-tile) | XYZ 栅格影像瓦片 | 分块加载大范围影像或专题栅格数据 |
| [`mvt`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#mvt) | 矢量瓦片中的点、线和面 | 对大规模分块要素单独设样式或拾取 |
| [`cog`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#cog) | COG 影像和波段计算结果 | 展示遥感影像、计算波段或查询像元 |
| [`column`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#column) | 点位上的三维柱体 | 用柱高比较各地点的数值 |
| [`terrain`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#terrain) | 由单个高程数据集生成的地形 | 展示局部高程网格或 DEM 文件的起伏 |
| [`terrain-tile`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#terrain-tile) | 由高程瓦片拼接的地形 | 按缩放浏览大范围地形 |
| [`model`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#model) | 锚定在地图位置的三维模型 | 放置建筑、车辆或 glTF 模型 |
| [`point-cloud`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#point-cloud) | 独立的三维采样点 | 直接展示激光雷达测量或点云扫描结果 |
| [`trips`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#trips) | 沿时间戳路径移动的尾迹 | 回放车辆行程或其他带时间的移动轨迹 |
| [`wind`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#wind) | 在风场中运动的粒子 | 展示区域内不同位置的风向和风速 |

## 使用图层

沿用[快速开始](https://l7.antv.vision/zh/documentation/quickstart/index.md)创建的 `map`，用 `map.addLayer({ id, type, ...options })` 在西湖位置绘制一个点。每个图层的 `id` 在同一张地图内必须唯一。

```typescript
await map.addLayer({
  id: 'west-lake',
  type: 'point',
  data: {
    type: 'FeatureCollection',
    features: [{
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [120.148, 30.249] },
      properties: {},
    }],
  },
});
```

- [图层配置](https://l7.antv.vision/zh/documentation/layers/configuration/index.md)：按类型查最简案例、完整配置和专属方法。
- [Map 上的图层方法](https://l7.antv.vision/zh/documentation/map/index.md#map-%E4%B8%8A%E7%9A%84%E5%9B%BE%E5%B1%82%E6%96%B9%E6%B3%95)：添加、查找、更新、拾取和移除图层。
- [数据驱动样式](https://l7.antv.vision/zh/documentation/layers/style/index.md)：将数据字段映射为视觉属性。
- [拾取与图层交互](https://l7.antv.vision/zh/documentation/advanced/picking/index.md)：响应指针命中的要素。
- [可序列化图层](https://l7.antv.vision/zh/documentation/advanced/layer-spec/index.md)：用 JSON 保存和恢复图层。
