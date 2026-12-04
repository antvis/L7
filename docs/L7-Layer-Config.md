# L7 3.0 Layer 配置规范

本文档定义 L7 3.0 图层配置的 canonical API。命名优先参考 deck.gl，并针对 JSON、MCP、低代码与 AI 生成做了收敛：每个概念只有一种推荐写法，所有配置都有稳定 `id`，视觉通道既支持 deck.gl 风格 accessor，也支持无函数的声明式字段映射。

## 1. 两种配置边界

| 类型 | 用途 | 允许的数据 | 允许函数 |
| --- | --- | --- | --- |
| `LayerConfig` | TypeScript / JavaScript 运行时 | URL、GeoJSON、`Uint8Array`、`DataTable`、图层专用栅格对象 | 是，`get*` accessor 与事件回调均可 |
| `LayerSpec` | AI、JSON、MCP、持久化 | URL、JSON-safe GeoJSON / DEM / PointCloud 数据 | 否，只允许常量和 `ChannelSpec` |

配置式 API 的 `id` 必填且必须非空。`type` 只接受下表中的 canonical 值；旧值如 `scatter`、`fill`、`heat`、`image`、`raster` 不再进入 `LayerConfig`，避免模型或用户在多个别名之间摇摆。

运行时可读取 `LAYER_TYPES` 获取唯一类型清单，供表单、Schema 生成器或 AI tool definition 使用；`LayerType` 直接由该常量推导，避免运行时清单与 TypeScript 联合漂移。

```ts
import type { LayerSpec } from '@antv/l7';

const layer: LayerSpec = {
  id: 'city-population',
  type: 'point',
  data: './cities.geojson',
  pickable: true,
  getRadius: {
    field: 'population',
    scale: {
      type: 'sqrt',
      domain: [0, 30_000_000],
      range: [2, 24],
      clamp: true,
    },
    fallback: 2,
  },
  getFillColor: {
    field: 'region',
    scale: {
      type: 'ordinal',
      domain: ['east', 'west'],
      range: ['#1677ff', '#52c41a'],
      unknown: '#8c8c8c',
    },
  },
};

await map.addLayer(layer);
```

## 2. 通用配置

| 配置 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `id` | `string` | 配置式 API 必填 | 场景内唯一标识，用于查询、移除、事件关联和未来更新 |
| `type` | `LayerType` | 必填 | 图层判别字段，使用 canonical 名称 |
| `opacity` | `number` | `1` | 图层透明度，必须位于 `0-1` |
| `visible` | `boolean` | `true` | `false` 时跳过绘制和拾取 |
| `pickable` | `boolean` | `false` | 仅可拾取图层支持；运行时提供回调时会自动开启 |
| `onHover` | `(info \| null) => void` | — | 仅 `LayerConfig`；移出或图层被移除时收到 `null` |
| `onClick` | `(info) => void` | — | 仅 `LayerConfig` |

`map.addLayer()` 返回 `Promise<Layer>`，并按调用顺序串行构建。重复 `id`、数据解析失败或资源加载失败都会通过 Promise 抛给调用方。可通过 `map.getLayer(id)` 查询，通过 `map.removeLayer(id)` 销毁并移除。配置式图层可通过 `map.updateLayer(id, patch)` 或 `map.setData(id, data)` 更新；新实例构建成功后才在原顺序位置替换旧实例。

## 3. Canonical 图层表

