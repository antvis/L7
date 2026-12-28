# 图层配置

查阅点、线、面、标注、瓦片、地形等 L7 图层的 `map.addLayer` 数据输入、样式配置、默认值和示例。

选型见[图层总览](https://l7.antv.vision/zh/documentation/layers/index.md#%E9%80%89%E6%8B%A9%E5%9B%BE%E5%B1%82)，案例沿用[快速开始](https://l7.antv.vision/zh/documentation/quickstart/index.md)中的 `map`。

<span id="accessorvalue"></span> 表格中标为 `AccessorValue<T>` 的字段可接受 `T` 类型的常量、常量通道 `{ value: T }`、`({ properties, index }) => value` 函数，或字段通道 `{ field, scale?, fallback? }`。通道不能同时包含 `value` 和 `field`。常量和字段通道的值符合 JSON 格式时可序列化。比例尺选型见[数据驱动样式](https://l7.antv.vision/zh/documentation/layers/style/index.md)。

<span id="colorvalue"></span> `ColorValue` 支持两种写法：十六进制字符串 `#rgb`、`#rrggbb`、`#rrggbbaa`（如 `'#1890ff80'`，末两位是不透明度）；或 `[r, g, b, a]` 元组（如 `[0, 0.5, 1, 0.5]`，四个通道都取 `0` 到 `1`）。不支持颜色名称或 `rgb()`、`rgba()` 字符串，传入会抛错；需要透明时用 `'#00000000'` 或 `[0, 0, 0, 0]`。

## `point`

将位置绘制为屏幕尺寸固定的圆形、方形或菱形标记。

**最简案例**

```typescript
await map.addLayer({
  id: 'point-example',
  type: 'point',
  data: {
    type: 'FeatureCollection',
    features: [{ type: 'Feature', geometry: { type: 'Point', coordinates: [120.151, 30.248] } }],
  },
});
```

**配置** · `PointLayerConfig`

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `id` | `string` | - | 必填，同一地图内图层 ID 唯一。 |
| `type` | `'point'` | - | 必填。选择此图层类型。 |
| `data` | `DataInput` | - | 必填。`Point` 的 `DataInput`。GeoJSON 点坐标可带第三项高度，地理视图中单位为米，省略时为 0。 |
| `shape` | `'circle' \| 'square' \| 'diamond'` | `circle` | 标记的形状。 |
| `radius` | `AccessorValue<number>` | `5` | 半径，CSS 像素。 |
| `fill` | `AccessorValue<ColorValue>` | `#1890ff` | 填充色。 |
| `strokeWidth` | `AccessorValue<number>` | `0` | 描边宽度，单位为 CSS 像素。以点的边界为中心线，向内外各绘制一半。 |
| `stroke` | `AccessorValue<ColorValue>` | `#000000` | 描边颜色。 |
| `glow` | `GlowStyle` | 关闭 | 可选外发光，见[外发光](#外发光)。 |
| `pulse` | `{ duration: number; radiusScale?: number }` | - | 可选 `{ duration: number, radiusScale?: number }`。每轮从 `radius` 扩张并淡出，`duration` 为周期毫秒数，最大半径为 `radius × radiusScale`（默认 2 倍）。 |
| `visible` | `boolean` | `true` | 隐藏图层不参与渲染和拾取。 |
| `opacity` | `number` | `1` | 透明度，取值 `0` 到 `1`。 |
| `zIndex` | `number` | `0` | 越大越靠上。同值时后添加的图层靠上。 |
| `minVisibleZoom` | `number` | 无下限 | 最低可见缩放级别，包含端点。 |
| `maxVisibleZoom` | `number` | 无上限 | 最高可见缩放级别，包含端点。 |
| `pickable` | `boolean` | 有图层回调时为 `true`，否则为 `false` | 是否允许拾取要素。 |
| `onClick` | `(info: PickInfo) => void` | - | 点击命中要素时调用。 |
| `onHover` | `(info: PickInfo \| null) => void` | - | 接收悬停命中结果；指针移出要素时收到 `null`。 |
| `featureId` | `AccessorValue<FeatureId>` | `feature.id`，缺失时用行号 | 用于交互和要素状态的稳定 ID。同一 ID 的要素共享状态。 |
| `hover` | `FeatureHighlight` | - | 悬停时临时高亮。支持 `fill` / `stroke`，需启用拾取。 |
| `selection` | `FeatureHighlight` | - | 点击单选要素。支持与 `hover` 相同的颜色字段；已选要素优先应用选中样式。 |

例如，设置 `radius: { field: 'size', fallback: 5 }` 可按 CSS 像素设置点的半径。

[打开点图层示例](https://l7.antv.vision/zh/examples/point-major-airports/index.md)。

### 外发光

点、线和弧线图层在 2D 和 Globe 中都可以使用 `glow: { radius: 6, color: '#ffb45a', opacity: 0.6 }`。半径是从点或线条的边缘向外延伸的 CSS 像素距离，支持常量、字段映射或函数。半径为 0 时关闭对应要素的发光。颜色默认沿用点的填色或线的描边色。发光透明度默认从 0.5 渐变到 0，拾取沿用原有点线几何。

## `line`

使用实线或虚线绘制道路、边界和路径。

**最简案例**

```typescript
await map.addLayer({
  id: 'line-example',
  type: 'line',
  data: 'https://cdn.jsdelivr.net/gh/nvkelso/natural-earth-vector@v5.1.2/geojson/ne_10m_rivers_lake_centerlines.geojson',
  strokeWidth: 2,
  strokeDasharray: [5, 5],
});
```

**配置** · `LineLayerConfig`

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `id` | `string` | - | 必填，同一地图内图层 ID 唯一。 |
| `type` | `'line'` | - | 必填。选择此图层类型。 |
| `data` | `DataInput` | - | 必填。`LineString` 或 `MultiLineString`。GeoJSON 路径顶点可带第三项高度，地理视图中单位为米，省略时为 0。 |
| `strokeWidth` | `AccessorValue<number>` | `1` | 线宽，CSS 像素。 |
| `stroke` | `AccessorValue<ColorValue>` | `#1890ff` | 线色。 |
| `strokeEnd` | `AccessorValue<ColorValue>` | - | 可选终点色。从 `stroke` 按每条子路径的累计 3D 长度插值，沿用线色的外发光也会渐变。支持常量、字段映射或函数。 |
| `strokeAnimation` | `{ duration: number; delay?: number }` | - | 可选 `{ duration: number, delay?: number }`。光带沿路径循环移动，周期和起播延迟均为毫秒。 |
| `glow` | `GlowStyle` | 关闭 | 可选外发光，见[外发光](#外发光)。 |
| `elevationScale` | `number` | `1` | 倍率作用于路径顶点的高度。 |
| `transitions.elevationScale` | `{ duration: number; from?: number }` | - | 见 [column](#column)。 |
| `strokeDasharray` | `AccessorValue<[number, number] \| null>` | 实线 | 支持常量或逐要素设置虚线 `[线段长度, 间隔长度]`，单位为 CSS 像素，两个值都须为正有限值。设为 `null` 或省略时绘制实线。 |
| `strokeLinecap` | `'butt' \| 'square' \| 'round'` | `butt` | 路径端点的形状。 |
| `strokeLinejoin` | `'miter' \| 'bevel' \| 'round'` | `miter` | 路径拐角的形状。尖角的延伸长度有限制。 |
| `visible` | `boolean` | `true` | 隐藏图层不参与渲染和拾取。 |
| `opacity` | `number` | `1` | 透明度，取值 `0` 到 `1`。 |
| `zIndex` | `number` | `0` | 越大越靠上。同值时后添加的图层靠上。 |
| `minVisibleZoom` | `number` | 无下限 | 最低可见缩放级别，包含端点。 |
| `maxVisibleZoom` | `number` | 无上限 | 最高可见缩放级别，包含端点。 |
| `pickable` | `boolean` | 有图层回调时为 `true`，否则为 `false` | 是否允许拾取要素。 |
| `onClick` | `(info: PickInfo) => void` | - | 点击命中要素时调用。 |
| `onHover` | `(info: PickInfo \| null) => void` | - | 接收悬停命中结果；指针移出要素时收到 `null`。 |
| `featureId` | `AccessorValue<FeatureId>` | `feature.id`，缺失时用行号 | 用于交互和要素状态的稳定 ID。同一 ID 的要素共享状态。 |
| `hover` | `FeatureHighlight` | - | 悬停时临时高亮。支持 `stroke`，需启用拾取。 |
| `selection` | `FeatureHighlight` | - | 点击单选要素。支持与 `hover` 相同的颜色字段；已选要素优先应用选中样式。 |

例如，设置 `strokeWidth: { field: 'width', fallback: 1 }` 可按 CSS 像素设置路径线宽。

虚线在同一路径的折点处延续，`MultiLineString` 中的每条路径独立起算。端帽应用于路径端点。拾取虚线时，仅绘制的线段可以命中。

[打开线图层示例](https://l7.antv.vision/zh/examples/line-beijing-subway-dash/index.md)。

## `arc`

沿大圆连接地理位置，可将弧线抬离地表。

**最简案例**

```typescript
await map.addLayer({
  id: 'arc-example',
  type: 'arc',
  arcHeight: 0.5,
  data: { type: 'FeatureCollection', features: [{ geometry: { type: 'LineString', coordinates: [[120.15, 30.25], [139.69, 35.69]] } }] },
});
```

**配置** · `ArcLayerConfig`

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `id` | `string` | - | 必填，同一地图内图层 ID 唯一。 |
| `type` | `'arc'` | - | 必填。选择此图层类型。 |
| `data` | `DataInput` | - | 必填。`LineString` 或 `MultiLineString`，相邻点通过大圆路径连接。坐标第三项是端点高度，单位为米，省略时为 0。 |
| `arcHeight` | `AccessorValue<number>` | `0` | 弧顶抬升倍率，抬升高度 = 大圆距离 × arcHeight（deck.gl `getHeight` 语义）。支持非负数、字段或函数；设为 0 时平直并按两端高度线性过渡。 |
| `strokeWidth` | `AccessorValue<number>` | `1` | 线宽，CSS 像素。 |
| `stroke` | `AccessorValue<ColorValue>` | `#1890ff` | 线色。 |
| `strokeEnd` | `AccessorValue<ColorValue>` | - | 同 [`line`](#line)。 |
| `strokeAnimation` | `{ duration: number; delay?: number }` | - | 同 [`line`](#line)。 |
| `glow` | `GlowStyle` | 关闭 | 可选外发光，见[外发光](#外发光)。 |
| `elevationScale` | `number` | `1` | 倍率作用于端点和弧身高度。 |
| `transitions.elevationScale` | `{ duration: number; from?: number }` | - | 见 [column](#column)。 |
| `strokeDasharray` | `AccessorValue<[number, number] \| null>` | 实线 | 支持常量或逐要素设置虚线 `[线段长度, 间隔长度]`，单位为 CSS 像素，两个值都须为正有限值。设为 `null` 或省略时绘制实线。 |
| `strokeLinecap` | `'butt' \| 'square' \| 'round'` | `butt` | 路径端点的形状。 |
| `strokeLinejoin` | `'miter' \| 'bevel' \| 'round'` | `miter` | 路径拐角的形状。尖角的延伸长度有限制。 |
| `visible` | `boolean` | `true` | 隐藏图层不参与渲染和拾取。 |
| `opacity` | `number` | `1` | 透明度，取值 `0` 到 `1`。 |
| `zIndex` | `number` | `0` | 越大越靠上。同值时后添加的图层靠上。 |
| `minVisibleZoom` | `number` | 无下限 | 最低可见缩放级别，包含端点。 |
| `maxVisibleZoom` | `number` | 无上限 | 最高可见缩放级别，包含端点。 |
| `pickable` | `boolean` | 有图层回调时为 `true`，否则为 `false` | 是否允许拾取要素。 |
| `onClick` | `(info: PickInfo) => void` | - | 点击命中要素时调用。 |
| `onHover` | `(info: PickInfo \| null) => void` | - | 接收悬停命中结果；指针移出要素时收到 `null`。 |
| `featureId` | `AccessorValue<FeatureId>` | `feature.id`，缺失时用行号 | 用于交互和要素状态的稳定 ID。同一 ID 的要素共享状态。 |
| `hover` | `FeatureHighlight` | - | 悬停时临时高亮。支持 `stroke`，需启用拾取。 |
| `selection` | `FeatureHighlight` | - | 点击单选要素。支持与 `hover` 相同的颜色字段；已选要素优先应用选中样式。 |

例如，设置 `arcHeight: { field: 'flowRatio', fallback: 0.5 }` 可按路线强度调整弧线高度。

在 Mercator 中，可倾斜相机查看弧高。在 Globe 中，弧线沿径向抬高。

两端等高时，`arcHeight: 1` 的中点抬升量为大圆距离的一半。

[打开弧线图层示例](https://l7.antv.vision/zh/examples/arc-pacific/index.md)。

## `polygon`

填充区域，并可添加描边、平铺图案或立体侧壁。

**最简案例**

```typescript
await map.addLayer({
  id: 'polygon-example',
  type: 'polygon',
  data: 'https://mdn.alipayobjects.com/afts/file/y0GdSrsXC9sAAAAAUAAAAAgAetugAQFr',
  fill: '#65a98d',
});
```

**配置** · `PolygonLayerConfig`

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `id` | `string` | - | 必填，同一地图内图层 ID 唯一。 |
| `type` | `'polygon'` | - | 必填。选择此图层类型。 |
| `data` | `DataInput` | - | 必填。`Polygon` 或 `MultiPolygon`。 |
| `fill` | `AccessorValue<ColorValue>` | `#1890ff`；使用填充图案时为 `#ffffff` | 设置填充色。使用图案时，用此颜色给图案着色。 |
| `strokeWidth`、`stroke` | `AccessorValue<number>`、`AccessorValue<ColorValue>` | `0`、`#000000` | 平面多边形及其孔洞的描边宽度和颜色，宽度单位为 CSS 像素。 |
| `fillPatternUrl`、`fillPatternSize` | `string`、`[number, number]` | 不设置；图片原尺寸 | 平面多边形的图案 URL 与重复尺寸 `[宽, 高]`，单位为 CSS 像素。图案在屏幕空间重复，可通过 `fill` 着色。 |
| `elevation` | `AccessorValue<number>` | `0` | 顶面高程，单位为米。底面固定在 `Z=0`。 |
| `extruded` | `boolean` | 设置 `elevation` 时开启 | 显示立体的顶面和侧壁，而不是平面填充。 |
| `visible` | `boolean` | `true` | 隐藏图层不参与渲染和拾取。 |
| `opacity` | `number` | `1` | 透明度，取值 `0` 到 `1`。 |
| `zIndex` | `number` | `0` | 越大越靠上。同值时后添加的图层靠上。 |
| `minVisibleZoom` | `number` | 无下限 | 最低可见缩放级别，包含端点。 |
| `maxVisibleZoom` | `number` | 无上限 | 最高可见缩放级别，包含端点。 |
| `pickable` | `boolean` | 有图层回调时为 `true`，否则为 `false` | 是否允许拾取要素。 |
| `onClick` | `(info: PickInfo) => void` | - | 点击命中要素时调用。 |
| `onHover` | `(info: PickInfo \| null) => void` | - | 接收悬停命中结果；指针移出要素时收到 `null`。 |
| `featureId` | `AccessorValue<FeatureId>` | `feature.id`，缺失时用行号 | 用于交互和要素状态的稳定 ID。同一 ID 的要素共享状态。 |
| `hover` | `FeatureHighlight` | - | 悬停时临时高亮。支持 `fill` / `stroke`，需启用拾取。 |
| `selection` | `FeatureHighlight` | - | 点击单选要素。支持与 `hover` 相同的颜色字段；已选要素优先应用选中样式。 |

例如，设置 `elevation: { field: 'heightMeters', fallback: 0 }` 可在立体视图中以米设置顶面高程。

挤出面的拾取覆盖顶面和侧墙。Globe 中跨日期变更线的面沿短经度方向连接，孔洞与外环一起展开。

[打开面图层示例](https://l7.antv.vision/zh/examples/polygon-extrusion-toggle/index.md)。

## `s2`

直接渲染表格中已算好的 S2 格子。每行对应一个 Cell ID；图层不做点聚合，也不计算区域覆盖。

```typescript
await map.addLayer({
  id: 's2-coverage',
  type: 's2',
  data: [{ cell: '80858004', visits: 8 }, { cell: '8085800c', visits: 24 }],
  field: 'cell',
  fill: { field: 'visits', scale: { type: 'linear', range: ['#deebf7', '#08519c'] } },
  pickable: true,
});
```

`field` 可以是列名，或运行时回调 `(row, index) => cellId`。JSON `S2LayerSpec` 只接受列名。字符串默认按十六进制 S2 token 读取；十进制字符串需设置 `idFormat: 'uint64'`。运行时也支持 `bigint` 和安全整数，不受 `idFormat` 影响。超过 `Number.MAX_SAFE_INTEGER` 的 ID 请用字符串或 `bigint`。

样式和拾取沿用 [`polygon`](#polygon) 图层。未配置 `featureId` 时，拾取结果使用规范化的 S2 token 作为要素 ID。

[打开旧金山 S2 格网挤出示例](https://l7.antv.vision/zh/examples/s2-san-francisco/index.md) · [打开球面地震格网示例](https://l7.antv.vision/zh/examples/s2-earthquakes/index.md)。

## `icon`

用单张图片或图集在点位放置图标。

**最简案例**

```typescript
await map.addLayer({
  id: 'icon-example',
  type: 'icon',
  data: 'https://mdn.alipayobjects.com/afts/file/Bf0PTbEDb7EAAAAAgBAAAAgAetugAQFr',
  iconUrl: 'https://mdn.alipayobjects.com/afts/file/851KRKe-GSkAAAAAGWAAAAgAetugAQFr',
});
```

**配置** · `IconLayerConfig`

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `id` | `string` | - | 必填，同一地图内图层 ID 唯一。 |
| `type` | `'icon'` | - | 必填。选择此图层类型。 |
| `data` | `DataInput` | - | 必填。`Point`。 |
| `iconUrl` | `string` | - | 必填，单图标或雪碧图 URL。 |
| `iconMapping` | `Record<string, IconMapping>` | - | 省略时使用整张图片。使用雪碧图时提供非空映射，每项含 `x`、`y`、`width`、`height`，可选 `anchorX`、`anchorY`，单位为像素。 |
| `iconKey` | `AccessorValue<string>` | 图集中的第一个映射键 | 选择映射键。 |
| `height` | `AccessorValue<number>` | `16` | 图标显示高度，单位为 CSS 像素；宽度按原图比例缩放。 |
| `tint` | `AccessorValue<ColorValue>` | `#ffffff` | 与原图颜色相乘；白色保留原图颜色。 |
| `anchor` | `AccessorValue<[number, number]>` | 图集锚点或图片中心 | 归一化 `[x, y]` 锚点，从左上角 `[0, 0]` 到右下角 `[1, 1]`。 |
| `offset` | `AccessorValue<[number, number]>` | `[0, 0]` | `[x, y]` 偏移量，单位为 CSS 像素，向右和向下为正。 |
| `rotation` | `AccessorValue<number>` | `0` | 围绕锚点顺时针旋转的角度，单位为度。 |
| `collision` | `boolean` | `false` | 隐藏同图层中相互重叠的图标。 |
| `collisionGroup` | `string` | - | 与同名组的图标和文字共享避让空间，设置后启用避让。 |
| `collisionPriority` | `AccessorValue<number>` | `0` | 数值越大越优先。同优先级按图层及数据顺序放置。 |
| `visible` | `boolean` | `true` | 隐藏图层不参与渲染和拾取。 |
| `opacity` | `number` | `1` | 透明度，取值 `0` 到 `1`。 |
| `zIndex` | `number` | `0` | 越大越靠上。同值时后添加的图层靠上。 |
| `minVisibleZoom` | `number` | 无下限 | 最低可见缩放级别，包含端点。 |
| `maxVisibleZoom` | `number` | 无上限 | 最高可见缩放级别，包含端点。 |
| `pickable` | `boolean` | 有图层回调时为 `true`，否则为 `false` | 是否允许拾取要素。 |
| `onClick` | `(info: PickInfo) => void` | - | 点击命中要素时调用。 |
| `onHover` | `(info: PickInfo \| null) => void` | - | 接收悬停命中结果；指针移出要素时收到 `null`。 |

例如，设置 `height: { field: 'size', fallback: 16 }` 可按 CSS 像素设置图标高度。

[打开图标图层示例](https://l7.antv.vision/zh/examples/icon-airport-atlas/index.md)。

## `text`

在点位或路径上绘制文字，可自动避让重叠标注。

**最简案例**

```typescript
await map.addLayer({
  id: 'text-example',
  type: 'text',
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  text: { field: 'name' },
});
```

**配置** · `TextLayerConfig`

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `id` | `string` | - | 必填，同一地图内图层 ID 唯一。 |
| `type` | `'text'` | - | 必填。选择此图层类型。 |
| `data` | `DataInput` | - | 必填。点标注使用 `Point` 或 `MultiPoint`，沿线标注使用 `LineString` 或 `MultiLineString`。 |
| `placement` | `'point' \| 'line'` | `point` | 在点位放置标注，或沿最长的可见线段放置；空间不足时隐藏标注。 |
| `text` | `AccessorValue<string>` | - | 必填，返回标签字符串。 |
| `fontSize` | `AccessorValue<number>` | `14` | 字号，单位为 CSS 像素。 |
| `fontFamily` | `string` | `sans-serif` | 字体族。 |
| `fontWeight` | `string` | `normal` | 字重。 |
| `fill` | `AccessorValue<ColorValue>` | `#333333` | 文字颜色。 |
| `haloColor` | `ColorValue` | 透明 | 描边颜色。 |
| `background` | `TextBackgroundStyle` | - | 可选点标注背景，支持 `color`、`padding`（[水平, 垂直]）、`borderRadius`、`borderColor`、`borderWidth`。尺寸单位为 CSS 像素，背景范围参与避让和拾取。 |
| `anchor` | `AccessorValue<[number, number]>` | `[0.5, 0.5]` | 归一化 `[x, y]` 锚点。`[0, 0]` 将文字左上角对齐到点位。 |
| `offset` | `AccessorValue<[number, number]>` | `[0, 0]` | `[x, y]` 偏移量，单位为 CSS 像素，向右和向下为正。 |
| `collision` | `boolean` | `false` | 同一图层内隐藏相互重叠的文字。 |
| `wrapWidth`、`lineHeight` | `number` | 不自动换行；基线间距为 `1.2 × fontSize` | 点标注的换行宽度、行基线间距，均以 CSS 像素为单位。点标注保留换行符。 |
| `anchorCandidates` | `readonly [number, number][]` | - | 点标注的其他归一化锚点，主锚点发生碰撞时按顺序尝试。设置后启用避让。 |
| `collisionGroup` | `string` | - | 与同名组的图标和文字共享避让空间，设置后启用避让。 |
| `collisionPriority` | `AccessorValue<number>` | `0` | 开启避让时优先保留数值较大的文字。同优先级按数据顺序。 |
| `visible` | `boolean` | `true` | 隐藏图层不参与渲染和拾取。 |
| `opacity` | `number` | `1` | 透明度，取值 `0` 到 `1`。 |
| `zIndex` | `number` | `0` | 越大越靠上。同值时后添加的图层靠上。 |
| `minVisibleZoom` | `number` | 无下限 | 最低可见缩放级别，包含端点。 |
| `maxVisibleZoom` | `number` | 无上限 | 最高可见缩放级别，包含端点。 |
| `pickable` | `boolean` | 有图层回调时为 `true`，否则为 `false` | 是否允许拾取要素。 |
| `onClick` | `(info: PickInfo) => void` | - | 点击命中要素时调用。 |
| `onHover` | `(info: PickInfo \| null) => void` | - | 接收悬停命中结果；指针移出要素时收到 `null`。 |

例如，设置 `text: { field: 'name', fallback: '' }` 可用要素名称作为标注文字。

同一避让组内具有相同 GeoJSON 要素 ID 和点坐标的符号会一起参与放置，使用组内这些符号的最高优先级。参见[机场图标与代码](https://l7.antv.vision/zh/examples/icon-text-airports/index.md)。

沿线模式将文字作为单行放在路径中央。锚点的纵向值决定基线与路径的对齐方式，偏移按路径的局部方向计算。

[打开点标注示例](https://l7.antv.vision/zh/examples/text-capital-labels/index.md) · [打开沿线标注示例](https://l7.antv.vision/zh/examples/text-river-labels/index.md)。

## `mask`

按区域裁剪指定的 L7 图层，或压暗区域外的画面。

**最简案例**

```typescript
await map.addLayer({
  id: 'mask-example',
  type: 'mask',
  data: 'https://mdn.alipayobjects.com/afts/file/y0GdSrsXC9sAAAAAUAAAAAgAetugAQFr',
});
```

**配置** · `MaskLayerConfig`

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `id` | `string` | - | 必填，同一地图内图层 ID 唯一。 |
| `type` | `'mask'` | - | 必填。选择此图层类型。 |
| `data` | `DataInput` | - | 必填。`Polygon` 或 `MultiPolygon`。 |
| `targetLayerIds` | `string[]` | - | 要裁剪的图层 ID 数组。省略时在区域外绘制暗幕。同一目标匹配多个可见遮罩时，只用 `zIndex` 最小的一个；同值时取先添加的遮罩。遮罩不会叠加。 |
| `clipMode` | `'inside' \| 'outside'` | `inside` | 指定保留遮罩的哪一侧。 |
| `overlayColor` | `ColorValue` | `#00000080` | 暗幕颜色。 |
| `visible` | `boolean` | `true` | 隐藏图层不参与渲染和拾取。 |
| `opacity` | `number` | `1` | 透明度，取值 `0` 到 `1`。 |
| `zIndex` | `number` | `0` | 越大越靠上。同值时后添加的图层靠上。 |
| `minVisibleZoom` | `number` | 无下限 | 最低可见缩放级别，包含端点。 |
| `maxVisibleZoom` | `number` | 无上限 | 最高可见缩放级别，包含端点。 |

[打开遮罩图层示例](https://l7.antv.vision/zh/examples/mask-california/index.md)。

## `heatmap`

用连续色带呈现点数据的相对密度。

**最简案例**

```typescript
await map.addLayer({
  id: 'heatmap-example',
  type: 'heatmap',
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  radius: 25,
});
```

**配置** · `HeatmapLayerConfig`

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `id` | `string` | - | 必填，同一地图内图层 ID 唯一。 |
| `type` | `'heatmap'` | - | 必填。选择此图层类型。 |
| `data` | `DataInput` | - | 必填。`Point`。 |
| `radius` | `number` | `30` | 热力点扩散半径，单位为 CSS 像素。 |
| `intensity` | `number` | `0.05` | 密度强度。密集区域颜色过早饱和时可调低。 |
| `weight` | `AccessorValue<number>` | `1` | 点权重。 |
| `colorRamp` | `ColorValue[]` 或 `HeatmapColorStop[]` | 透明 → 蓝 → 青 → 绿 → 黄 → 红 | 至少传入两种等距颜色，或至少两个 `{ position, color }` 停靠点。两种写法不能混用。 |
| `visible` | `boolean` | `true` | 隐藏图层不参与渲染和拾取。 |
| `opacity` | `number` | `1` | 透明度，取值 `0` 到 `1`。 |
| `zIndex` | `number` | `0` | 越大越靠上。同值时后添加的图层靠上。 |
| `minVisibleZoom` | `number` | 无下限 | 最低可见缩放级别，包含端点。 |
| `maxVisibleZoom` | `number` | 无上限 | 最高可见缩放级别，包含端点。 |

例如，设置 `weight: { field: 'visits', fallback: 1 }` 可让访问量高的位置对热度贡献更多。

`position` 表示累积密度乘以 `intensity` 后限制在 `0–1` 的位置，不是原始密度。停靠点须在 `0–1` 内严格递增，点之间线性插值，首尾之外沿用最近的颜色。零密度仍透明。

```typescript
await map.updateLayer('heatmap-example', {
  colorRamp: [
    { position: 0, color: '#0b1e5400' },
    { position: 0.3, color: '#2a9d8f' },
    { position: 1, color: '#e76f51' },
  ],
});
```

[打开色带色标示例](https://l7.antv.vision/zh/examples/heatmap-basic/index.md) · [打开等距色带示例](https://l7.antv.vision/zh/examples/heatmap-quake-frequency/index.md)。

## `grid`

将点归入方形网格，按数量或权重着色。

**最简案例**

```typescript
await map.addLayer({
  id: 'grid-example',
  type: 'grid',
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  cellSizeMeters: 100000,
});
```

**配置** · `GridLayerConfig`

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `id` | `string` | - | 必填，同一地图内图层 ID 唯一。 |
| `type` | `'grid'` | - | 必填。选择此图层类型。 |
| `data` | `DataInput` | - | 必填。`Point`。 |
| `cellSizeMeters` | `number` | `50000` | 墨卡托米制边长。分析城市数据时可从 `1000` 米试起。 |
| `weight` | `AccessorValue<number>` | `1` | 原始点权重。 |
| `fill` | `AccessorValue<ColorValue>` | `#1890ff` | 按单元格 `count`、`weightSum` 取色。 |
| `stroke` | `AccessorValue<ColorValue>` | `#000000` | 单元格描边颜色。 |
| `strokeWidth` | `AccessorValue<number>` | `0` | 单元格描边宽度，单位为 CSS 像素。 |
| `visible` | `boolean` | `true` | 隐藏图层不参与渲染和拾取。 |
| `opacity` | `number` | `1` | 透明度，取值 `0` 到 `1`。 |
| `zIndex` | `number` | `0` | 越大越靠上。同值时后添加的图层靠上。 |
| `minVisibleZoom` | `number` | 无下限 | 最低可见缩放级别，包含端点。 |
| `maxVisibleZoom` | `number` | 无上限 | 最高可见缩放级别，包含端点。 |
| `pickable` | `boolean` | 有图层回调时为 `true`，否则为 `false` | 是否允许拾取要素。 |
| `onClick` | `(info: PickInfo) => void` | - | 点击命中要素时调用。 |
| `onHover` | `(info: PickInfo \| null) => void` | - | 接收悬停命中结果；指针移出要素时收到 `null`。 |

`weight` 读取原始点属性。`fill`、`stroke`、`strokeWidth` 的访问器以及拾取读取聚合后的 `count`（点数）和 `weightSum`（权重和）。例如，按每个网格内的城市人口总数分档着色：

```typescript
await map.updateLayer('grid-example', {
  weight: { field: 'population', fallback: 0 },
  fill: {
    field: 'weightSum',
    scale: { type: 'threshold', domain: [100000, 1000000], range: ['#deebf7', '#6baed6', '#08519c'] },
  },
});
```

[打开方格聚合图层示例](https://l7.antv.vision/zh/examples/grid-ports/index.md)。

## `hexagon`

将点归入固定大小的六边形网格，对聚合后的单元着色。

**最简案例**

```typescript
await map.addLayer({
  id: 'hexagon-example',
  type: 'hexagon',
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  radius: 100000,
});
```

**配置** · `HexagonLayerConfig`

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `id` | `string` | - | 必填，同一地图内图层 ID 唯一。 |
| `type` | `'hexagon'` | - | 必填。选择此图层类型。 |
| `data` | `DataInput` | - | 必填。`Point`。 |
| `radius` | `number` | `50000` | 六边形外接圆半径，单位为墨卡托投影米，不是地面距离。 |
| `weight` | `AccessorValue<number>` | `1` | 原始点权重。 |
| `fill` | `AccessorValue<ColorValue>` | `#1890ff` | 按单元格 `count`、`weightSum` 取色。 |
| `stroke` | `AccessorValue<ColorValue>` | `#000000` | 单元格描边颜色。 |
| `strokeWidth` | `AccessorValue<number>` | `0` | 单元格描边宽度，单位为 CSS 像素。 |
| `visible` | `boolean` | `true` | 隐藏图层不参与渲染和拾取。 |
| `opacity` | `number` | `1` | 透明度，取值 `0` 到 `1`。 |
| `zIndex` | `number` | `0` | 越大越靠上。同值时后添加的图层靠上。 |
| `minVisibleZoom` | `number` | 无下限 | 最低可见缩放级别，包含端点。 |
| `maxVisibleZoom` | `number` | 无上限 | 最高可见缩放级别，包含端点。 |
| `pickable` | `boolean` | 有图层回调时为 `true`，否则为 `false` | 是否允许拾取要素。 |
| `onClick` | `(info: PickInfo) => void` | - | 点击命中要素时调用。 |
| `onHover` | `(info: PickInfo \| null) => void` | - | 接收悬停命中结果；指针移出要素时收到 `null`。 |

`fill`、`stroke` 和 `strokeWidth` 的访问器读取六边形聚合后的 `count` 和 `weightSum`。例如，设置 `weight: { field: 'visits', fallback: 1 }` 可在聚合输入点时计入访问次数。

[打开六边形聚合图层示例](https://l7.antv.vision/zh/examples/hexbin-earthquakes/index.md)。

## `cluster`

在低缩放级别聚合相邻点，放大后逐步显示单个点。

**最简案例**

```typescript
await map.addLayer({
  id: 'cluster-example',
  type: 'cluster',
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  radius: 6,
  clusterRadius: 50,
});
```

**配置** · `ClusterLayerConfig`

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `id` | `string` | - | 必填，同一地图内图层 ID 唯一。 |
| `type` | `'cluster'` | - | 必填。选择此图层类型。 |
| `data` | `DataInput` | - | 必填。`Point`。 |
| `radius` | `AccessorValue<number>` | `5` | 点的绘制半径，单位为 CSS 像素。可读取 `isCluster` 和 `pointCount`。 |
| `clusterRadius` | `number` | `40` | 聚类距离，按 512 像素瓦片网格计。 |
| `minPoints` | `number` | `2` | 构成一个簇的最少点数。 |
| `maxClusterZoom` | `number` | `16` | 聚类的最高级别。继续放大时沿用该级别的聚类结果。 |
| `fill` | `AccessorValue<ColorValue>` | `#1890ff` | 填充颜色，可读取 `isCluster` 和 `pointCount`。 |
| `stroke` | `AccessorValue<ColorValue>` | `#000000` | 聚合簇和未聚合点的描边颜色，读取与 `fill` 相同的属性。 |
| `strokeWidth` | `AccessorValue<number>` | `0` | 描边宽度，单位为 CSS 像素。 |
| `visible` | `boolean` | `true` | 隐藏图层不参与渲染和拾取。 |
| `opacity` | `number` | `1` | 透明度，取值 `0` 到 `1`。 |
| `zIndex` | `number` | `0` | 越大越靠上。同值时后添加的图层靠上。 |
| `minVisibleZoom` | `number` | 无下限 | 最低可见缩放级别，包含端点。 |
| `maxVisibleZoom` | `number` | 无上限 | 最高可见缩放级别，包含端点。 |
| `pickable` | `boolean` | 有图层回调时为 `true`，否则为 `false` | 是否允许拾取要素。 |
| `onClick` | `(info: PickInfo) => void` | - | 点击命中要素时调用。 |
| `onHover` | `(info: PickInfo \| null) => void` | - | 接收悬停命中结果；指针移出要素时收到 `null`。 |

簇的 `isCluster` 为 `true`，`pointCount` 是簇内原始点的数量；未聚合的点保留原始属性。例如，用 `radius: { field: 'pointCount', fallback: 5 }` 按点数调整簇的半径。

注意：`pointCount` 只在聚合簇上有值，未聚合点上为 `undefined`。映射 `pointCount` 时务必设置 `fallback`，否则会抛出页面级错误 `Cannot map field "pointCount"; set fallback or scale.unknown`。

要在聚合圆内显示数量，可将 `cluster.getClusters(zoom)` 的结果作为 `text` 图层的数据。结果只包含聚合圆心，每个要素带有 `pointCount` 属性。

[打开点聚合图层示例](https://l7.antv.vision/zh/examples/cluster-airports/index.md)。

## `bitmap`

将单张图片放入地图范围，或通过四个角点对齐。

**最简案例**

```typescript
await map.addLayer({
  id: 'bitmap-example',
  type: 'bitmap',
  image: 'https://mdn.alipayobjects.com/afts/file/LVABTphrpZAAAAAAR5AAAAgAetugAQFr',
  bounds: [6.6796875, 45.583289756, 7.03125, 46.073230625],
});
```

**配置** · `BitmapLayerConfig`

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `id` | `string` | - | 必填，同一地图内图层 ID 唯一。 |
| `type` | `'bitmap'` | - | 必填。选择此图层类型。 |
| `image` | `string` | - | 必填。图片 URL 或 data URL。 |
| `bounds` | `BitmapBounds` | - | 必填。`[西, 南, 东, 北]` 或具名四角 `topLeft`、`topRight`、`bottomRight`、`bottomLeft`。 |
| `visible` | `boolean` | `true` | 隐藏图层不参与渲染和拾取。 |
| `opacity` | `number` | `1` | 透明度，取值 `0` 到 `1`。 |
| `zIndex` | `number` | `0` | 越大越靠上。同值时后添加的图层靠上。 |
| `minVisibleZoom` | `number` | 无下限 | 最低可见缩放级别，包含端点。 |
| `maxVisibleZoom` | `number` | 无上限 | 最高可见缩放级别，包含端点。 |

[打开位图图层示例](https://l7.antv.vision/zh/examples/bitmap-georeference/index.md)。

## `raster-tile`

将 XYZ 栅格影像作为 L7 图层叠加到地图上。

**最简案例**

```typescript
await map.addLayer({
  id: 'raster-tile-example',
  type: 'raster-tile',
  data: '/tiles/{z}/{x}/{y}.png',
});
```

**配置** · `RasterTileLayerConfig`

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `id` | `string` | - | 必填，同一地图内图层 ID 唯一。 |
| `type` | `'raster-tile'` | - | 必填。选择此图层类型。 |
| `data` | `string \| string[] \| TileLoader<RasterTileImage>` | - | 必填。含 `{z}`、`{x}`、`{y}` 的 XYZ URL 模板或多模板数组。也可传入返回 `HTMLImageElement \| ImageBitmap \| null` 的加载函数。 |
| `minTileZoom` | `number` | `0` | 最低瓦片级别。低于此级别时不加载。 |
| `maxTileZoom` | `number` | `20` | 最高瓦片级别。地图继续放大时可显示该级别的瓦片。 |
| `maxCacheSize` | `number` | `128` | 缓存瓦片数。 |
| `tileScheme` | `'mercator' \| 'geodetic'` | `'mercator'` | 瓦片源网格。`geodetic` 从 2 × 1 根网格开始，按经纬度等分，`{x}` 向东、`{y}` 向南递增。在 `globe` 和 `cartesian` 视图中覆盖南北两极；在 `cartesian` 中，经纬度直接作为 X、Y 坐标，不重复世界副本。 |
| `visible` | `boolean` | `true` | 隐藏图层不参与渲染和拾取。 |
| `opacity` | `number` | `1` | 透明度，取值 `0` 到 `1`。 |
| `zIndex` | `number` | `0` | 越大越靠上。同值时后添加的图层靠上。 |
| `minVisibleZoom` | `number` | 无下限 | 最低可见缩放级别，包含端点。 |
| `maxVisibleZoom` | `number` | 无上限 | 最高可见缩放级别，包含端点。 |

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

如果 WMTS 瓦片矩阵集与 XYZ 的网格和层级编号一致，可在 URL 模板中设置 `TILEMATRIX={z}`、`TILECOL={x}` 和 `TILEROW={y}`。参见 [WMTS 栅格瓦片](https://l7.antv.vision/zh/examples/raster-tile-wmts/index.md)和[栅格瓦片超采样](https://l7.antv.vision/zh/examples/raster-tile-overzoom/index.md)。

[月球示例](https://l7.antv.vision/zh/examples/scene-moon/index.md)在球面和平面（`cartesian`）视图中使用同一套经纬度瓦片。

## `mvt`

绘制并拾取 PBF 瓦片中的点、线和面。

**最简案例**

```typescript
await map.addLayer({
  id: 'mvt-example',
  type: 'mvt',
  data: { tiles: '/tiles/{z}/{x}/{y}.pbf' },
  sourceLayer: 'roads',
  line: { stroke: '#45748b' },
});
```

**配置** · `MvtLayerConfig`

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `id` | `string` | - | 必填，同一地图内图层 ID 唯一。 |
| `type` | `'mvt'` | - | 必填。选择此图层类型。 |
| `data` | `MvtSourceOptions` | - | 必填。多个图层传入同一个配置对象即可共享瓦片。 |
| `data.tiles` | `string \| TileLoader<ArrayBuffer \| Uint8Array>` | - | XYZ PBF URL 模板或瓦片加载函数。 |
| `sourceLayer` | `string \| string[]` | 全部源图层 | 要渲染的一个或多个源图层名称。 |
| `filter` | `(properties: Readonly<Record<string, unknown>>, sourceLayer: string) => boolean` | 全部要素 | 按原始属性和源图层筛选本绘制层的要素，不改变共享数据。仅用于运行时配置。 |
| `data.promoteId` | `string \| Record<string, string>` | 瓦片内要素 ID | 跨瓦片稳定 ID 的属性字段，也可按源图层指定。 |
| `data.minTileZoom` | `number` | `0` | 最低瓦片级别。 |
| `data.maxTileZoom` | `number` | `20` | 最高瓦片级别。 |
| `data.maxCacheSize` | `number` | `64` | 数据源的瓦片缓存数。 |
| `point` | `{ radius?: AccessorValue<number>; fill?: AccessorValue<ColorValue>; stroke?: AccessorValue<ColorValue>; strokeWidth?: AccessorValue<number> }` | `radius: 3`、`fill: #1890ff` | 点要素样式，字段语义同 `point` 图层。`radius` 为 CSS 像素半径；配置 `strokeWidth` 后绘制描边，描边以边界为中心线。 |
| `line` | `{ stroke?: AccessorValue<ColorValue>; strokeWidth?: AccessorValue<number> }` | `strokeWidth: 1`、`stroke: #1890ff` | 线要素样式，字段语义同 `line` 图层。`strokeWidth` 为 CSS 像素宽度。 |
| `polygon` | `{ fill?: AccessorValue<ColorValue>; stroke?: AccessorValue<ColorValue>; strokeWidth?: AccessorValue<number> }` | `fill: #1890ff` | 面要素样式，字段语义同 `polygon` 图层。配置 `strokeWidth` 后绘制描边。 |
| `visible` | `boolean` | `true` | 隐藏图层不参与渲染和拾取。 |
| `opacity` | `number` | `1` | 透明度，取值 `0` 到 `1`。 |
| `zIndex` | `number` | `0` | 越大越靠上。同值时后添加的图层靠上。 |
| `minVisibleZoom` | `number` | 无下限 | 最低可见缩放级别，包含端点。 |
| `maxVisibleZoom` | `number` | 无上限 | 最高可见缩放级别，包含端点。 |
| `pickable` | `boolean` | 有图层回调时为 `true`，否则为 `false` | 是否允许拾取要素。 |
| `onClick` | `(info: PickInfo) => void` | - | 点击命中要素时调用。 |
| `onHover` | `(info: PickInfo \| null) => void` | - | 接收悬停命中结果；指针移出要素时收到 `null`。 |
| `hover` | `FeatureHighlight` | - | 悬停时临时高亮。支持 `fill` / `stroke`，需启用拾取。 |
| `selection` | `FeatureHighlight` | - | 点击单选要素。支持与 `hover` 相同的颜色字段；已选要素优先应用选中样式。 |

例如，设置 `point: { radius: { field: 'radius', fallback: 3 } }` 可用瓦片要素属性设置点符号半径。

用 `PickInfo.featureId` 更新 MVT 要素状态，不要自行拼接 ID。原始 ID 只在当前瓦片内有效；只有显式通过 `promoteId` 指定的稳定 ID 才跨瓦片匹配。

### 共享瓦片源

将同一个 `data` 对象传给多个图层。比如画道路外框和内线时，两层共享请求和解码缓存，但各自设置 `sourceLayer`、`filter`、样式和层序。两个内容相同的独立配置对象不共享缓存。

```typescript
import type { MvtSourceOptions } from '@antv/l7';

const data: MvtSourceOptions = {
  async tiles({ z, x, y }, signal) {
    const response = await fetch(`/tiles?z=${z}&x=${x}&y=${y}`, { signal });
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(response.statusText);
    return response.arrayBuffer();
  },
};

await map.addLayer({ id: 'casing', type: 'mvt', data, sourceLayer: 'roads', line: { stroke: '#384046', strokeWidth: 7 } });
await map.addLayer({ id: 'roads', type: 'mvt', data, sourceLayer: 'roads', line: { stroke: '#ffffff', strokeWidth: 3 } });
```

加载函数接收标准 XYZ 坐标和 `AbortSignal`。返回 `null` 表示该瓦片缺失，L7 会缓存结果。序列化为 JSON `LayerSpec` 时，使用内联 `data` 配置和 `data.tiles` URL 模板。

[打开 MVT 矢量瓦片图层示例](https://l7.antv.vision/zh/examples/mvt-source-layers/index.md)。

## `cog`

绘制云优化 GeoTIFF 或内存栅格，支持波段运算与像元查询。

**最简案例**

把示例 TIFF 放到下面的地址。传入 URL 时需要注册可选 COG 加载器；传入内存数据时不需要。

```typescript
import '@antv/l7/loaders/cog';

await map.addLayer({
  id: 'cog-example',
  type: 'cog',
  data: 'https://mdn.alipayobjects.com/afts/file/6mT-SaNkjVcAAAAAT3AAAAgAetugAQFr',
});
map.fitBounds([[6.68, 45.58], [7.04, 46.08]], { padding: 20 });
```

**配置** · `CogLayerConfig`

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `id` | `string` | - | 必填，同一地图内图层 ID 唯一。 |
| `type` | `'cog'` | - | 必填。选择此图层类型。 |
| `data` | `string \| CogImageData \| CogRasterData` | - | 必填。与底图坐标系一致的 COG URL、`CogImageData` 或 `CogRasterData`。内存格式都带 `bounds`、`width`、`height`，分别提供 RGBA 字节 `pixels` 或 `bands`。 |
| `maxSize` | `number` | `2048` | 解码 COG URL 时对影像长边的限制，单位为像素。 |
| `blockSize` | `number` | `65536` | COG URL 分段读取的缓存块大小，单位为字节。 |
| `bounds` | `CogImageData['bounds']` | 数据原始范围 | 覆盖显示范围，顺序为 `[西, 南, 东, 北]`。 |
| `analysis` | `RasterAnalysis` | 内存波段数据默认取首个波段 | 对 COG URL 或原始波段执行运算。RGBA 图像不支持波段运算。 |
| `visible` | `boolean` | `true` | 隐藏图层不参与渲染和拾取。 |
| `opacity` | `number` | `1` | 透明度，取值 `0` 到 `1`。 |
| `zIndex` | `number` | `0` | 越大越靠上。同值时后添加的图层靠上。 |
| `minVisibleZoom` | `number` | 无下限 | 最低可见缩放级别，包含端点。 |
| `maxVisibleZoom` | `number` | 无上限 | 最高可见缩放级别，包含端点。 |

`operation` 为 `band` 时传一个从 0 开始的波段索引；`add`、`subtract`、`multiply`、`divide`、`normalizedDifference` 按运算顺序传两个。`domain: [min, max]` 控制灰度映射，要求 `min < max`，归一化差值默认用 `[-1, 1]`，其他运算默认用 `[0, 255]`。无效像元以透明色绘制。

### `queryPixel`

`layer.queryPixel(coordinates: [number, number]): CogPixel | null`

用地图坐标查解码后的像元。返回从 0 开始的 `column`、`row` 和字节 `rgba`。开启分析时还返回原始 `bands` 与运算结果 `value`。范围外返回 `null`。无效像元的 `value` 为 `null`。

```typescript
const raster = await map.addLayer({
  id: 'ndvi',
  type: 'cog',
  data: 'https://mdn.alipayobjects.com/afts/file/nxYfSZmAcsEAAAAAVIAAAAgAetugAQFr',
  analysis: { operation: 'normalizedDifference', bands: [2, 1] },
});
console.log(raster.queryPixel([130.565, 47.004])?.value);
```

[打开 COG 图层示例](https://l7.antv.vision/zh/examples/raster-ndvi/index.md)。

## `column`

在点位绘制方柱或圆柱。

**最简案例**

```typescript
await map.addLayer({
  id: 'column-example',
  type: 'column',
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  elevation: 5000,
  transitions: { elevationScale: { from: 0, duration: 1200 } },
  radius: 2500,
});
```

**配置** · `ColumnLayerConfig`

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `id` | `string` | - | 必填，同一地图内图层 ID 唯一。 |
| `type` | `'column'` | - | 必填。选择此图层类型。 |
| `data` | `DataInput` | - | 必填。`Point`。 |
| `shape` | `'square' \| 'cylinder'` | `square` | `square`（默认）或 `cylinder`。 |
| `elevation` | `AccessorValue<number>` | `100` | 柱体顶面高程，单位为米。底面固定在 `Z=0`。 |
| `elevationScale` | `number` | `1` | 整层高度倍率，默认 1。 |
| `transitions.elevationScale` | `{ duration: number; from?: number }` | - | 可选 `{ duration: number, from?: number }`。设置 `from` 时，首次绘制从该倍率过渡到 `elevationScale`。通过 `map.updateLayer` 修改倍率时，从当前画面中的倍率继续过渡。周期以毫秒计。 |
| `radius` | `AccessorValue<number>` | `50` | 方形底面从中心到边的距离，或圆形底面的半径，单位为米。 |
| `fill` | `AccessorValue<ColorValue>` | `#1890ff` | 填充色。 |
| `stroke` | `AccessorValue<ColorValue>` | `#000000` | 可见边线的颜色。方柱绘制顶部、底部和竖边，圆柱绘制顶部和底部的圆周。 |
| `strokeWidth` | `AccessorValue<number>` | `0` | 边线宽度，单位为 CSS 像素。 |
| `visible` | `boolean` | `true` | 隐藏图层不参与渲染和拾取。 |
| `opacity` | `number` | `1` | 透明度，取值 `0` 到 `1`。 |
| `zIndex` | `number` | `0` | 越大越靠上。同值时后添加的图层靠上。 |
| `minVisibleZoom` | `number` | 无下限 | 最低可见缩放级别，包含端点。 |
| `maxVisibleZoom` | `number` | 无上限 | 最高可见缩放级别，包含端点。 |
| `pickable` | `boolean` | 有图层回调时为 `true`，否则为 `false` | 是否允许拾取要素。 |
| `onClick` | `(info: PickInfo) => void` | - | 点击命中要素时调用。 |
| `onHover` | `(info: PickInfo \| null) => void` | - | 接收悬停命中结果；指针移出要素时收到 `null`。 |

例如，设置 `elevation: { field: 'heightMeters', fallback: 100 }` 可按米设置柱体高程。

[打开柱体图层示例](https://l7.antv.vision/zh/examples/column-earthquake-depth/index.md)。

## `terrain`

用单个高程网格或 DEM 文件绘制带纹理或纯色的地形表面。

**最简案例**

安装 `geotiff` 后即可加载示例[高程文件](https://mdn.alipayobjects.com/afts/file/JaG-Qavs7MkAAAAAS0AAAAgAetugAQFr)和[地形晕渲贴图](https://mdn.alipayobjects.com/afts/file/LVABTphrpZAAAAAAR5AAAAgAetugAQFr)。`fitBounds` 会把快速开始的西湖视角移到阿尔卑斯山。

```typescript
import '@antv/l7/loaders/cog';

await map.addLayer({
  id: 'terrain-example',
  type: 'terrain',
  data: 'https://mdn.alipayobjects.com/afts/file/JaG-Qavs7MkAAAAAS0AAAAgAetugAQFr',
  image: 'https://mdn.alipayobjects.com/afts/file/LVABTphrpZAAAAAAR5AAAAgAetugAQFr',
});
map.fitBounds([[6.68, 45.58], [7.04, 46.08]], { padding: 20 });
```

**配置** · `TerrainLayerConfig`

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `id` | `string` | - | 必填，同一地图内图层 ID 唯一。 |
| `type` | `'terrain'` | - | 必填。选择此图层类型。 |
| `data` | `string \| TerrainData` | - | 必填。WGS84 DEM COG URL 或含 `bounds`、`width`、`height`、米制 `elevations` 的 `TerrainData`。 |
| `elevationScale` | `number` | `1` | 高程倍率。 |
| `maxSize` | `number` | `128` | COG 长边采样上限，单位为像素。 |
| `image` | `string \| TerrainImageData` | - | 贴图 URL 或含 `width`、`height`、RGBA `pixels` 的 `TerrainImageData`。 |
| `fill` | `ColorValue` | `#6c9f5d` | 无贴图时的颜色。 |
| `visible` | `boolean` | `true` | 隐藏图层不参与渲染和拾取。 |
| `opacity` | `number` | `1` | 透明度，取值 `0` 到 `1`。 |
| `zIndex` | `number` | `0` | 越大越靠上。同值时后添加的图层靠上。 |
| `minVisibleZoom` | `number` | 无下限 | 最低可见缩放级别，包含端点。 |
| `maxVisibleZoom` | `number` | 无上限 | 最高可见缩放级别，包含端点。 |

[打开地形图层示例](https://l7.antv.vision/zh/examples/terrain-elevation-scale/index.md)。

## `terrain-tile`

在内置墨卡托或地球视图中，按需加载 Terrarium XYZ 高程瓦片并生成地形网格。

**最简案例**

把 URL 换成浏览器可访问的 Terrarium 瓦片服务。倾斜视角可观察高低起伏。

```typescript
const terrain = await map.addLayer({
  id: 'terrain-example',
  type: 'terrain-tile',
  data: '/tiles/terrarium/{z}/{x}/{y}.png',
});
map.setPitch(45);
```

**配置** · `TerrainTileLayerConfig`

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `id` | `string` | - | 必填，同一地图内图层 ID 唯一。 |
| `type` | `'terrain-tile'` | - | 必填。选择此图层类型。 |
| `data` | `string` | - | 必填。含 `{z}`、`{x}`、`{y}` 的 Terrarium PNG URL 模板。 |
| `image` | `string` | - | 可选。同一 XYZ 网格的影像 URL 模板。 |
| `maxTileZoom` | `number` | `15` | 两个数据源共同支持的最高瓦片层级。 |
| `elevationScale` | `number` | `1` | 高程倍率。 |
| `fill` | `ColorValue` | `#6c9f5d` | 无影像时的颜色。 |
| `depthWrite` | `boolean` | `true` | 设为 `false` 时，后绘制的图层可叠加在地形上。 |
| `centerOnTerrain` | `boolean` | `false` | 开启后用相机中心处已绘制地形的高程作为垂直基准。 |
| `visible` | `boolean` | `true` | 隐藏图层不参与渲染和拾取。 |
| `opacity` | `number` | `1` | 透明度，取值 `0` 到 `1`。 |
| `zIndex` | `number` | `0` | 越大越靠上。同值时后添加的图层靠上。 |
| `minVisibleZoom` | `number` | 无下限 | 最低可见缩放级别，包含端点。 |
| `maxVisibleZoom` | `number` | 无上限 | 最高可见缩放级别，包含端点。 |

### `setElevationScale`

`terrain.setElevationScale(scale: number): void` 原地调整高程倍率。设为 `0` 时保留平面影像。

### `queryElevation`

`terrain.queryElevation(coordinates: [number, number]): number | null` 用 `[经度, 纬度]` 查询已绘制网格的原始高程（米）。它不应用高程倍率或垂直基准，也不会发起瓦片请求。对应地形尚未绘制时返回 `null`。

### `projectOnTerrain`

`terrain.projectOnTerrain(coordinates: [number, number], offset?: number): [number, number] | null` 将渲染地表上的锚点投影成相对地图容器的 CSS 像素。可选高度偏移 `offset` 以米计，默认为 `0`。方法会计入渲染时的高程倍率，对应瓦片未绘制时返回 `null`。

[打开地形瓦片图层示例](https://l7.antv.vision/zh/examples/terrain-relief-texture/index.md)。

## `model`

将 glTF、GLB 或内存中的三维模型放置在地图位置上。添加图层前需导入 `@antv/l7/loaders/model`，内存网格也一样。

**最简案例**

```typescript
import '@antv/l7/loaders/model';

await map.addLayer({
  id: 'model-example',
  type: 'model',
  data: 'https://mdn.alipayobjects.com/afts/file/_0KlToIkzzIAAAAAgBAAAAgAetugAQFr',
  coordinates: [120.148, 30.249],
});
```

**配置** · `ModelLayerConfig`

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `id` | `string` | - | 必填，同一地图内图层 ID 唯一。 |
| `type` | `'model'` | - | 必填。选择此图层类型。 |
| `data` | `string \| ModelData` | - | 必填。glTF 或 GLB URL，或含 `primitives` 的 `ModelData`。每个网格含 `positions`，可选 `indices`、`color`。 |
| `coordinates` | `[number, number] \| [number, number, number]` | - | 必填。`[经度, 纬度, 高度?]`，高度为米。 |
| `scale` | `number \| [number, number, number]` | `1` | 每个模型单位对应的米数，可统一设置或按 XYZ 轴分别设置。 |
| `rotation` | `[number, number, number]` | `[0, 0, 0]` | 模型 XYZ 轴的旋转度数。 |
| `tint` | `ColorValue` | `#ffffff` | 乘色。 |
| `animation` | `string` | - | 按名称循环播放 glTF 动画。 |
| `visible` | `boolean` | `true` | 隐藏图层不参与渲染和拾取。 |
| `opacity` | `number` | `1` | 透明度，取值 `0` 到 `1`。 |
| `zIndex` | `number` | `0` | 越大越靠上。同值时后添加的图层靠上。 |
| `minVisibleZoom` | `number` | 无下限 | 最低可见缩放级别，包含端点。 |
| `maxVisibleZoom` | `number` | 无上限 | 最高可见缩放级别，包含端点。 |
| `pickable` | `boolean` | 有图层回调时为 `true`，否则为 `false` | 是否允许拾取要素。 |
| `onClick` | `(info: PickInfo) => void` | - | 点击命中要素时调用。 |
| `onHover` | `(info: PickInfo \| null) => void` | - | 接收悬停命中结果；指针移出要素时收到 `null`。 |

[打开模型图层示例](https://l7.antv.vision/zh/examples/model-animated-ant/index.md)。

## `point-cloud`

按地图锚点绘制局部 XYZ 采样点，支持逐点着色和按距离调整细节。

**最简案例**

```typescript
import '@antv/l7/loaders/point-cloud';

await map.addLayer({
  id: 'point-cloud-example',
  type: 'point-cloud',
  data: 'https://mdn.alipayobjects.com/afts/file/jdYHRrJadRIAAAAARTAAAAgAetugAQFr',
  coordinates: [6.855, 45.828],
});
```

**配置** · `PointCloudLayerConfig`

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `id` | `string` | - | 必填，同一地图内图层 ID 唯一。 |
| `type` | `'point-cloud'` | - | 必填。选择此图层类型。 |
| `data` | `PointCloudData \| string` | - | 必填。PLY、LAS、LAZ URL 或 `PointCloudData`。内存 `positions` 是东、北、上三轴米制坐标，`colors` 是可选的逐点 RGB 或 RGBA 字节。 |
| `coordinates` | `[number, number] \| [number, number, number]` | - | 必填。局部原点对应的地图位置 `[经度, 纬度, 高度?]`。从文件 URL 加载时，原点的 XY 取文件包围盒中心，Z 取最低值。直接传入内存点云时不重新计算原点。 |
| `radius` | `number` | `1` | 点半径，单位为 CSS 像素；显示直径为半径的两倍。 |
| `fill` | `ColorValue` | `#61dafb` | 无逐点颜色时使用。 |
| `lod` | `boolean` | `false` | 随视距减少绘制点数。 |
| `visible` | `boolean` | `true` | 隐藏图层不参与渲染和拾取。 |
| `opacity` | `number` | `1` | 透明度，取值 `0` 到 `1`。 |
| `zIndex` | `number` | `0` | 越大越靠上。同值时后添加的图层靠上。 |
| `minVisibleZoom` | `number` | 无下限 | 最低可见缩放级别，包含端点。 |
| `maxVisibleZoom` | `number` | 无上限 | 最高可见缩放级别，包含端点。 |
| `pickable` | `boolean` | 有图层回调时为 `true`，否则为 `false` | 是否允许拾取要素。 |
| `onClick` | `(info: PickInfo) => void` | - | 点击命中要素时调用。 |
| `onHover` | `(info: PickInfo \| null) => void` | - | 接收悬停命中结果；指针移出要素时收到 `null`。 |

[打开点云图层示例](https://l7.antv.vision/zh/examples/point-cloud-ply/index.md)。

## `trips`

沿带时间戳的路径播放拖尾，也可停在指定时刻。

**最简案例**

```typescript
await map.addLayer({
  id: 'trips-example',
  type: 'trips',
  data: {
    type: 'FeatureCollection',
    features: [{
      type: 'Feature',
      geometry: { type: 'LineString', coordinates: [[120.12, 30.24], [120.15, 30.25], [120.17, 30.26]] },
      properties: { timestamps: [0, 10, 25] },
    }],
  },
  trailDuration: 8,
  speed: 2,
});
```

**配置** · `TripsLayerConfig`

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `id` | `string` | - | 必填，同一地图内图层 ID 唯一。 |
| `type` | `'trips'` | - | 必填。选择此图层类型。 |
| `data` | `DataInput` | - | 必填。`LineString`。 |
| `timestamps` | `AccessorValue<number[]>` | `properties.timestamps` | 递增的时间戳数组，每个坐标对应一个值。多条轨迹同步播放时，可减去同一个起始时间转成相对时间。 |
| `strokeWidth` | `AccessorValue<number>` | `2` | 轨迹线宽，单位为 CSS 像素。 |
| `stroke` | `AccessorValue<ColorValue>` | `#1890ff` | 线色。 |
| `trailDuration` | `number` | 总时长的 20% | 尾迹覆盖的时间，与 `timestamps` 同单位。 |
| `speed` | `number` | `1` | 每秒推进的时间单位。 |
| `currentTime` | `number` | 循环播放 | 固定在指定时间，省略时循环播放。 |
| `visible` | `boolean` | `true` | 隐藏图层不参与渲染和拾取。 |
| `opacity` | `number` | `1` | 透明度，取值 `0` 到 `1`。 |
| `zIndex` | `number` | `0` | 越大越靠上。同值时后添加的图层靠上。 |
| `minVisibleZoom` | `number` | 无下限 | 最低可见缩放级别，包含端点。 |
| `maxVisibleZoom` | `number` | 无上限 | 最高可见缩放级别，包含端点。 |
| `pickable` | `boolean` | 有图层回调时为 `true`，否则为 `false` | 是否允许拾取要素。 |
| `onClick` | `(info: PickInfo) => void` | - | 点击命中要素时调用。 |
| `onHover` | `(info: PickInfo \| null) => void` | - | 接收悬停命中结果；指针移出要素时收到 `null`。 |

案例以秒为单位，每秒推进 2 秒，保留 8 秒尾迹。用 `await map.updateLayer('trips-example', { currentTime: 10 })` 跳到指定时刻，传入 `{ currentTime: undefined }` 恢复循环。只想显示完整静态路线时，用[线图层](#line)。

[打开轨迹图层示例](https://l7.antv.vision/zh/examples/trips-scrubber/index.md)。

## `wind`

沿网格风场移动粒子，以动画呈现风速和风向。

**最简案例**

```typescript
await map.addLayer({
  id: 'wind-example',
  type: 'wind',
  data: 'https://mdn.alipayobjects.com/afts/file/1g7TTJPf7ZcAAAAAgBAAAAgAetugAQFr',
  particleCount: 800,
});
```

**配置** · `WindLayerConfig`

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `id` | `string` | - | 必填，同一地图内图层 ID 唯一。 |
| `type` | `'wind'` | - | 必填。选择此图层类型。 |
| `data` | `DataInput` | - | 必填。经纬度网格 `Point` 样本。 |
| `u` | `AccessorValue<number>` | `properties.u` | 东向风速，单位 m/s。 |
| `v` | `AccessorValue<number>` | `properties.v` | 北向风速，单位 m/s。 |
| `strokeWidth` | `AccessorValue<number>` | `2` | 粒子宽度，单位为 CSS 像素。 |
| `stroke` | `AccessorValue<ColorValue>` | `#1890ff` | 粒子颜色。 |
| `speedFactor` | `number` | `10000` | 模拟时间倍率，只改变粒子的运动速度，输入风速仍用 m/s。 |
| `trailLengthPixels` | `number` | `12` | 以参考屏幕速度换算尾迹的渐隐时间。设为 `0` 时只显示粒子。 |
| `particleCount` | `number` | `1200` | 粒子数量。 |
| `visible` | `boolean` | `true` | 隐藏图层不参与渲染和拾取。 |
| `opacity` | `number` | `1` | 透明度，取值 `0` 到 `1`。 |
| `zIndex` | `number` | `0` | 越大越靠上。同值时后添加的图层靠上。 |
| `minVisibleZoom` | `number` | 无下限 | 最低可见缩放级别，包含端点。 |
| `maxVisibleZoom` | `number` | 无上限 | 最高可见缩放级别，包含端点。 |

例如，设置 `u: { field: 'eastward', fallback: 0 }` 可从指定字段读取东向风速，单位为米每秒。

风场至少需要两条不同经度、两条不同纬度，以及一个四角都有样本的网格单元。设备性能有限时，可先用较少粒子。

[打开风场图层示例](https://l7.antv.vision/zh/examples/wind-global/index.md)。
