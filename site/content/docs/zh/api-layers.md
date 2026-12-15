# 图层 API

通过 `Map` 添加、更新、移除和拾取图层。本页示例复用[快速开始](/documentation/quickstart/)中的 `map` 和点集合，后者在这里称为 `points`。

## Map 上的图层方法

| 方法 | 用途 |
| --- | --- |
| [`addLayer`](#addlayer) | 构建并添加图层 |
| [`getLayer`](#getlayer) | 按 ID 查找图层 |
| [`updateLayer`](#updatelayer) | 更新图层配置 |
| [`setData`](#setdata) | 替换图层数据 |
| [`addFeatureInteraction`](#addfeatureinteraction) | 绑定悬停提示或单选样式 |
| [`setFeatureStates`](#setfeaturestates) | 批量覆盖要素的颜色或可见性 |
| [`removeLayer`](#removelayer) | 移除图层 |
| [`pick`](#pick) | 按画布像素拾取 |

### `addLayer`

`map.addLayer(configOrLayer: LayerConfig | Layer, display?: LayerDisplayOptions): Promise<Layer>`

等待地图初始化，按调用顺序构建图层。`id` 必须唯一。第二个参数的显示选项优先于配置中的同名字段。图层构建失败时 Promise 拒绝。传入 `CogLayerConfig` 时，返回的类型还包含 [`queryPixel`](/api/layer-types/#querypixel)。

```typescript
await map.addLayer({ id: 'places', type: 'point', data: points }, { zIndex: 10 });
```

### `getLayer`

`map.getLayer(id: string): Layer | undefined`

按 ID 返回当前图层实例。图层还未添加完成或已移除时返回 `undefined`。

```typescript
const visible = map.getLayer('places')?.visible;
```

### `updateLayer`

`map.updateLayer(id: string, patch: LayerUpdate): Promise<Layer>`

浅合并配置，保留 `id` 和 `type`。嵌套字段传入完整的新值。一般先构建新图层，成功后在原位置替换旧实例。只更新 `zIndex`、`minVisibleZoom` 或 `maxVisibleZoom` 时直接更新，配置式和实例式图层都支持。ID 不存在或更新失败时 Promise 拒绝。

```typescript
const layer = await map.updateLayer('places', { radius: 12 });
```

### `setData`

`map.setData(id: string, data: LayerDataInput): Promise<Layer>`

替换配置式图层的 `data` 并返回更新后的图层。数据类型由图层决定，例如点图层可用 `DataInput`，矢量瓦片用 URL 模板。`bitmap` 使用 `updateLayer(id, { image })` 替换影像。

```typescript
await map.setData('places', '/example-data/cities.geojson');
```

### `addFeatureInteraction`

`map.addFeatureInteraction(id: string, options: FeatureInteractionOptions): () => void`

为已添加并启用拾取的图层绑定悬停提示、悬停样式和单选样式。三项独立启用。`tooltip` 接受属性字段名或返回纯文本的回调。`hover` 和 `selection` 接受 `fill` 和 `stroke`，需要图层支持要素高亮和拾取 ID。同一要素同时命中时，选中样式优先。移出要素后清除悬停样式，应用通过 `setFeatureStates()` 设置的样式与可见性会保留。调用返回的函数可清除高亮并移除提示。替换或移除图层时绑定自动销毁。

### `setFeatureStates`

`map.setFeatureStates(layerId: string, updates: ReadonlyMap<FeatureId, FeatureState | null>): void`

适用于 `point`、`polygon`、`line`、`arc` 和 `mvt`。普通图层依次使用 `featureId`、GeoJSON `feature.id` 或行号。点和面可覆盖 `fill`，已配置描边的点和面可覆盖 `stroke`，线和弧线可覆盖 `stroke`。每项更新替换该 ID 的覆盖值。传入 `null` 恢复默认样式，`visible: false` 会同时隐藏要素并跳过拾取。

MVT 使用 [`promoteId`](/api/layer-types/#mvt) 指定的字段或瓦片要素 ID。用拾取结果的 `featureId` 更新状态，同一源图层中 ID 相同的片段共享状态，瓦片重载后会重新应用。覆盖值属于当前图层实例。

```typescript
map.setFeatureStates('areas', new Map([
  ['selected', { fill: '#00aaff' }],
  ['excluded', { visible: false }],
]));
```

### `removeLayer`

`map.removeLayer(id: string): boolean`

按 ID 移除并销毁已添加的图层。找到时返回 `true`，ID 不存在时返回 `false`。

```typescript
const removed = map.removeLayer('places');
```

### `pick`

`map.pick(pixel: [number, number]): PickInfo | null`

使用相对于画布左上角的物理像素，从叠放顶层向下找首个可见、可拾取且位于遮罩范围内的命中。`PickInfo` 包含 `layer`、`featureIndex`、`x`、`y`、CSS 像素 `pixel`、可为空的地图坐标 `coordinate` 和 `properties`。图层提供要素标识时还返回 `featureId`。无命中时返回 `null`。

```typescript
await map.addLayer({ id: 'pickable-places', type: 'point', data: points, pickable: true });
const pixel = map.project([120.148, 30.249]);
if (pixel) {
  const dpr = window.devicePixelRatio || 1;
  console.log(map.pick([pixel[0] * dpr, pixel[1] * dpr])?.properties);
}
```

## 从 type 查找选项

`LayerConfig` 是各图层配置的联合类型。每个配置需要唯一 `id` 和 `type`。数据、样式字段和示例见[各类图层配置](/api/layer-types/)。

### `LayerDisplayOptions`

| 字段 | 用法 |
| --- | --- |
| `zIndex` | 默认 0，越大越靠上。同值时后添加的图层靠上。 |
| `minVisibleZoom` | 最低可见级别，包含端点。省略表示无下限。 |
| `maxVisibleZoom` | 最高可见级别，包含端点。省略表示无上限。 |

绘制、遮罩与拾取使用同一可见范围。瓦片配置中的 `minTileZoom` 和 `maxTileZoom` 用于选择瓦片层级。

```typescript
await map.updateLayer('places', { zIndex: 10, minVisibleZoom: 6, maxVisibleZoom: 18 });
```

### `AccessorValue`

图层的 `radius`、`fill` 等字段可接收常量、`({ properties, index }) => value` 函数，或由 `field`、`scale`、`fallback` 组成的 `ChannelSpec`。颜色用十六进制字符串或 0 到 1 的 RGBA 元组。比例尺支持 `identity`、`linear`、`sqrt`、`log`、`quantize`、`threshold`、`ordinal`。详见[数据驱动样式](/documentation/layers/style/)。

```typescript
await map.updateLayer('places', { radius: { field: 'radius', fallback: 5 } });
```

### `LayerSpec`

`LayerSpec` 用于 JSON 配置，可保存常量和字段映射。运行时函数、事件回调和 `DataTable` 使用 `LayerConfig`。外部 JSON 需要应用校验后再传给 `addLayer`。参见[可序列化图层](/documentation/advanced/layer-spec/)。

```typescript
import type { LayerSpec } from '@antv/l7';

const spec: LayerSpec = { id: 'saved-places', type: 'point', data: '/places.geojson' };
const json = JSON.stringify(spec);
```

## 自定义图层

`Layer` 接口需要 `id`、`visible`、`pickable` 和下面的方法。通过 `map.addLayer(layer)` 注册实例，由地图调用生命周期方法。

| 成员 | 用法 |
| --- | --- |
| `build(context, signal?)` | 使用 `context.device` 和 `context.viewport` 分配 GPU 资源。可返回 Promise，使用 `signal` 中止资源加载。 |
| `draw(renderPass, viewport)` | 每次重绘时提交绘制。 |
| `pick(pixel, viewport)` | 返回命中索引，无命中时返回 `null`。 |
| `destroy()` | 释放图层资源。 |
| `getFeatureProperties?(index)` | 为拾取结果提供派生属性。 |
| `context.invalidate()` | 动画、数据或异步资源变化后请求下一帧。 |

```typescript
import type { Layer } from '@antv/l7';

const layer: Layer = {
  id: 'custom',
  visible: true,
  pickable: false,
  build() {},
  draw() {},
  pick: () => null,
  destroy() {},
};
await map.addLayer(layer);
```
