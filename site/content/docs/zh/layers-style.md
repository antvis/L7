# 数据驱动样式

`getRadius`、`getFillColor` 等属性可以接收常量、字段映射或 JavaScript 函数。按字段设置一次样式，同一个图层里的要素就能用不同颜色和大小显示。

## 从属性取值

在[表格转 GeoJSON](/documentation/data/)的例子里，`properties.visits` 保存访问量。可把访问量 0 到 100 映射成 4 到 16 像素的点半径。

```javascript
await map.addLayer({
  id: 'visits',
  type: 'point',
  data: points,
  getFillColor: '#1677ff',
  getRadius: {
    field: 'visits',
    scale: { type: 'linear', domain: [0, 100], range: [4, 16], clamp: true },
    fallback: 4,
  },
});
```

`field` 从 `properties` 中取值，支持点路径。例如 `field: 'stats.visits'` 从嵌套对象读数。字段本身已经是可用值时，可以只给 `field`，例如文字图层的 `getText: { field: 'name' }`。颜色可以用 `#rgb`、`#rrggbb`、`#rrggbbaa` 或 0 到 1 的 `[r, g, b, a]` 元组。

## 选择比例尺

| `scale.type` | 用法 |
| --- | --- |
| `identity`（默认） | 直接使用字段值。 |
| `linear`、`sqrt`、`log` | 将数值映射到连续的像素大小或颜色。可省略 `domain` 让 L7 从当前数据求范围。`log` 定义域为正数。给 `clamp: true` 可截断超出定义域的值。 |
| `quantize` | 将数值范围等分为 `range.length` 个区间，每段取一个值。 |
| `threshold` | 自行指定分界点。`domain` 严格递增，`range` 比 `domain` 多一个值。等于阈值时归入右侧区间。 |
| `ordinal` | 将字符串或数字类别依次映射到 `range`。省略 `domain` 时按数据首次出现的顺序分配。 |

字段为空或无法映射时，优先使用通道的 `fallback`，其次使用 `scale.unknown`，都未配置时会报错。自动数值定义域需要至少一个有效数值。

## 使用 JavaScript 函数

应用内需要条件判断时，可使用 `getFillColor: ({ properties }) => Number(properties.visits) >= 60 ? '#1677ff' : '#b7c9d8'`。函数收到 `{ properties, index }`，其中 `index` 是当前样式计算输入的索引。网格或蜂窝图层的填充色收到的是单元格的统计结果，见[空间聚合](/documentation/layers/aggregation/)。

如需把图层保存在 JSON 中，使用常量（也可写成 `{ value: ... }`）或字段通道。详见[可序列化图层](/documentation/advanced/layer-spec/)。