| `type` | deck.gl 主要参考 | 数据 / 必填项 | 核心配置 | 拾取 |
| --- | --- | --- | --- | --- |
| `point` | `ScatterplotLayer` | `data`（Point） | `getRadius`、`getFillColor` | 支持 |
| `line` | `PathLayer` | `data`（LineString） | `getWidth`、`getColor` | 支持 |
| `arc` | `ArcLayer` | `data`（LineString） | `getWidth`、`getColor`；固定大圆插值 | 支持 |
| `polygon` | `PolygonLayer` / `SolidPolygonLayer` | `data`（Polygon） | `getFillColor`、`getElevation`、`extruded` | 支持 |
| `heatmap` | `HeatmapLayer` | `data`（Point） | `getWeight`、`radiusPixels`、`intensity`、`colorRange` | 不支持 |
| `wind` | `WindLayer` | `data`（规则 Point 网格，properties 含 m/s 单位的 `u` / `v`） | `getU`、`getV`、`getSize`、`getColor`、`speedFactor`、`trailLengthPixels`、`particleCount` | 不支持 |
| `grid` | `GridLayer` | `data`（Point） | `cellSizeMeters`、`getWeight`、`getFillColor` | 支持 |
| `hexagon` | `HexagonLayer` | `data`（Point） | `radiusMeters`、`getWeight`、`getFillColor` | 支持 |
| `cluster` | `GeoJsonLayer` + clustering | `data`（Point） | `clusterRadiusPixels`、`minPoints`、`maxZoom`、`getRadius`、`getFillColor` | 支持 |
| `bitmap` | `BitmapLayer` | `image`、`bounds` | `bounds: [west, south, east, north]` 或具名四角 | 不支持 |
| `icon` | `IconLayer` | `data`（Point）、`iconUrl`；或 `iconAtlas` + `iconMapping` | `getIcon`、`getSize`、`getColor` | 支持 |
| `text` | `TextLayer` | `data`（Point）、`getText` | `getSize`、`getColor`、`fontFamily`、`fontWeight`、`outlineColor` | 支持 |
| `mask` | `MaskExtension` | `data`（Polygon） | `color`；裁剪模式使用 `targetIds`、`clipMode` | 不支持 |
| `raster-tile` | `TileLayer` + `BitmapLayer` | `data`（XYZ URL 模板或模板数组） | `minZoom`、`maxZoom`、`maxCacheSize` | 不支持 |
| `mvt` | `MVTLayer` | `data`（XYZ PBF URL 模板） | `sourceLayer`、点/线/面样式通道、`maxCacheSize` | 支持 |
| `cog` | `BitmapLayer` + GeoTIFF | `data`（WGS84 COG URL 或已解码 RGBA 栅格） | `maxSize` | 不支持 |
| `trips` | `TripsLayer` | `data`（LineString）、`getTimestamps` | `getWidth`、`getColor`、`trailLength`、`speed`、`currentTime` | 支持 |
| `column` | `ColumnLayer` | `data`（Point） | `getElevation`、`getRadius`、`getFillColor`；高度/半宽为米 | 支持 |
| `terrain` | `TerrainLayer` | `data`（WGS84 DEM COG URL 或规则高程网格） | `image`、`elevationScale`、`maxSize`、`color` | 不支持 |
| `model` | `SimpleMeshLayer` / `ScenegraphLayer` | `data`（glTF/GLB URL 或运行时 `ModelData`）、`coordinates` | `scale`、`rotation`、`color`、`animation` | 不支持 |
| `point-cloud` | `PointCloudLayer` | `data`（`PointCloudData` 或 PLY/LAS/LAZ URL）、`coordinates` | `pointSize`、`color`、`lod` | 不支持 |

尺寸名称显式携带单位：`radiusPixels`、`cellSizeMeters`、`radiusMeters`、`clusterRadiusPixels`。Point 的 `getRadius`、Icon/Text 的 `getSize`、Line/Trips 的 `getWidth` 为 CSS 像素；Column 的 `getRadius` 和 `getElevation` 为米。

颜色接受 `#rgb`、`#rrggbb`、`#rrggbbaa`，或 `[r, g, b, a]` 的 `0-1` RGBA 元组。L7 当前不把任意 CSS 颜色名或 `rgb(...)` 字符串当作合法配置。

`WindLayer` v1 使用 CPU 粒子平流：输入必须是完整矩形 Point 网格，`u` 表示东向风速、`v` 表示北向风速，单位固定为 m/s。经纬网格可以非等间隔；图层按实际网格坐标做双线性采样，并使用 RK2 积分和局部球面米制换算。`speedFactor` 是模拟时间倍率，不改变风速单位。粒子进入缺失单元或离开数据边界时会重新播种；跨日界线网格暂不支持。

`MvtLayer` v1 使用 XYZ PBF 模板，将瓦片内容按点、线、面拆分后复用已有图层渲染；尚未加入 Worker 解码和 PMTiles。`CogLayer` v1 要求地理坐标为 WGS84，会选择接近 `maxSize` 的 overview 显示，尚未按当前视口切窗。

`TripsLayer` v1 仅支持 LineString，`getTimestamps` 返回值长度必须与路径点数一致，端点与转折使用内置的连续线样式。`ColumnLayer` v1 使用方柱。`TerrainLayer` v1 使用 DEM 网格和坡面阴影，可通过 `image` 传入 URL/data URL 或已解码 RGBA 像素进行影像贴地；多级地形瓦片和更复杂光照留待后续。

`ModelLayer` 支持 glTF 2.0/GLB URL/data URL，以及运行时直接传入三角网格 `ModelData`。glTF 模型由 luma.gl 场景图应用节点变换和材质，通过 `coordinates`、`scale`、`rotation` 锚定到地图。配置 `animation` 为 glTF 中的片段名即可循环播放，支持骨骼蒙皮。省略 `animation` 时显示静态姿态。JSON-safe `ModelLayerSpec` 的 `data` 仅接受字符串 URL。拾取留待后续。

