# 空间分析算子 API

按算子查找 L7 空间分析 API 的配置、返回值和示例。将结果绘制到地图上的示例见[空间分析指南](https://l7.antv.vision/zh/documentation/analysis/index.md)。

## 调用算子

从 `@antv/l7/analysis` 导入算子。需要动态选择时，用 `analyze(spec: AnalysisSpec): Promise<AnalysisResult>`，并将 `spec.type` 设为对应的小节标题；直接调用算子时不用传 `type`。

数据集参数均为 `AnalysisInput`，即用 `{ data }` 包装 GeoJSON `FeatureCollection`、URL 或 UTF-8 `Uint8Array`。结果包含 `data`（输出要素集合）和 `summary`（含输出要素数 `count`）。下文的要素属性均位于 `data.features[i].properties`。

## 示例数据

下面的代码只负责准备模拟 GeoJSON，不执行分析。运行用到 `sites`、`road` 等变量的示例时，先把这段代码放在同一个 JavaScript 模块里，再接上你想试的算子片段。不需要创建地图，也不需要请求数据文件。

- `sites` 是带 `value` 属性的四个采样点，`centers` 是一个用于附近查询或估算的目标点。
- `west` 和 `east` 是两个部分重叠的矩形，`districts` 是包含这两个矩形的集合。
- `road` 是一条穿过这两个区域的线。

分析自己的数据时，直接用 `{ data: 你的GeoJSON }` 替换对应变量，无需这段准备代码。

```javascript
const input = (...features) => ({ data: { type: 'FeatureCollection', features } });
const point = (x, y, properties = {}) => ({
  type: 'Feature', geometry: { type: 'Point', coordinates: [x, y] }, properties,
});
const rectangle = (x0, x1, name) => ({
  type: 'Feature',
  geometry: {
    type: 'Polygon',
    coordinates: [[[x0, -0.001], [x1, -0.001], [x1, 0.003], [x0, 0.003], [x0, -0.001]]],
  },
  properties: { name, region: 'A' },
});
const sites = input(
  point(0, 0, { value: 10 }), point(0.002, 0, { value: 30 }),
  point(0, 0.002, { value: 10 }), point(0.002, 0.002, { value: 30 }),
);
const centers = input(point(0.0005, 0.0005));
const west = input(rectangle(-0.001, 0.0015, 'West'));
const east = input(rectangle(0.0005, 0.003, 'East'));
const districts = input(...west.data.features, ...east.data.features);
const road = input({
  type: 'Feature',
  geometry: { type: 'LineString', coordinates: [[-0.002, 0.001], [0.004, 0.001]] },
  properties: {},
});
```

## 测量与缓冲

坐标使用 WGS84，测量不计高度。距离以米为单位，面积以平方米为单位。

### `distance`

返回两点连线，距离写入要素的 `distance` 属性和 `summary.distance`。

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `from` | `[经度, 纬度, 高度?]` | - | 必填，起点。 |
| `to` | `[经度, 纬度, 高度?]` | - | 必填，终点。 |

```javascript
import { distance } from '@antv/l7/analysis';

console.log(await distance({ from: [0, 0], to: [0.002, 0] }));
```

### `length`

计算线长或面周长（含内环），写入 `length` 属性，总值为 `summary.length`。

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | 必填，线或面数据。 |

```javascript
import { length } from '@antv/l7/analysis';

console.log(await length({ source: road }));
```

### `area`

计算各面的面积，写入 `area` 属性，总值为 `summary.area`。

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | 必填，面数据。 |

```javascript
import { area } from '@antv/l7/analysis';

console.log(await area({ source: districts }));
```

### `buffer`

为每个要素生成缓冲区，省略空结果。

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | 必填，点、线或面数据。 |
| `distance` | `number` | - | 必填，有限距离（米）。负值可用于缩小面。 |

```javascript
import { buffer } from '@antv/l7/analysis';

console.log(await buffer({ source: sites, distance: 100 }));
```

## 空间查询与连接

### `filter-within`

保留至少落在一个面内的点，重叠区域内的点只返回一次。

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `points` | `AnalysisInput` | - | 必填，待筛选的点。 |
| `polygons` | `AnalysisInput` | - | 必填，用于筛选的面。 |
| `includeBoundary` | `boolean` | `true` | 是否保留边界上的点。 |

```javascript
import { filterWithin } from '@antv/l7/analysis';

console.log(await filterWithin({ points: sites, polygons: west }));
```

### `intersects`

为每个源要素添加布尔属性 `intersects`，表示是否接触或重叠任一目标。

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | 必填，待标记的要素。 |
| `target` | `AnalysisInput` | - | 必填，用于判断相交的要素。 |

```javascript
import { intersects } from '@antv/l7/analysis';

console.log(await intersects({ source: road, target: west }));
```

### `contains`

为每个源要素添加布尔属性 `contains`，表示是否包含至少一个完整的目标。

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | 必填，待标记的要素。 |
| `target` | `AnalysisInput` | - | 必填，用于判断是否被包含的要素。 |

```javascript
import { contains } from '@antv/l7/analysis';

console.log(await contains({ source: districts, target: sites }));
```

### `within`

为每个源要素添加布尔属性 `within`，表示是否位于至少一个目标内部。

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | 必填，待标记的要素。 |
| `target` | `AnalysisInput` | - | 必填，用于判断是否位于其内部的要素。 |

```javascript
import { within } from '@antv/l7/analysis';

console.log(await within({ source: sites, target: west }));
```

### `spatial-join`

在源要素上追加首个匹配目标的索引 `joinIndex` 和属性对象 `joined`，未匹配时均为 `null`。

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | 必填，保留的源要素。 |
| `target` | `AnalysisInput` | - | 必填，提供连接属性的目标要素。 |
| `predicate` | `'intersects' \| 'contains' \| 'within'` | `'intersects'` | 源与目标之间的匹配条件。 |

```javascript
import { spatialJoin } from '@antv/l7/analysis';

console.log(await spatialJoin({ source: sites, target: west, predicate: 'within' }));
```

### `nearest`

在源点上追加最近目标的索引 `nearestIndex` 和 `distance`（米）；没有目标时均为 `null`。

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | 必填，发起查询的点。 |
| `target` | `AnalysisInput` | - | 必填，待匹配的目标点。 |

```javascript
import { nearest } from '@antv/l7/analysis';

console.log(await nearest({ source: centers, target: sites }));
```

## 裁剪与叠加

### `clip`

按合并后的遮罩裁剪要素，保留源属性。

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | 必填，待裁剪的点、线或面。 |
| `mask` | `AnalysisInput` | - | 必填，作为遮罩的面。 |

```javascript
import { clip } from '@antv/l7/analysis';

console.log(await clip({ source: road, mask: west }));
```

### `intersection`

返回每对源面与目标面的重叠区域，附带 `sourceIndex`、`targetIndex` 和目标属性 `joined`。

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | 必填，源面数据。 |
| `target` | `AnalysisInput` | - | 必填，与源面求交的面数据。 |

```javascript
import { intersection } from '@antv/l7/analysis';

console.log(await intersection({ source: west, target: east }));
```

### `difference`

从每个源面扣除合并后的目标区域，省略空结果。

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | 必填，待扣除区域的源面。 |
| `target` | `AnalysisInput` | - | 必填，要扣除的面。 |

```javascript
import { difference } from '@antv/l7/analysis';

console.log(await difference({ source: west, target: east }));
```

### `union`

将所有输入面合并为一个面或多面要素，不保留源属性。

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | 必填，待合并的面。 |

```javascript
import { union } from '@antv/l7/analysis';

console.log(await union({ source: districts }));
```

### `dissolve`

合并同组的面，每组返回一个要素。指定分组字段时，只保留该属性。

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | 必填，待合并的面。 |
| `field` | `string` | - | 分组字段；省略时合并为一组。 |

```javascript
import { dissolve } from '@antv/l7/analysis';

console.log(await dissolve({ source: districts, field: 'region' }));
```

## 统计与聚类

`aggregates` 是 `Aggregate` 数组。用 `{ op: 'count', as: 'total' }` 统计要素数；指定 `field` 时，不计该属性为 `null` 或缺失的要素。`sum`、`mean`、`min`、`max` 都需指定 `field` 和输出字段名 `as`，并跳过非数值。空组的 `count`、`sum` 为 `0`，其余为 `null`。

### `summarize-within`

将点的统计值写入各面的属性，重叠面分别统计。

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `points` | `AnalysisInput` | - | 必填，待统计的点。 |
| `polygons` | `AnalysisInput` | - | 必填，统计区域。 |
| `aggregates` | `readonly Aggregate[]` | - | 必填，要计算的统计值。 |
| `includeBoundary` | `boolean` | `true` | 是否统计边界上的点。 |

```javascript
import { summarizeWithin } from '@antv/l7/analysis';

console.log(await summarizeWithin({
  points: sites, polygons: districts, aggregates: [{ op: 'count', as: 'total' }],
}));
```

### `summarize-nearby`

为各中心点统计半径内的点，包含边界上的点。

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | 必填，待统计的点。 |
| `around` | `AnalysisInput` | - | 必填，统计中心点。 |
| `distance` | `number` | - | 必填，非负有限半径（米）。 |
| `aggregates` | `readonly Aggregate[]` | - | 必填，要计算的统计值。 |

```javascript
import { summarizeNearby } from '@antv/l7/analysis';

console.log(await summarizeNearby({
  source: sites, around: centers, distance: 150,
  aggregates: [{ op: 'count', as: 'total' }],
}));
```

### `bin`

将点汇总到格网，返回有点落入的格网面、点数 `count` 及所配置的统计值。

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | 必填，待汇总的点。 |
| `size` | `number` | - | 必填，正值，表示方格边长或六边形外接圆半径，单位为 Web Mercator 投影米。 |
| `shape` | `'square' \| 'hexagon'` | `'square'` | 网格形状。 |
| `aggregates` | `readonly Aggregate[]` | `[]` | 点数以外的统计配置。 |

```javascript
import { bin } from '@antv/l7/analysis';

console.log(await bin({ source: sites, size: 200 }));
```

### `cluster`

为点标记 DBSCAN 聚类编号 `cluster` 和状态 `dbscan`。噪声点的编号为 `null`，簇数为 `summary.clusters`。

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | 必填，待聚类的点。 |
| `distance` | `number` | - | 必填，正邻域半径（米）。 |
| `minPoints` | `number` | `3` | 核心点邻域内的最少点数，取正整数。 |

```javascript
import { cluster } from '@antv/l7/analysis';

console.log(await cluster({ source: sites, distance: 320 }));
```

## 密度、插值与等值线

### `density`

在各目标点的 `density` 属性中写入点密度，单位为点数/平方千米。

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | 必填，待统计的点。 |
| `targets` | `AnalysisInput` | - | 必填，需要估算密度的位置。 |
| `radius` | `number` | - | 必填，正半径（米）。 |

```javascript
import { density } from '@antv/l7/analysis';

console.log(await density({ source: sites, targets: centers, radius: 200 }));
```

### `interpolate`

在目标点的 `field` 属性中写入反距离加权估计值；无数值样本时为 `null`。

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | 必填，样本点。 |
| `targets` | `AnalysisInput` | - | 必填，需要插值的位置。 |
| `field` | `string` | - | 必填，参与插值的样本数值字段。 |
| `power` | `number` | `2` | 正权重指数，越大越偏重近点。 |

```javascript
import { interpolate } from '@antv/l7/analysis';

console.log(await interpolate({ source: sites, targets: centers, field: 'value' }));
```

### `contour`

从点网格提取等值线，每条线的级别写入 `field` 属性。

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | 必填，至少 2 × 2 的完整等间距点网格。 |
| `field` | `string` | - | 必填，网格点上的数值字段。 |
| `levels` | `readonly number[]` | - | 必填，等值线级别，单位与 `field` 相同。 |

```javascript
import { contour } from '@antv/l7/analysis';

console.log(await contour({ source: sites, field: 'value', levels: [20] }));
```
