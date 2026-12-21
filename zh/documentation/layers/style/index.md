# 数据驱动样式

用常量统一样式，用字段和比例尺映射属性，用 JavaScript 函数写条件逻辑。以下示例复用[快速开始](https://l7.antv.vision/zh/documentation/quickstart/index.md)中的 `map` 和[表格转点](https://l7.antv.vision/zh/documentation/data/geojson/index.md)中的 `points`。

## 按图层查找可用字段

| 图层 | 可按要素设置的字段 | 用途 |
| --- | --- | --- |
| [`point`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#point), [`cluster`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#cluster) | `radius`、`fill` | 点大小和填充 |
| [`line`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#line), [`arc`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#arc) | `strokeWidth`、`stroke` | 线宽和线色 |
| [`polygon`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#polygon) | `fill`、`elevation` | 面填充和顶面高程 |
| [`column`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#column) | `radius`、`elevation`、`fill` | 以米为单位的底面半径和顶面高程，以及柱体填充 |
| [`icon`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#icon) | `iconKey`、`height`、`tint` | 图标名称、大小和染色 |
| [`text`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#text) | `text`、`fontSize`、`fill` | 文字、字号和颜色 |
| [`heatmap`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#heatmap) | `weight` | 点对热力密度的贡献 |
| [`grid`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#grid), [`hexagon`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#hexagon) | `weight`、`fill` | 原始点权重与聚合单元填充 |
| [`mvt`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#mvt) | `point`、`line`、`polygon`（嵌套样式组内的 `radius`、`fill`、`stroke`、`strokeWidth`） | 按瓦片几何设置样式 |
| [`trips`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#trips) | `timestamps`、`strokeWidth`、`stroke` | 轨迹时间、线宽和颜色 |
| [`wind`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#wind) | `u`、`v`、`strokeWidth`、`stroke` | 风向分量、粒子宽度和颜色 |

## 从属性取值

在[表格转 GeoJSON](https://l7.antv.vision/zh/documentation/data/geojson/index.md)的例子里，`properties.visits` 保存访问量。可把访问量 0 到 100 映射成 4 到 16 像素的点半径。

```javascript
await map.addLayer({
  id: 'visits',
  type: 'point',
  data: points,
  fill: '#1677ff',
  radius: {
    field: 'visits',
    scale: { type: 'linear', domain: [0, 100], range: [4, 16], clamp: true },
    fallback: 4,
  },
});
```

`field` 从 `properties` 中取值，支持点路径。例如 `field: 'stats.visits'` 从嵌套对象读数。字段本身已经是可用值时，可以只给 `field`，例如文字图层的 `text: { field: 'name' }`。颜色取值见 [`ColorValue`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#colorvalue)。

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `field` | `string` | - | 必填，相对于 `feature.properties` 的路径，例如 `visits` 或 `stats.count`。 |
| `scale.type` | `ScaleType` | `identity` | 选择映射方式。 |
| `scale.domain` | `number[] \| (string \| number \| boolean)[]` | - | 根据比例尺类型设置输入范围、分段阈值或类别；`threshold` 必填。 |
| `scale.range` | `T[]` | - | 通道输出值。`identity` 不接受此项，其他比例尺必填。 |
| `scale.clamp` | `boolean` | `false` | 用于连续比例尺，将超出范围的值限制在定义域内。 |
| `fallback`、`scale.unknown` | `T` | - | 缺失或无法映射时的值。`fallback` 优先。 |

## 选择比例尺

| `scale.type` | 用法 |
| --- | --- |
| `identity`（默认） | 直接使用字段值。 |
| `linear`、`sqrt`、`log` | 将数值映射到连续的像素大小或颜色。可省略 `domain` 让 L7 从当前数据求范围。`log` 定义域为正数。给 `clamp: true` 可截断超出定义域的值。 |
| `quantize` | 将数值范围等分为 `range.length` 个区间，每段取一个值。 |
| `threshold` | 自行指定分界点。`domain` 严格递增，`range` 比 `domain` 多一个值。等于阈值时归入右侧区间。 |
| `ordinal` | 将字符串、有限数字或布尔值类别依次映射到 `range`。省略 `domain` 时按数据首次出现的顺序分配。 |

字段为空或无法映射时，优先使用通道的 `fallback`，其次使用 `scale.unknown`，都未配置时会报错。自动数值定义域需要至少一个有效数值。

例如把访问量分成三档。值等于 60 或 80 时会进入右侧区间。

```javascript
await map.updateLayer('visits', {
  fill: {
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

函数在计算图层样式时逐项读取数据并返回样式值。`properties` 来自 GeoJSON 属性，`index` 是当前输入中的从零开始的索引。返回值必须符合字段类型，例如 `radius` 返回 CSS 像素半径，`fill` 返回颜色。网格、蜂窝的填充函数读到的是 `count` 和 `weightSum` 等[单元格统计](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#grid)。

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
  fill: colorByVisits(60),
  radius: ({ properties }) => {
    const visits = visitCount(properties) ?? 0;
    return 4 + Math.max(0, Math.min(100, visits)) * 0.12;
  },
});
```

表格示例中的西湖有 82 次访问，显示为蓝色，半径约 13.8 像素。湖滨有 56 次访问，显示为浅蓝灰色，半径约 10.7 像素。

如果阈值来自筛选控件，在它变化时调用 [`updateLayer`](https://l7.antv.vision/zh/documentation/map/index.md#updatelayer) 重新计算颜色。半径映射会保留。

```javascript
await map.updateLayer('visits', { fill: colorByVisits(90) });
```

需要将图层存成 JSON 时，使用常量或字段映射。完整用法见[可序列化图层](https://l7.antv.vision/zh/documentation/advanced/layer-spec/index.md)。
