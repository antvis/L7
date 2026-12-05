# 图层 API

`Map` 接受配置式 `LayerConfig`，也接受实现了 `Layer` 接口的实例。

## Map 上的图层方法

| 方法 | 返回值 | 行为 |
| --- | --- | --- |
| `addLayer(configOrLayer)` | `Promise<Layer>` | 等待地图就绪后构建。ID 重复或构建失败时拒绝。 |
| `getLayer(id)` | `Layer` 或 `undefined` | 查找当前图层实例。 |
| `updateLayer(id, patch: LayerUpdate)` | `Promise<Layer>` | 浅合并配置并重建，在原位置替换。`id`、`type` 保持不变。 |
| `setData(id, data: LayerDataInput)` | `Promise<Layer>` | 更新配置的 `data`。输入要与目标图层类型匹配。 |
| `removeLayer(id)` | `boolean` | 删除并销毁图层。不存在时返回 `false`。 |
| `pick(pixel)` | `PickInfo` 或 `null` | 用物理像素取得可见、可拾取图层的首个命中。 |

`updateLayer`、`setData` 用于配置式图层。更新实例式图层时，移除旧实例并重新添加。图层的添加和更新任务按调用顺序处理。

## 从 type 查找选项

配置式 API 的每个 `type` 都有对应的 `*LayerConfig` 类型。实例构造器使用对应的 `*Options`。下面的表格列出时常需要查询的类型和选项说明。

| `type` | 实例 / 构造选项 | 配置详解 |
| --- | --- | --- |
| `point`、`line`、`arc`、`polygon` | `PointLayer` / `PointOptions`、`LineLayer` / `LineOptions`、`ArcLayer` / `ArcOptions`、`PolygonLayer` / `PolygonOptions` | [点线面](/documentation/layers/vector/) |
| `icon`、`text`、`mask` | `IconLayer` / `IconOptions`、`TextLayer` / `TextOptions`、`MaskLayer` / `MaskOptions` | [标注和遮罩](/documentation/layers/vector/) |
| `heatmap`、`grid`、`hexagon`、`cluster` | `HeatmapLayer` / `HeatmapOptions`、`GridLayer` / `GridOptions`、`HexagonLayer` / `HexagonOptions`、`ClusterLayer` / `ClusterOptions` | [空间聚合](/documentation/layers/aggregation/) |
| `bitmap`、`raster-tile`、`mvt`、`cog` | `BitmapLayer` / `BitmapOptions`、`RasterTileLayer` / `RasterTileOptions`、`MvtLayer` / `MvtOptions`、`CogLayer` / `CogOptions` | [影像与瓦片](/documentation/layers/imagery/) |
| `column`、`terrain`、`model`、`point-cloud` | `ColumnLayer` / `ColumnOptions`、`TerrainLayer` / `TerrainOptions`、`ModelLayer` / `ModelOptions`、`PointCloudLayer` / `PointCloudOptions` | [三维图层](/documentation/layers/3d/) |
| `trips`、`wind` | `TripsLayer` / `TripsOptions`、`WindLayer` / `WindOptions` | [轨迹与风场](/documentation/layers/animation/) |

`BaseLayerOptions` 包含 `id`、`opacity` 和 `visible`。`PickableLayerOptions` 还包含 `pickable`、`onHover` 和 `onClick`。可映射的属性使用 `AccessorValue<T>`，即常量、函数或 `ChannelSpec<T>`。可保存到 JSON 的配置使用 [`LayerSpec`](/documentation/advanced/layer-spec/)。

## 实例式 API 和自定义图层

```typescript
import { PointLayer, tableFromGeoJSON } from '@antv/l7';

const layer = new PointLayer(tableFromGeoJSON(points), {
  id: 'point-instance',
  getFillColor: '#1677ff',
  getRadius: 8,
});
await map.addLayer(layer);
```

示例中的 `points` 为[点集合](/documentation/data/)。自定义 `Layer` 时，提供 `id`、`visible`、`pickable` 及以下方法：

| 方法 | 调用时机 |
| --- | --- |
| `build(device, signal?, viewport?)` | 添加图层时分配 GPU 资源，可以是异步方法。用 `signal` 中止尚未完成的资源加载。 |
| `draw(renderPass, viewport)` | 每次地图重绘时提交图层绘制。 |
| `pick(pixel, viewport)` | 返回命中索引或 `null`。如当前不支持拾取，返回 `null`。 |
| `destroy()` | 图层移除或地图销毁时释放资源。 |

异步资源更新后可以将 `needsRedraw` 设为 `true`。需要给命中项提供聚合值等派生属性时，实现 `getFeatureProperties(index)`。参见 [Layer 接口定义](https://github.com/antvis/L7/blob/v3/src/layer/layer.ts)。
