# API 参考

L7 3.0 的公开 API 从 `@antv/l7` 导入。本节按用途列出常用入口及其 TypeScript 类型。

## 地图、图层与组件

| 用途 | 主要接口 | 参考 |
| --- | --- | --- |
| 创建地图及设置视角 | `Map`、`MapOptions`、`CameraState` | [Map](/api/map/) |
| 接入底图与扩展相机 | `MapInput`、`BasemapFactory`、`CameraProvider`、`tdtStyle` | [Map](/api/map/) |
| 添加图层与更新数据 | `Layer`、`LayerConfig`、`LayerUpdate`、`LayerDataInput` | [图层](/api/layers/) |
| 配置样式与拾取 | `AccessorValue`、`ChannelSpec`、`ScaleSpec`、`PickInfo` | [图层](/api/layers/) |
| 添加控件、弹窗和比例尺 | `ControlConfig`、`PopupConfig`、`ScaleConfig` | [组件](/api/components/) |

`version` 是当前库版本字符串。`LAYER_TYPES` 是支持的图层 `type` 列表，可用于生成图层选择菜单。

## 数据类型

```typescript
import { tableFromGeoJSON } from '@antv/l7';
import type { DataInput, DataTable, FeatureCollection } from '@antv/l7';

const geojson: FeatureCollection = {
  type: 'FeatureCollection',
  features: [{ type: 'Feature', geometry: { type: 'Point', coordinates: [120.148, 30.249] } }],
};
const table: DataTable = tableFromGeoJSON(geojson);
const input: DataInput = table;
```

| 接口 | 用途 |
| --- | --- |
| `FeatureCollection`、`Feature`、`Geometry` | L7 支持的 GeoJSON 集合、要素及几何类型。 |
| `DataInput` | GeoJSON 集合、GeoJSON URL、UTF-8 GeoJSON 字节数组或 `DataTable`。 |
| `DataTable` | 只读的 `arrow`、可选的 `geometryColumn` 和行数 `length`。 |
| `tableFromGeoJSON(collection): DataTable` | 同步将非空、同类几何的集合转成列存表。 |
| `LayerSpec`、`SerializableDataInput` | 用于保存 JSON 图层。支持的内容见[可序列化图层](/documentation/advanced/layer-spec/)。 |

完整的公开导出可在仓库的 [`src/index.ts`](https://github.com/antvis/L7/blob/v3/src/index.ts) 查看。初次接入建议先跑通[快速开始](/documentation/quickstart/)。