`PointCloudLayer` 使用锚点附近的东、北、上 XYZ 米制坐标。内存数据提供 `positions` 与可选的逐点 RGB/RGBA 字节颜色；URL 支持 PLY、LAS 和 LAZ，浏览器中由 loaders.gl Worker 解析，并把文件水平包围盒中心与最低高程对齐到 `coordinates`。`lod: true` 启用固定 200 米空间分块，并根据投影比例和离屏距离选择简化点数。v1 不提供拾取、CRS 自动转换和网络分块流式加载。

## 4. Accessor 与声明式通道

所有 `get*` 视觉属性共用同一套形态：

| 形态 | 示例 | `LayerConfig` | `LayerSpec` |
| --- | --- | --- | --- |
| 常量 | `getRadius: 5` | ✅ | ✅ |
| 规范化常量 | `getRadius: { value: 5 }` | ✅ | ✅ |
| 运行时 accessor | `getRadius: (datum) => Number(datum.properties.value)` | ✅ | ❌ |
| 字段直取 | `getRadius: { field: 'value' }` | ✅ | ✅ |
| 字段 + scale | `getRadius: { field: 'value', scale: {...} }` | ✅ | ✅ |

`field` 默认从 `feature.properties` 读取，支持 `metrics.population` 点路径；`properties.metrics.population` 也可接受，但推荐省略 `properties.` 前缀。

```ts
type FieldChannel<T> = {
  field: string;
  scale?: ScaleSpec<T>;
  fallback?: T;
};
```

字段缺失、类型不合法或无法映射时，优先使用通道级 `fallback`，其次使用 `scale.unknown`；两者均未配置时抛出确定错误，不静默产生 `NaN` 或不可见图形。

聚合图层的 `getFillColor` 不读取原始点属性，而读取聚合后的 `{ count, weightSum }`。Cluster 的通道读取规范化属性：`isCluster`、`clusterId`、`pointCount`；叶子点保留原始 properties，并带 `isCluster: false`。

## 5. Scale 规范

| `type` | `domain` | `range` | 行为 |
| --- | --- | --- | --- |
| `identity`（默认） | 不允许 | 不允许 | 直接返回字段值 |
| `linear` | 两个有限数字；可省略后从数据推断 | 非空 | 连续线性插值 |
| `log` | 两个大于 0 的数字；可省略 | 非空 | 对数插值；非正值走 fallback/unknown |
| `sqrt` | 两个有限数字；可省略 | 非空 | 保留符号的平方根插值 |
| `quantize` | 两个有限数字；可省略 | 非空离散数组 | 把连续区间均分为离散桶 |
| `threshold` | 严格递增数字数组 | 长度必须为 `domain.length + 1` | 按阈值分桶 |
| `ordinal` | 字符串/数字数组；可省略后按出现顺序推断 | 非空离散数组 | 类别按下标映射，range 可循环 |

连续比例尺默认允许 domain 外推；设置 `clamp: true` 后截断到 domain。多值连续 `range` 会在归一化区间上等距插值。数字与颜色支持连续插值，其他值在相邻区间中择一。

为了避免 AI 生成“看似有效、实际被忽略”的配置，`identity` 携带 `domain` 或 `range` 会直接报错；连续比例尺的显式 `domain` 必须恰好为两个有限数字。

## 6. 迁移表

| 旧配置 | Canonical 配置 |
| --- | --- |
| `type: 'scatter'` | `type: 'point'` |
| `type: 'fill'` | `type: 'polygon'` |
| `type: 'heat'` | `type: 'heatmap'` |
| `type: 'image'` | `type: 'bitmap'` |
| `type: 'raster'` | `type: 'raster-tile'` |
| `size` | `getRadius` / `getSize`（按图层语义） |
| `color` | `getFillColor` / `getColor` |
| `weight` | `getWeight` |
| `radius` | `radiusPixels` / `radiusMeters` / `clusterRadiusPixels` |
| `cellSize` | `cellSizeMeters` |
| `ramp` | `colorRange` |
| `url` + `coordinates` | `image` + `bounds` |
| `tiles` + `cacheSize` | `data` + `maxCacheSize` |

类式 API 的类名与配置 `type` 一一对应，例如 `ArcLayer`、`WindLayer`、`MvtLayer`、`CogLayer`、`TripsLayer`、`ColumnLayer`、`TerrainLayer`、`ModelLayer`、`PointCloudLayer`。配置式 API 只使用 canonical `type`。
