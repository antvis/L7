# API 参考

从 `@antv/l7` 导入公开 API。各条目包含签名、返回值和最小用法。

## 地图、图层与组件

| API | 参考 |
| --- | --- |
| `Map`、`MapOptions`、`MapInput`、`CameraProvider`、`tdtStyle` | [地图与相机](/api/map/) |
| `addLayer`、`getLayer`、`updateLayer`、`setData`、`removeLayer`、`pick` | [图层方法](/api/layers/) |
| `*LayerConfig` | [各类图层配置](/api/layer-types/) |
| `addComponent`、`getComponent`、`updateComponent`、`removeComponent` | [组件方法与配置](/api/components/) |
| `version`、`tableFromGeoJSON` | [版本](#version)与[数据转换](#tablefromgeojson) |

### `version`

`version: string`

读取当前加载的包版本，可随问题复现信息一同记录。

```typescript
import { version } from '@antv/l7';

console.log(version);
```

## 数据类型

### `tableFromGeoJSON`

`tableFromGeoJSON(collection: FeatureCollection): DataTable`

同步把 `FeatureCollection` 转成 Apache Arrow 列存表。非空集合只支持一种几何类型。`length` 为行数，`arrow` 是底层表，`geometryColumn` 为几何列名。空集合返回零行表，不设置 `geometryColumn`。可将同一张表传给多个兼容图层的 `data`。

```typescript
import { tableFromGeoJSON, type FeatureCollection } from '@antv/l7';

const collection: FeatureCollection = {
  type: 'FeatureCollection',
  features: [{ type: 'Feature', geometry: { type: 'Point', coordinates: [120.148, 30.249] } }],
};
const table = tableFromGeoJSON(collection);
console.log(table.length); // 1
```

### `DataInput`

`DataInput` 可传 GeoJSON 对象、GeoJSON URL、UTF-8 GeoJSON 的 `Uint8Array` 或 `DataTable`。`FeatureCollection` 的 `features` 是 `Feature` 数组。`Geometry` 支持 `Point`、`LineString`、`MultiLineString`、`Polygon` 和 `MultiPolygon`。各图层的输入约束见[图层配置](/api/layer-types/)。

```typescript
import type { DataInput } from '@antv/l7';

const data: DataInput = '/places.geojson';
```
