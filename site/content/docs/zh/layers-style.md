# 数据驱动样式

用常量统一样式，用字段和比例尺映射属性，用 JavaScript 函数写条件逻辑。以下示例复用[快速开始](/documentation/quickstart/)中的 `map` 和[表格转点](/documentation/data/)中的 `points`。

## 按图层查找可用字段

| 图层 | 可按要素设置的字段 | 用途 |
| --- | --- | --- |
| [`point`](/api/layer-types/#point), [`cluster`](/api/layer-types/#cluster) | `getRadius`、`getFillColor` | 点大小和填充 |
| [`line`](/api/layer-types/#line), [`arc`](/api/layer-types/#arc) | `getWidth`、`getColor` | 线宽和线色 |
| [`polygon`](/api/layer-types/#polygon) | `getFillColor`、`getElevation` | 面填充和挤出高度 |
| [`column`](/api/layer-types/#column) | `getRadius`、`getElevation`、`getFillColor` | 柱体半宽、高度和填充 |
| [`icon`](/api/layer-types/#icon) | `getIcon`、`getSize`、`getColor` | 图标名称、大小和染色 |
| [`text`](/api/layer-types/#text) | `getText`、`getSize`、`getColor` | 文字、字号和颜色 |
| [`heatmap`](/api/layer-types/#heatmap) | `getWeight` | 点对热力密度的贡献 |
| [`grid`](/api/layer-types/#grid), [`hexagon`](/api/layer-types/#hexagon) | `getWeight`、`getFillColor` | 原始点权重与聚合单元填充 |
| [`mvt`](/api/layer-types/#mvt) | `getPointRadius`、`getPointColor`、`getLineWidth`、`getLineColor`、`getFillColor` | 按瓦片几何设置样式 |
| [`trips`](/api/layer-types/#trips) | `getTimestamps`、`getWidth`、`getColor` | 轨迹时间、线宽和颜色 |
| [`wind`](/api/layer-types/#wind) | `getU`、`getV`、`getSize`、`getColor` | 风向分量、粒子宽度和颜色 |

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

| 字段 | 用法 |
| --- | --- |
| `field` | 属性路径，必填。 |
| `scale.type` | 映射方式，默认 `identity`。 |
| `scale.domain` | 输入范围、分界点或类别，结构取决于比例尺。 |
| `scale.range` | 映射结果。除 `identity` 外必填。 |
| `scale.clamp` | 对连续比例尺截断超出范围的值，默认 `false`。 |
| `fallback` / `scale.unknown` | 缺失值或无法映射时的结果，优先用 `fallback`。 |

## 选择比例尺

| `scale.type` | 用法 |
| --- | --- |
| `identity`（默认） | 直接使用字段值。 |
| `linear`、`sqrt`、`log` | 将数值映射到连续的像素大小或颜色。可省略 `domain` 让 L7 从当前数据求范围。`log` 定义域为正数。给 `clamp: true` 可截断超出定义域的值。 |
| `quantize` | 将数值范围等分为 `range.length` 个区间，每段取一个值。 |
| `threshold` | 自行指定分界点。`domain` 严格递增，`range` 比 `domain` 多一个值。等于阈值时归入右侧区间。 |
| `ordinal` | 将字符串或数字类别依次映射到 `range`。省略 `domain` 时按数据首次出现的顺序分配。 |

字段为空或无法映射时，优先使用通道的 `fallback`，其次使用 `scale.unknown`，都未配置时会报错。自动数值定义域需要至少一个有效数值。

例如把访问量分成三档。值等于 60 或 80 时会进入右侧区间。

```javascript
await map.updateLayer('visits', {
  getFillColor: {
    field: 'visits',
    scale: {
      type: 'threshold',
      domain: [60, 80],
      range: ['#dbeafe', '#60a5fa', '#1d4ed8'],
    },
    fallback: '#94a3b8',
  },
});
```

## 使用 JavaScript 函数

函数在计算图层样式时逐项读取数据并返回样式值。`properties` 来自 GeoJSON 属性，`index` 是当前输入中的从零开始的索引。返回值必须符合字段类型，例如 `getRadius` 返回 CSS 像素半径，`getFillColor` 返回颜色。网格、蜂窝的填充函数读到的是 `count` 和 `weightSum` 等[单元格统计](/documentation/layers/aggregation/)。

下面更新前面的 `visits` 图层。访问量至少 60 的点显示为蓝色。缺失或无效的访问量显示为灰色，半径为 4 像素。

```javascript
const visitCount = ({ visits }) => (
  typeof visits === 'number' && Number.isFinite(visits) ? visits : undefined
);

const colorByVisits = (threshold) => ({ properties }) => {
  const visits = visitCount(properties);
  if (visits === undefined) return '#94a3b8';
  return visits >= threshold ? '#1677ff' : '#b7c9d8';
};

await map.updateLayer('visits', {
  getFillColor: colorByVisits(60),
  getRadius: ({ properties }) => {
    const visits = visitCount(properties) ?? 0;
    return 4 + Math.max(0, Math.min(100, visits)) * 0.12;
  },
});
```

表格示例中的西湖有 82 次访问，显示为蓝色，半径约 13.8 像素。湖滨有 56 次访问，显示为浅蓝灰色，半径约 10.7 像素。

如果阈值来自筛选控件，在它变化时调用 [`updateLayer`](/api/layers/#updatelayer) 重新计算颜色。半径映射会保留。

```javascript
await map.updateLayer('visits', { getFillColor: colorByVisits(90) });
```

需要将图层存成 JSON 时，使用常量或字段映射。完整选项见[图层 API](/api/layers/#accessorvalue)和[可序列化图层](/documentation/advanced/layer-spec/)。
