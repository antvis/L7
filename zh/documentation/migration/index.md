# 从 L7 2.x 迁移

3.0 使用 `Map` 管理视角、图层和组件。建议先用一份小数据迁移点或面图层，跑通渲染和交互，再逐一接回其他能力。

## 常见写法对照

| 2.x | 3.0 |
| --- | --- |
| `new Scene({ id, map })` | `new Map({ container, map })`，参见[快速开始](https://l7.antv.vision/zh/documentation/quickstart/index.md)。 |
| `scene.on('loaded', callback)` | 等待 `map.ready` 再操作相机。`map.addLayer` 和 `map.addComponent` 会等待地图初始化。 |
| `new PointLayer().source(...).shape(...).size(...).color(...)` | `await map.addLayer({ id, type: 'point', data, radius, fill })`。不同几何和样式看[图层总览](https://l7.antv.vision/zh/documentation/layers/index.md)。 |
| 用 `source(data, { cluster: true })` 开启点聚合，按 `point_count` 映射样式 | 使用 [`type: 'cluster'` 图层](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#cluster)，不能在 `type: 'point'` 上通过 `cluster: true` 开启聚合。用 `pointCount` 映射 `radius` 或 `fill`；未聚合的单点不会生成该字段，需要设置 `fallback`，例如 `radius: { field: 'pointCount', fallback: 5 }`。 |
| `source(data, { parser: ... })` | 按[数据指南](https://l7.antv.vision/zh/documentation/data/geojson/index.md)先准备输入。CSV 和普通 JSON 行可先转换为 GeoJSON。 |
| `layer.setData(...)`、`layer.hide()`、`layer.show()` | 配置式图层通过 ID 调用 `map.setData(id, data)` 或 `map.updateLayer(id, { visible })`。 |
| `layer.on('click', handler)` | 用 `onClick` 和 `onHover` 配置[拾取交互](https://l7.antv.vision/zh/documentation/advanced/picking/index.md)。 |
| 底图适配类 | 按[底图服务](https://l7.antv.vision/zh/documentation/basemaps/index.md)传入原 SDK 实例或创建实例的工厂。 |
| `scene.addPopup(...)`、`scene.addControl(...)` | 使用 `map.addComponent`，参见[地图组件](https://l7.antv.vision/zh/documentation/components/index.md)。 |
| `scene.addMarker(...)`、`marker.setLnglat(...)` | 添加 `type: 'marker'` 组件，用 `map.updateComponent` 更新 `coordinates`。参见 [Marker 配置](https://l7.antv.vision/zh/documentation/components/configuration/index.md#marker)。 |

下面是在 3.0 中创建地图和添加散点的最小写法，`points` 为非空的 GeoJSON 点集合。

```javascript
import { Map } from '@antv/l7';

const map = new Map({ container: 'map' });
await map.addLayer({ id: 'places', type: 'point', data: points, radius: 5 });
```

## 上线前核对

先核对容器尺寸和坐标基准，再比较图层颜色、大小及透明度。用 `zIndex` 控制图层叠放，同值时按添加顺序。框架组件卸载时调用 `map.destroy()`。使用外部底图 SDK 时，按应用的生命周期处理底图实例。

迁移前对照 [Map API 速查](https://l7.antv.vision/zh/documentation/map/index.md#api-%E9%80%9F%E6%9F%A5)、[图层配置](https://l7.antv.vision/zh/documentation/layers/configuration/index.md)和[组件配置](https://l7.antv.vision/zh/documentation/components/configuration/index.md)，核对项目所用的方法和配置。
