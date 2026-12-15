# 图层配置

每个 `type` 对应一个 `*LayerConfig`。本页以 [`map.addLayer`](/api/layers/#addlayer) 为入口，按类型列出输入、选项和最简用法。

## 公用选项

`id` 和 `type` 必填。`opacity` 范围为 0 到 1，默认 1。`visible` 默认 `true`。`zIndex`、`minVisibleZoom`、`maxVisibleZoom` 见[显示选项](/api/layers/#layerdisplayoptions)。支持拾取的图层接受 `pickable`、`onClick` 和 `onHover`。支持映射的样式字段见[数据驱动选项](/api/layers/#accessorvalue)。

示例复用[快速开始](/documentation/quickstart/)中的 `map`。使用 `/example-data/` 的示例时，将[数据文件](/examples/)放进应用的静态资源目录，并将相机移到数据范围内。瓦片模板换成应用自己的服务。

| 分类 | `type` |
| --- | --- |
| 点线面与标注 | [`point`](#point), [`line`](#line), [`arc`](#arc), [`polygon`](#polygon), [`icon`](#icon), [`text`](#text), [`mask`](#mask) |
| 空间聚合 | [`heatmap`](#heatmap), [`grid`](#grid), [`hexagon`](#hexagon), [`cluster`](#cluster) |
| 影像与瓦片 | [`bitmap`](#bitmap), [`raster-tile`](#raster-tile), [`mvt`](#mvt), [`cog`](#cog) |
| 三维图层 | [`column`](#column), [`terrain`](#terrain), [`terrain-tile`](#terrain-tile), [`model`](#model), [`point-cloud`](#point-cloud) |
| 轨迹与风场 | [`trips`](#trips), [`wind`](#wind) |

## 点线面与标注

参见[点线面与标注指南](/documentation/layers/vector/)。

### `point`

`PointLayerConfig`

| 字段 | 类型约束与默认值 |
| --- | --- |
| `data` | 必填。`Point` 的 `DataInput`。GeoJSON 点坐标可带第三项高度，地理视图中单位为米，省略时为 0。 |
| `shape` | `circle`（默认）、`square` 或 `diamond`。 |
| `radius` | 半径，CSS 像素。默认 5。 |
| `fill` | 填充色，默认 `#3873d9`。 |
| `strokeWidth` | 向内绘制的描边宽度，单位为 CSS 像素，默认 0。 |
| `stroke` | 描边颜色，默认黑色。 |
| `glow` | 可选外发光，见[外发光](#外发光)。 |
| `pulse` | 可选 `{ duration: number, radiusScale?: number }`。每轮从 `radius` 扩张并淡出，`duration` 为周期毫秒数，最大半径为 `radius × radiusScale`（默认 2 倍）。 |

```typescript
await map.addLayer({
  id: 'point-example',
  type: 'point',
  data: '/example-data/cities.geojson',
  radius: 6,
});
```

### `line`

`LineLayerConfig`

| 字段 | 类型约束与默认值 |
| --- | --- |
| `data` | 必填。`LineString` 或 `MultiLineString`。GeoJSON 路径顶点可带第三项高度，地理视图中单位为米，省略时为 0。 |
| `strokeWidth` | 线宽，CSS 像素。默认 1。 |
| `stroke` | 线色，默认 `#1890ff`。 |
| `strokeEnd` | 可选终点色。从 `stroke` 按每条子路径的累计 3D 长度插值，沿用线色的外发光也会渐变。支持常量、字段映射或函数。 |
| `strokeDasharray` | 支持常量或逐要素设置虚线 `[线段长度, 间隔长度]`，单位为 CSS 像素，两个值都须为正有限值。设为 `null` 或省略时绘制实线。 |
| `strokeAnimation` | 可选 `{ duration: number, delay?: number }`。光带沿路径循环移动，周期和起播延迟均为毫秒。 |
| `elevationScale`、`transitions.elevationScale` | 同 [`column`](#column)，倍率作用于路径顶点的高度。 |
| `glow` | 可选外发光，见[外发光](#外发光)。 |
| `strokeLinecap` | 路径端点样式，可选 `butt`（默认）、`square` 或 `round`。 |
| `strokeLinejoin` | 路径折角样式，可选 `miter`（默认，有长度限制）、`bevel` 或 `round`。 |

虚线在同一路径的折点处延续，`MultiLineString` 中的每条路径独立起算。端帽应用于路径端点。拾取虚线时，仅绘制的线段可以命中。

```typescript
await map.addLayer({
  id: 'line-example',
  type: 'line',
  data: '/example-data/rivers.geojson',
  strokeWidth: 2,
  strokeDasharray: [5, 5],
});
```

### `arc`

`ArcLayerConfig`

| 字段 | 类型约束与默认值 |
| --- | --- |
| `data` | 必填。`LineString` 或 `MultiLineString`，相邻点通过大圆路径连接。坐标第三项是端点高度，单位为米，省略时为 0。 |
| `arcHeight` | 每对相邻坐标之间的弧线中点相对端点高度基线的抬升量，单位为米，默认 0。 |
| `arcHeightScale` | 与 deck.gl `getHeight` 的大圆模式一致的相对弧高系数。支持非负数、字段或函数。设置后优先于 `arcHeight`，设为 0 时按两端高度线性过渡。 |
| `elevationScale`、`transitions.elevationScale` | 同 [`column`](#column)，倍率作用于端点和弧身高度。 |
| `strokeWidth` | 同 [`line`](#line)，默认 1 CSS 像素。 |
| `stroke` | 同 [`line`](#line)，默认 `#1890ff`。 |
| `strokeEnd` | 同 [`line`](#line)。 |
| `strokeDasharray` | 同 [`line`](#line)，默认实线。 |
| `strokeAnimation` | 同 [`line`](#line)。 |
| `glow` | 可选外发光，见[外发光](#外发光)。 |
| `strokeLinecap`、`strokeLinejoin` | 同 [`line`](#line)。 |

在 Mercator 中，可倾斜相机查看弧高。在 Globe 中，弧线沿径向抬高。

两端等高时，`arcHeightScale: 1` 的中点抬升量为大圆距离的一半。两种弧高模式都支持 Mercator 和独立 Globe。

```typescript
await map.addLayer({
  id: 'arc-example',
  type: 'arc',
  arcHeightScale: 0.5,
  data: { type: 'FeatureCollection', features: [{ geometry: { type: 'LineString', coordinates: [[120.15, 30.25], [139.69, 35.69]] } }] },
});
```

### 外发光

点、线和弧线图层在 2D 和 Globe 中都可以使用 `glow: { radius: 6, color: '#ffb45a', opacity: 0.6 }`。半径是从点或线条的边缘向外延伸的 CSS 像素距离，支持常量、字段映射或函数。半径为 0 时关闭对应要素的发光。颜色默认沿用点的填色或线的描边色。发光透明度默认从 0.5 渐变到 0，拾取沿用原有点线几何。

### `polygon`

`PolygonLayerConfig`

| 字段 | 类型约束与默认值 |
| --- | --- |
| `data` | 必填。`Polygon` 或 `MultiPolygon`。 |
| `fill` | 填充色，默认 `#1890ff`。 |
| `strokeWidth`、`stroke` | 平面多边形及其孔洞的描边宽度和颜色，默认 0 CSS 像素和黑色。 |
| `fillPatternUrl`、`fillPatternSize` | 平面多边形的图案 URL 与重复尺寸 `[宽, 高]`，单位为 CSS 像素。默认采用图案的原始尺寸。图案在屏幕空间重复，可通过 `fill` 着色。 |
| `elevation` | 顶面高程，单位为米，默认 0。底面固定在 `Z=0`。 |
| `extruded` | 是否绘制顶面与侧墙。提供 `elevation` 时默认开启。 |

挤出面的拾取覆盖顶面和侧墙。Globe 中跨日期变更线的面沿短经度方向连接，孔洞与外环一起展开。

```typescript
await map.addLayer({
  id: 'polygon-example',
  type: 'polygon',
  data: '/example-data/countries.geojson',
  fill: '#65a98d',
});
```

### `icon`

`IconLayerConfig`

| 字段 | 类型约束与默认值 |
| --- | --- |
| `data` | 必填。`Point`。 |
| `iconUrl` | 单图标 URL，与 `iconAtlasUrl` 二选一。 |
| `iconAtlasUrl` | 雪碧图 URL，需配合非空 `iconMapping`。 |
| `iconMapping` | 每项含 `x`、`y`、`width`、`height`，可选 `anchorX`、`anchorY`，单位为像素。 |
| `iconKey` | 选择映射键，默认使用第一项。 |
| `height` | 图标显示高度，默认 16 CSS 像素。 |
| `tint` | 乘色，默认白色。 |
| `anchor` | 归一化 `[x, y]` 锚点，从左上角 `[0, 0]` 到右下角 `[1, 1]`。默认使用图集锚点，单张图片默认居中。 |
| `offset` | `[x, y]` 偏移量，单位为 CSS 像素，向右和向下为正，默认 `[0, 0]`。 |
| `rotation` | 围绕锚点顺时针旋转的角度，单位为度，默认 0。 |
| `collision` | 隐藏同图层中相互重叠的图标，默认 `false`。 |
| `collisionGroup` | 与同名组的图标和文字共享避让空间，设置后启用避让。 |
| `collisionPriority` | 数值越大越优先，默认 0。同优先级按图层及数据顺序放置。 |

```typescript
await map.addLayer({
  id: 'icon-example',
  type: 'icon',
  data: '/example-data/airports.geojson',
  iconUrl: '/example-data/airport-icon.png',
});
```

### `text`

`TextLayerConfig`

| 字段 | 类型约束与默认值 |
| --- | --- |
| `data` | 必填。点标注使用 `Point` 或 `MultiPoint`，沿线标注使用 `LineString` 或 `MultiLineString`。 |
| `placement` | `point`（默认）或 `line`。沿线文字放在最长的可见路径段上，长度不足时隐藏。 |
| `text` | 必填，返回标签字符串。 |
| `fontSize` | 字号，默认 14 CSS 像素。 |
| `fontFamily` | 字体族，默认 `sans-serif`。 |
| `fontWeight` | 字重，默认 `normal`。 |
| `fill` | 文字颜色，默认 `#333333`。 |
| `haloColor` | 描边颜色，默认透明。 |
| `background` | 可选点标注背景，支持 `color`、`padding`（[水平, 垂直]）、`borderRadius`、`borderColor`、`borderWidth`。尺寸单位为 CSS 像素，背景范围参与避让和拾取。 |
| `anchor` | 文字的归一化 `[x, y]` 锚点。`[0, 0]` 将左上角对齐到点，默认 `[0.5, 0.5]` 居中。 |
| `offset` | `[x, y]` 偏移量，单位为 CSS 像素，向右和向下为正，默认 `[0, 0]`。 |
| `collision` | 同一图层内隐藏相互重叠的文字，默认 `false`。 |
| `wrapWidth`、`lineHeight` | 点标注保留手动换行。指定 CSS 像素最大宽度可自动折行，基线间距默认为字号的 1.2 倍。 |
| `anchorCandidates` | 点标注的其他归一化锚点，主锚点发生碰撞时按顺序尝试。设置后启用避让。 |
| `collisionGroup` | 与同名组的图标和文字共享避让空间，设置后启用避让。 |
| `collisionPriority` | 开启避让时优先保留数值较大的文字，默认 `0`。同优先级按数据顺序。 |

同一避让组内具有相同 GeoJSON 要素 ID 和点坐标的符号会一起参与放置，使用组内这些符号的最高优先级。参见[机场图标与代码](/zh/examples/icon-text-airports/)。

沿线模式将文字作为单行放在路径中央。锚点的纵向值决定基线与路径的对齐方式，偏移按路径的局部方向计算。

```typescript
await map.addLayer({
  id: 'text-example',
  type: 'text',
  data: '/example-data/cities.geojson',
  text: { field: 'name' },
});
```

### `mask`

`MaskLayerConfig`

| 字段 | 类型约束与默认值 |
| --- | --- |
| `data` | 必填。`Polygon` 或 `MultiPolygon`。 |
| `targetLayerIds` | 要裁剪的图层 ID 数组。省略时在区域外绘制暗幕。 |
| `clipMode` | 保留 `inside`（默认）或 `outside`。 |
| `overlayColor` | 暗幕颜色，默认 `#00000080`。 |

```typescript
await map.addLayer({
  id: 'mask-example',
  type: 'mask',
  data: '/example-data/countries.geojson',
});
```

## 空间聚合

参见[空间聚合指南](/documentation/layers/aggregation/)。

### `heatmap`

`HeatmapLayerConfig`

| 字段 | 类型约束与默认值 |
| --- | --- |
| `data` | 必填。`Point`。 |
| `radiusPixels` | 热力点半径，默认 30 CSS 像素。 |
| `intensity` | 密度强度，默认 0.05。 |
| `weight` | 点权重，默认 1。 |
| `colorRamp` | 由低到高的颜色数组，默认从透明过渡到蓝、青、绿、黄、红。 |

```typescript
await map.addLayer({
  id: 'heatmap-example',
  type: 'heatmap',
  data: '/example-data/cities.geojson',
  radiusPixels: 25,
});
```

### `grid`

`GridLayerConfig`

| 字段 | 类型约束与默认值 |
| --- | --- |
| `data` | 必填。`Point`。 |
| `cellSizeMeters` | 墨卡托米制边长，默认 50000。 |
| `weight` | 原始点权重，默认 1。 |
| `fill` | 按单元格 `count`、`weightSum` 取色，默认 `#1890ff`。 |

```typescript
await map.addLayer({
  id: 'grid-example',
  type: 'grid',
  data: '/example-data/cities.geojson',
  cellSizeMeters: 100000,
});
```

### `hexagon`

`HexagonLayerConfig`

| 字段 | 类型约束与默认值 |
| --- | --- |
| `data` | 必填。`Point`。 |
| `radiusMeters` | 墨卡托米制外接圆半径，默认 50000。 |
| `weight` | 同 [`grid`](#grid)，默认 1。 |
| `fill` | 同 [`grid`](#grid)，默认 `#1890ff`。 |

```typescript
await map.addLayer({
  id: 'hexagon-example',
  type: 'hexagon',
  data: '/example-data/cities.geojson',
  radiusMeters: 100000,
});
```

### `cluster`

`ClusterLayerConfig`

| 字段 | 类型约束与默认值 |
| --- | --- |
| `data` | 必填。`Point`。 |
| `clusterRadiusPixels` | 基于 512 像素瓦片网格，默认 40。 |
| `minPoints` | 构成一个簇的最少点数，默认 2。 |
| `maxClusterZoom` | 聚类的最高级别，默认 16。 |
| `radius` | 点半径，默认 5 CSS 像素，可读取 `isCluster` 或 `pointCount`。 |
| `fill` | 填充色，默认 `#3873d9`，可读取同样的字段。 |

```typescript
await map.addLayer({
  id: 'cluster-example',
  type: 'cluster',
  data: '/example-data/cities.geojson',
  clusterRadiusPixels: 50,
});
```

## 影像与瓦片

参见[影像与瓦片指南](/documentation/layers/imagery/)。

### `bitmap`

`BitmapLayerConfig`

| 字段 | 类型约束与默认值 |
| --- | --- |
| `image` | 必填。图片 URL 或 data URL。 |
| `bounds` | 必填。`[西, 南, 东, 北]` 或具名四角 `topLeft`、`topRight`、`bottomRight`、`bottomLeft`。 |

```typescript
await map.addLayer({
  id: 'bitmap-example',
  type: 'bitmap',
  image: '/example-data/alps-relief.png',
  bounds: [6.6796875, 45.583289756, 7.03125, 46.073230625],
});
```

### `raster-tile`

`RasterTileLayerConfig`

| 字段 | 类型约束与默认值 |
| --- | --- |
| `data` | 必填。含 `{z}`、`{x}`、`{y}` 的 XYZ URL 模板或多模板数组。也可传入返回 `HTMLImageElement \| ImageBitmap \| null` 的加载函数。 |
| `minTileZoom` | 最低瓦片级别，默认 0。低于此级别时不加载。 |
| `maxTileZoom` | 最高瓦片级别，默认 20。地图继续放大时可显示该级别的瓦片。 |
| `maxCacheSize` | 缓存瓦片数，默认 128。 |

```typescript
await map.addLayer({
  id: 'raster-tile-example',
  type: 'raster-tile',
  data: '/tiles/{z}/{x}/{y}.png',
});
```

自定义栅格瓦片加载函数可以请求并解码图片。将取消信号传给 `fetch()`，瓦片缺失时返回 `null`，L7 会尝试使用已加载的父瓦片。

```typescript
await map.addLayer({
  id: 'custom-raster',
  type: 'raster-tile',
  async data({ z, x, y }, signal) {
    const response = await fetch(`/tiles/${z}/${x}/${y}.png`, { signal });
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(response.statusText);
    return createImageBitmap(await response.blob());
  },
});
```

### `mvt`

`MvtLayerConfig`

| 字段 | 类型约束与默认值 |
| --- | --- |
| `data` | 必填。XYZ PBF URL 模板。也可传入返回 `ArrayBuffer \| Uint8Array \| null` 的加载函数。 |
| `sourceLayer` | 源图层名称或数组，默认包含全部。 |
| `promoteId` | 稳定 ID 属性字段，或从源图层名到字段名的映射。默认使用瓦片要素 ID。 |
| `minTileZoom` | 最低瓦片级别，默认 0。 |
| `maxTileZoom` | 最高瓦片级别，默认 20。 |
| `maxCacheSize` | 缓存瓦片数，默认 64。 |
| `pointRadius` | 点半径，默认 3 CSS 像素。 |
| `pointFill` | 点颜色，默认 `#3873d9`。 |
| `lineStrokeWidth` | 线宽，默认 1 CSS 像素。 |
| `lineStroke` | 线色，默认 `#667788`。 |
| `polygonFill` | 面填充色，默认 `#6f8faf`。 |
| `polygonStroke`、`polygonStrokeWidth` | 面描边颜色与 CSS 像素宽度。配置宽度后绘制描边。 |

用 `PickInfo.featureId` 更新 MVT 要素状态。ID 由源图层名和原始 ID 组成，缺少稳定 ID 的要素仍可拾取。

```typescript
await map.addLayer({
  id: 'mvt-example',
  type: 'mvt',
  data: '/tiles/{z}/{x}/{y}.pbf',
  sourceLayer: 'roads',
  lineStroke: '#45748b',
});
```

通过 `map.addLayer()` 传入自定义瓦片加载函数时，L7 会提供标准 XYZ 坐标和 `AbortSignal`。将信号传给网络请求。返回 `null` 表示瓦片缺失，L7 会缓存该结果，栅格瓦片会尝试使用已加载的父瓦片。通过 JSON `LayerSpec` 配置图层时，`data` 使用 URL 模板。

```typescript
await map.addLayer({
  id: 'roads',
  type: 'mvt',
  async data({ z, x, y }, signal) {
    const response = await fetch(`/tiles?z=${z}&x=${x}&y=${y}`, { signal });
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(response.statusText);
    return response.arrayBuffer();
  },
});
```

### `cog`

`CogLayerConfig`

| 字段 | 类型约束与默认值 |
| --- | --- |
| `data` | 必填。WGS84 COG URL、`CogImageData` 或 `CogRasterData`。内存格式都带 `bounds`、`width`、`height`，分别提供 RGBA 字节 `pixels` 或 `bands`。 |
| `maxSize` | URL 解码尺寸的最长边，默认 2048 像素。 |
| `bounds` | 覆盖显示范围，顺序为 `[西, 南, 东, 北]`。 |
| `analysis` | 执行波段运算。参数和输出见 [`queryPixel`](#querypixel)。 |

```typescript
await map.addLayer({
  id: 'cog-example',
  type: 'cog',
  data: '/example-data/alps-relief.tif',
});
```

### `queryPixel`

`layer.queryPixel(coordinates: [number, number]): CogPixel | null`

`analysis` 可指定 `band` 或双波段运算 `add`、`subtract`、`multiply`、`divide`、`normalizedDifference`。`bands` 为从 0 开始的索引数组。`domain` 默认 `[-1, 1]`（归一化差值）或 `[0, 255]`（其他）。

用地图坐标查解码后的像元。返回从 0 开始的 `column`、`row` 和字节 `rgba`。开启分析时还返回原始 `bands` 与运算结果 `value`。范围外返回 `null`。无效像元的 `value` 为 `null`。

```typescript
const raster = await map.addLayer({
  id: 'ndvi',
  type: 'cog',
  data: '/example-data/landsat-8-vegetation.tif',
  analysis: { operation: 'normalizedDifference', bands: [2, 1] },
});
console.log(raster.queryPixel([130.565, 47.004])?.value);
```

## 三维图层

参见[三维图层指南](/documentation/layers/3d/)。

### `column`

`ColumnLayerConfig`

| 字段 | 类型约束与默认值 |
| --- | --- |
| `data` | 必填。`Point`。 |
| `shape` | `square`（默认）或 `cylinder`。 |
| `elevation` | 柱顶高程，默认 100 米。底面固定在 `Z=0`。 |
| `elevationScale` | 整层高度倍率，默认 1。 |
| `transitions.elevationScale` | 可选 `{ duration: number, from?: number }`。设置 `from` 时，首次绘制从该倍率过渡到 `elevationScale`。通过 `map.updateLayer` 修改倍率时，从当前画面中的倍率继续过渡。周期以毫秒计。 |
| `radius` | 方形底面从中心到边的距离，或圆形底面的半径，单位为米，默认 50 米。 |
| `fill` | 填充色，默认 `#1890ff`。 |

```typescript
await map.addLayer({
  id: 'column-example',
  type: 'column',
  data: '/example-data/cities.geojson',
  elevation: 5000,
  transitions: { elevationScale: { from: 0, duration: 1200 } },
  radius: 2500,
});
```

### `terrain`

`TerrainLayerConfig`

| 字段 | 类型约束与默认值 |
| --- | --- |
| `data` | 必填。WGS84 DEM COG URL 或含 `bounds`、`width`、`height`、米制 `elevations` 的 `TerrainData`。 |
| `elevationScale` | 高程倍率，默认 1。 |
| `maxSize` | COG 长边采样上限，默认 128。 |
| `image` | 贴图 URL 或含 `width`、`height`、RGBA `pixels` 的 `TerrainImageData`。 |
| `fill` | 无贴图时的颜色，默认 `#6c9f5d`。 |

```typescript
await map.addLayer({
  id: 'terrain-example',
  type: 'terrain',
  data: '/example-data/alps-dem.tif',
  image: '/example-data/alps-relief.png',
});
```

### `terrain-tile`

`TerrainTileLayerConfig` 在内置 Globe 和 Web Mercator 视图中渲染 XYZ 地形网格。

| 字段 | 类型约束与默认值 |
| --- | --- |
| `data` | 必填。含 `{z}`、`{x}`、`{y}` 的 Terrarium PNG URL 模板。 |
| `image` | 可选。同一 XYZ 网格的影像 URL 模板。 |
| `maxTileZoom` | 两个数据源共同支持的最高瓦片层级，默认 15。 |
| `elevationScale` | 高程倍率，默认 1。 |
| `fill` | 无影像时的颜色，默认 `#6c9f5d`。 |
| `depthWrite` | 默认 `true`。设为 `false` 时，后绘制的图层可叠加在地形上。 |
| `centerOnTerrain` | 默认 `false`。开启后用相机中心处已绘制地形的高程作为垂直基准。 |

添加图层后，调用 `layer.setElevationScale(scale)` 可直接调整地形倍率。设为 0 时保留平面影像。

`layer.queryElevation([longitude, latitude])` 查询当前已绘制网格的原始高程（米）。它不应用高程倍率或垂直基准，也不会发起瓦片请求。对应地形尚未绘制时返回 `null`。

### `model`

`ModelLayerConfig`

| 字段 | 类型约束与默认值 |
| --- | --- |
| `data` | 必填。glTF 或 GLB URL，或含 `primitives` 的 `ModelData`。每个网格含 `positions`，可选 `indices`、`color`。 |
| `coordinates` | 必填。`[经度, 纬度, 高度?]`，高度为米。 |
| `scale` | 默认每模型单位对应 1 米，可按 XYZ 指定。 |
| `rotation` | 模型 XYZ 轴的旋转度数，默认都为 0。 |
| `tint` | 乘色，默认白色。 |
| `animation` | 按名称循环播放 glTF 动画。 |

```typescript
await map.addLayer({
  id: 'model-example',
  type: 'model',
  data: '/example-data/airplane.glb',
  coordinates: [120.148, 30.249],
});
```

### `point-cloud`

`PointCloudLayerConfig`

| 字段 | 类型约束与默认值 |
| --- | --- |
| `data` | 必填。PLY、LAS、LAZ URL 或 `PointCloudData`。内存 `positions` 是东、北、上三轴米制坐标，`colors` 是可选的逐点 RGB 或 RGBA 字节。 |
| `coordinates` | 必填。局部原点的 `[经度, 纬度, 高度?]`。 |
| `pointDiameter` | 点直径，默认 2 CSS 像素。 |
| `fill` | 无逐点颜色时使用，默认 `#61dafb`。 |
| `lod` | 随视距减少绘制点数，默认 `false`。 |

```typescript
await map.addLayer({
  id: 'point-cloud-example',
  type: 'point-cloud',
  data: '/example-data/alps-cloud.ply',
  coordinates: [6.855, 45.828],
});
```

## 轨迹与风场

参见[轨迹与风场指南](/documentation/layers/animation/)。

### `trips`

`TripsLayerConfig`

| 字段 | 类型约束与默认值 |
| --- | --- |
| `data` | 必填。`LineString`。 |
| `timestamps` | 默认读取按时间递增的 `timestamps` 数组，每个坐标对应一个值。 |
| `strokeWidth` | 线宽，默认 2 CSS 像素。 |
| `stroke` | 线色，默认 `#47a3ff`。 |
| `trailDuration` | 尾迹长度，与时间戳同单位，默认总时长的 20%。 |
| `speed` | 每秒推进的时间单位，默认 1。 |
| `currentTime` | 固定在指定时间，省略时循环播放。 |

```typescript
await map.addLayer({
  id: 'trips-example',
  type: 'trips',
  data: '/example-data/nyc-trips.geojson',
  speed: 2,
});
```

### `wind`

`WindLayerConfig`

| 字段 | 类型约束与默认值 |
| --- | --- |
| `data` | 必填。经纬度网格 `Point` 样本。 |
| `u` | 东向风速，单位 m/s，默认读取 `u`。 |
| `v` | 北向风速，单位 m/s，默认读取 `v`。 |
| `strokeWidth` | 粒子宽度，默认 2 CSS 像素。 |
| `stroke` | 粒子颜色，默认 `#47a3ff`。 |
| `speedFactor` | 模拟时间倍率，默认 10000。 |
| `trailLengthPixels` | 粒子尾迹长度，默认 12 CSS 像素。 |
| `particleCount` | 粒子数量，默认 1200。 |

```typescript
await map.addLayer({
  id: 'wind-example',
  type: 'wind',
  data: '/example-data/wind-pacific.geojson',
  particleCount: 800,
});
```
