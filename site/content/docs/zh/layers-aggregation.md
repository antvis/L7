# 空间聚合

大量点重叠时，可用热力图看密度，用网格或蜂窝比较区域统计，或者用聚类在缩小时合并近邻点。

## 选择聚合方法

| `type` | 输出 | 常用配置 |
| --- | --- | --- |
| `heatmap` | 连续的密度色带 | `radiusPixels` 默认 30，`getWeight` 默认 1。默认色带范围为零到当前视口的最大密度。 |
| `grid` | 固定大小的方格 | `cellSizeMeters` 是墨卡托米制下的边长，默认 50,000。 |
| `hexagon` | 固定大小的六边形 | `radiusMeters` 是墨卡托米制下的外接圆半径，默认 50,000。 |
| `cluster` | 随缩放变化的点簇和原始点 | `clusterRadiusPixels` 默认 40，基于 512 像素的世界瓦片网格。`minPoints` 默认 2，`maxZoom` 默认 16，超过后逐点显示。 |

四种图层都输入 [GeoJSON 点数据](/documentation/data/)。城市范围的网格一般需要比默认值更细，可以从几百米或几千米试起。

## 设置热力图色域

需要让不同视图或数据更新前后的同一种颜色表示相同密度时，设置固定的 `colorDomain`。`intensity` 默认 `1`，在归一化之后生效。若想接近旧版 `intensity: 0.05` 的映射，可改用 `colorDomain: [0, 20]` 并省略 `intensity`。

设备不支持浮点累积时会降级到 8 位纹理，精度较低，密集区域仍可能饱和。可以在[城市热力图示例](/examples/density/)中试着修改数据权重或点半径。

## 用统计结果着色

`grid` 和 `hexagon` 的 `getWeight` 读取每个原始点的权重，默认是 1。`getFillColor` 则读取聚合后的单元格属性。`count` 是点数，`weightSum` 是权重和，两者也会出现在单元格拾取结果中。

```javascript
await map.addLayer({
  id: 'visit-grid',
  type: 'grid',
  data: points,
  cellSizeMeters: 1000,
  getWeight: { field: 'visits', fallback: 0 },
  getFillColor: {
    field: 'weightSum',
    scale: { type: 'threshold', domain: [50, 100], range: ['#deebf7', '#6baed6', '#08519c'] },
  },
  onClick: ({ properties }) => console.log(properties),
});
```

这里的 `points` 来自[表格转 GeoJSON](/documentation/data/)。聚类图层的 `getRadius` 和 `getFillColor` 可以依据 `isCluster`、`pointCount` 区分簇和原始点。原始点保留业务属性，簇的 `pointCount` 表示合并的点数。更多通道写法见[数据驱动样式](/documentation/layers/style/)。
