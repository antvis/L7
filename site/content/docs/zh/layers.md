# 图层总览

一个图层负责绘制一种表达。同一份站点数据可以加成散点，也可以在另一个图层里画成热力图。

## 选择图层

| 我想绘制 | `type` | 指南 |
| --- | --- | --- |
| 位置、道路、航线、区域 | `point`、`line`、`arc`、`polygon` | [点线面与标注](/documentation/layers/vector/) |
| 图标、文字、区域遮罩 | `icon`、`text`、`mask` | [点线面与标注](/documentation/layers/vector/) |
| 密度、格网统计、缩放聚类 | `heatmap`、`grid`、`hexagon`、`cluster` | [空间聚合](/documentation/layers/aggregation/) |
| 单张影像、栅格和矢量瓦片、遥感影像 | `bitmap`、`raster-tile`、`mvt`、`cog` | [影像与瓦片](/documentation/layers/imagery/) |
| 统计柱、地形、模型、点云 | `column`、`terrain`、`terrain-tile`、`model`、`point-cloud` | [三维图层](/documentation/layers/3d/) |
| 时间轨迹和风场 | `trips`、`wind` | [轨迹与风场](/documentation/layers/animation/) |

## 添加、更新和移除

在[快速开始](/documentation/quickstart/)中，`map.addLayer(config)` 接收包含唯一 `id` 和 `type` 的配置。每种图层有自己的数据和样式选项，例如点的 `radius`、图片的 `image`。图层按添加顺序构建，绘制时 `zIndex` 越大越靠上，同值时后添加的图层靠上。参见[图层顺序与缩放示例](/examples/layer-order-zoom/)。

```javascript
await map.updateLayer('places', { radius: 12, opacity: 0.75 });
await map.updateLayer('places', { visible: false });
await map.updateLayer('places', { visible: true });
```

`visible` 默认是 `true`，`opacity` 默认是 `1`。隐藏的图层不参与渲染或拾取。要替换数据，可以用 `await map.setData('places', nextData)`；如果数据入口是 `image`，用 `updateLayer` 更新它。更新会重新构建图层，成功后在原位置替换实例，所以请以更新方法的返回值为准。完全移除时调用 `map.removeLayer('places')`。

你也可以通过实例形式添加图层。两种形式的更新方式见[图层 API](/api/layers/)。想用同一图层按字段绘制不同样式，可继续看[数据驱动样式](/documentation/layers/style/)。
