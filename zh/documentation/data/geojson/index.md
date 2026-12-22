# GeoJSON 与表格数据

在 L7 中加载 GeoJSON，将 CSV 或 JSON 表格转成点，复用 `DataTable`，并用 `map.setData()` 更新图层数据。

## API 列表

| API 或输入 | 用法 |
| --- | --- |
| [`addLayer({ data })`](#data) | 添加图层并指定数据。 |
| [`tableFromGeoJSON`](#tablefromgeojson) | 同步转换为可复用的 `DataTable`。 |
| [`setData`](#setdata) | 更换已添加图层的数据。 |

## 查看坐标和几何

内置地理视图使用 WGS84 十进制度，顺序为 `[经度, 纬度]`，例如 `[120.148, 30.249]`。叠加到 SDK 底图时，坐标基准要与服务商一致；在 `cartesian` 中使用局部 `[x, y]`。详见[底图](https://l7.antv.vision/zh/documentation/basemaps/index.md)。

每个要素的 `geometry` 描述位置和形状，`properties` 保存名称、类别、数量等业务字段。

| 几何类型 | 坐标形状 | 常用图层 |
| --- | --- | --- |
| `Point` | 一对坐标 | `point`、`icon`、`text`、聚合图层、`column`、`wind` |
| `MultiPoint` | 多对点坐标 | 与 `Point` 相同 |
| `LineString` | 一条路径，至少两个点 | `line`、`arc`、`trips` |
| `MultiLineString` | 多条路径 | `line`、`arc` |
| `Polygon` | 一个外环，可附带内环作为孔 | `polygon`、`mask` |
| `MultiPolygon` | 多个多边形 | `polygon`、`mask` |

用 `FeatureCollection` 传入数据。集合可以为空；非空时只使用点、线、面中的一类。同类的单几何和多几何可以混用，例如 `Point` 与 `MultiPoint`、`LineString` 与 `MultiLineString`、`Polygon` 与 `MultiPolygon`，不需要手动转换。`MultiPoint` 的每个坐标会展开成一行，并继承原要素的 ID 和属性。线和面转换时保留行序及要素 ID。多边形环的首尾坐标应相同。

## 将表格行转成点

如果表格只有城市名或行政区划代码，可以先查[中国城市经纬度示例表](https://l7.antv.vision/zh/documentation/data/china-city-coordinates/index.md)补充坐标。

从 JSON 表格或 CSV 读取行数据后，把经纬度转成有限的数字，并将需要显示的字段放入 `properties`。下面的 `points` 可以直接替换[快速开始](https://l7.antv.vision/zh/documentation/quickstart/index.md)里的 `data`。

```javascript
const rows = [
  { lng: '120.148', lat: '30.249', name: '西湖', visits: 82 },
  { lng: '120.169', lat: '30.256', name: '湖滨', visits: 56 },
];

const points = {
  type: 'FeatureCollection',
  features: rows.map(({ lng, lat, name, visits }) => ({
    type: 'Feature',
    geometry: { type: 'Point', coordinates: [Number(lng), Number(lat)] },
    properties: { name, visits },
  })),
};
```

现在可以用 `radius: { field: 'visits' }` 读取数值，或用[样式映射](https://l7.antv.vision/zh/documentation/layers/style/index.md)把访问量映射到合适的像素范围。

## 从文件读取和更新

### `data`

支持 GeoJSON 的图层使用 `DataInput`。示例中的 `map` 来自[快速开始](https://l7.antv.vision/zh/documentation/quickstart/index.md)，`points` 来自上面的表格转换。

| 输入 | 用法 |
| --- | --- |
| `FeatureCollection` | 直接传入集合，允许 `features: []`。 |
| `string` | 可在浏览器访问的 GeoJSON URL。 |
| `Uint8Array` | UTF-8 编码的 GeoJSON。 |
| `DataTable` | 转换后的列存表，可供多个图层复用。 |

将 GeoJSON 文件放到应用的静态资源目录后，直接传文件地址。

```javascript
await map.addLayer({ id: 'from-url', type: 'point', data: '/places.geojson' });
```

已有集合或字节数据时，分别传对象或 `Uint8Array`。

```javascript
await map.addLayer({ id: 'from-object', type: 'point', data: points });
const bytes = new TextEncoder().encode(JSON.stringify(points));
await map.addLayer({ id: 'from-bytes', type: 'point', data: bytes });
```

### `tableFromGeoJSON`

`tableFromGeoJSON(collection: FeatureCollection): DataTable` 同步转换 GeoJSON。`length` 是行数，`arrow` 是 Apache Arrow 表，`geometryColumn` 是几何列名。空集合返回零行的表，不含 `geometryColumn`。接受同类几何的图层可复用结果。

```javascript
import { tableFromGeoJSON } from '@antv/l7';

const table = tableFromGeoJSON(points);
await map.addLayer({ id: 'from-table', type: 'point', data: table });
```

### `setData`

[`map.setData(id, data)`](https://l7.antv.vision/zh/documentation/map/index.md#setdata) 替换配置式图层的数据。筛选结果为空也可直接传入：它会清除旧要素，保留图层配置。下面以快速开始中的 `places` 图层为例。

```javascript
const filtered = { ...points, features: points.features.filter(f => f.properties.visits >= 60) };
await map.setData('places', filtered);
```

更多输入见[数据格式](https://l7.antv.vision/zh/documentation/data/index.md)，完整转换流程见 [GeoJSON 转 GeoArrow 示例](https://l7.antv.vision/zh/examples/geoarrow/index.md)。
