# GeoJSON 与表格数据

站点、道路和行政区一般用 GeoJSON 表示。每个要素的 `geometry` 描述位置和形状，`properties` 保存名称、类别、数量等业务字段。

## API 列表

| API 或输入 | 用法 |
| --- | --- |
| [`addLayer({ data })`](#data) | 添加图层并指定数据。 |
| [`tableFromGeoJSON`](#tablefromgeojson) | 同步转换为可复用的 `DataTable`。 |
| [`setData`](#setdata) | 更换已添加图层的数据。 |
| [`updateLayer`](#setdata) | 更新显隐等图层配置。 |

## 查看坐标和几何

地理坐标写成 `[经度, 纬度]`，采用 WGS84 的十进制度，例如 `[120.148, 30.249]`。用 `simple` 视图时，同一个数组表示 `[x, y]` 平面坐标。详见[内置视图](/documentation/basemaps/)。

| 几何类型 | 坐标形状 | 常用图层 |
| --- | --- | --- |
| `Point` | 一对坐标 | `point`、`icon`、`text`、聚合图层、`column`、`wind` |
| `LineString` | 一条路径，至少两个点 | `line`、`arc`、`trips` |
| `MultiLineString` | 多条路径 | `line`、`arc` |
| `Polygon` | 一个外环，可附带内环作为孔 | `polygon`、`mask` |
| `MultiPolygon` | 多个多边形 | `polygon`、`mask` |

以非空的 `FeatureCollection` 传入数据。同一个集合只使用一种几何类型。道路同时含 `LineString` 和 `MultiLineString` 时，可以把单条路径包成只有一条路径的 `MultiLineString`；`Polygon` 和 `MultiPolygon` 也能用相同方式统一。`MultiPoint` 可拆成多个 `Point`，为每个点保留需要的属性。多边形环的首尾坐标应相同。

## 将表格行转成点

从 JSON 表格或 CSV 读取行数据后，把经纬度转成有限的数字，并将需要显示的字段放入 `properties`。下面的 `points` 可以直接替换[快速开始](/documentation/quickstart/)里的 `data`。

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

现在可以用 `getRadius: { field: 'visits' }` 读取数值，或用[样式映射](/documentation/layers/style/)把访问量映射到合适的像素范围。

## 从文件读取和更新

### `data`

支持 GeoJSON 的图层使用 `DataInput`。示例中的 `map` 来自[快速开始](/documentation/quickstart/)，`points` 来自上面的表格转换。

| 输入 | 用法 |
| --- | --- |
| `FeatureCollection` | 直接传入非空集合。 |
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

[`tableFromGeoJSON(collection)`](/api/#tablefromgeojson) 同步返回 Apache Arrow 列存表。传给接受同类几何的多个图层，可复用转换结果。

```javascript
import { tableFromGeoJSON } from '@antv/l7';

const table = tableFromGeoJSON(points);
await map.addLayer({ id: 'from-table', type: 'point', data: table });
```

### `setData`

[`map.setData(id, data)`](/api/layers/#setdata) 替换已添加的配置式图层的数据。筛选结果为空时用 [`updateLayer`](/api/layers/#updatelayer) 隐藏图层，恢复数据时再显示。下面以快速开始中的 `places` 图层为例。

```javascript
const filtered = { ...points, features: points.features.filter(f => f.properties.visits >= 60) };
if (filtered.features.length) {
  await map.setData('places', filtered);
  await map.updateLayer('places', { visible: true });
} else {
  await map.updateLayer('places', { visible: false });
}
```

更多输入见[数据格式](/documentation/data/formats/)，完整转换流程见 [GeoJSON 转 GeoArrow 示例](/examples/geoarrow/)。
