# 点线面与标注

点图层表示位置，线图层连接路径，面图层绘制边界内的区域。图标和文字也以点坐标为锚点。

## 点、线、弧线和面

| `type` | GeoJSON 几何 | 常用配置 |
| --- | --- | --- |
| `point` | `Point` | `radius` 为半径，默认 5 CSS 像素。`fill` 设置填充色。 |
| `line` | `LineString`、`MultiLineString` | `strokeWidth` 为线宽，默认 1 像素。`stroke` 设置线色。 |
| `arc` | `LineString`、`MultiLineString` | 用大圆路径连接相邻坐标。`strokeWidth`、`stroke` 与线图层相同。 |
| `polygon` | `Polygon`、`MultiPolygon` | `fill` 设置填充色。提供 `elevation` 时默认从 `Z=0` 挤出到指定高程（米），可用 `extruded: false` 只绘制平面。 |

绘制城市之间的航线时，用两个端点构成一条 `LineString`，然后选择 `arc`。绘制按实际形状采样的道路时，通常用 `line`。行政区着色可以给 `fill` 配置[字段与比例尺](/documentation/layers/style/)。

这里的 `routes` 是非空的 `LineString` 集合。各类型的完整用法见[图层配置](/api/layer-types/)。

```javascript
await map.addLayer({ id: 'routes', type: 'arc', data: routes, strokeWidth: 2 });
```

## 图标与文字

- `icon` 接受 `iconUrl` 作为单图标地址。使用雪碧图时，填写 `iconAtlasUrl`、`iconMapping` 和 `iconKey`。`iconMapping` 给每个名称提供 `x`、`y`、`width`、`height` 像素区域和可选的 `anchorX`、`anchorY`。`height` 控制屏幕上的图标高度，默认 16 像素。
- `text` 的 `text` 必填。`fontSize` 默认 14 像素。可用 `fontFamily`、`fontWeight` 设置字体，用 `fill` 和 `haloColor` 设置文字与描边色。

以下示例复用[表格转 GeoJSON](/documentation/data/)中的 `points`。如果已有点图层，标签可以在点图层之后添加。密集数据可先用[聚类](/documentation/layers/aggregation/)减少同时展示的点，或在应用中筛选需要标注的要素。

```javascript
await map.addLayer({
  id: 'place-labels',
  type: 'text',
  data: points,
  text: { field: 'name' },
  fontSize: 16,
  fill: '#163047',
  haloColor: '#ffffff',
});
```

## 用区域遮罩裁剪

`mask` 接收多边形，`targetLayerIds` 指向要裁剪的图层 ID。默认 `clipMode: 'inside'` 保留区域内的内容，`'outside'` 保留区域外。未提供 `targetLayerIds` 时，遮罩会在区域外绘制暗幕，可用 `overlayColor` 调整。给同一目标设置多个遮罩时，当前实现只采用找到的第一个可见遮罩。

遮罩数据为空时，`inside` 不保留任何目标内容，`outside` 保留全部；不裁剪的遮罩不绘制暗幕。

```javascript
await map.addLayer({
  id: 'west-lake-mask',
  type: 'mask',
  data: boundary,
  targetLayerIds: ['places'],
  clipMode: 'inside',
});
```

这里的 `boundary` 是[多边形集合](/documentation/data/)，`places` 是已有的图层 ID。裁剪也会影响目标图层的[拾取](/documentation/advanced/picking/)。

可在[大圆航线示例](/examples/arcs/)中修改端点和颜色，观察路径变化。
