# GeoJSON 与表格数据

站点、道路和行政区一般用 GeoJSON 表示。每个要素的 `geometry` 描述位置和形状，`properties` 保存名称、类别、数量等业务字段。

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

支持 GeoJSON 的图层，其 `data` 可以是 `FeatureCollection`、浏览器可访问的 GeoJSON URL、内容为 UTF-8 GeoJSON 的 `Uint8Array`，或 L7 的 `DataTable`。例如把文件放在 Vite 项目的 `public/places.geojson` 后，使用 `data: '/places.geojson'`。

用 `tableFromGeoJSON(points)` 可以提前把集合转成基于 Apache Arrow 的 `DataTable`，供多个图层复用。替换现有点图层的数据，用 `await map.setData('places', points)`。如果筛选结果为空，可将图层设为 `visible: false`，等下一批非空数据到达再显示。

处理很大的数据集、照片或三维文件时，参见[数据格式](/documentation/data/formats/)。

可在[GeoJSON 转 GeoArrow 示例](/examples/geoarrow/)查看同一张表如何用于数据驱动的点样式。
