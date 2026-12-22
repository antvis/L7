# 组件配置

用 L7 的 `map.addComponent` 配置地图控件、弹窗、点位标记、比例尺和绘制组件。

案例沿用[快速开始](https://l7.antv.vision/zh/documentation/quickstart/index.md)中的 `map`。按用途查找组件见[组件总览](https://l7.antv.vision/zh/documentation/components/index.md)。

## `control`

在地图上方放置缩放、复位或自定义按钮。

**最简案例**

```typescript
await map.addComponent({ id: 'zoom-buttons', type: 'control', buttons: ['zoom-in', 'zoom-out'] });
```

**配置** · `ControlConfig`

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `id` | `string` | - | 必填，同一地图内组件 ID 唯一。 |
| `type` | `'control'` | - | 必填，选择地图控件。 |
| `position` | `ControlPosition` | `top-right` | 停靠位置：`top-left`、`top`、`top-right`、`bottom-left`、`bottom`、`bottom-right`、`left-top`、`left`、`left-bottom`、`right-top`、`right`、`right-bottom`。`left` 或 `right` 开头时竖排，其余横排。 |
| `buttons` | `ControlButtonGroup \| readonly ControlButtonGroup[]` | `['zoom-in', 'zoom-out']` | 可传一个按钮数组或多个分组数组。支持 `zoom-in`、`zoom-out`、`reset-view` 及自定义按钮。缩放按钮每次改变一级。`reset-view` 恢复初始相机。相机只读时，内置按钮禁用。 |
| `visible` | `boolean` | `true` | 是否显示组件。 |
| `offsetX` | `number` | `0` | 相对停靠位置的水平偏移，单位为 CSS 像素，向右为正。 |
| `offsetY` | `number` | `0` | 相对停靠位置的垂直偏移，单位为 CSS 像素，向下为正。 |

自定义按钮对象（`CustomControlButton`）需要 `id`、无障碍标签 `label`、`icon` 和 `onClick({ map, event })`。`icon` 可以是文本或 `HTMLElement`。

```typescript
await map.addComponent({
  id: 'custom-control',
  type: 'control',
  buttons: [{ id: 'home', label: 'West Lake', icon: '⌂', onClick: ({ map }) => map.setCenter([120.148, 30.249]) }],
});
```

[打开示例](https://l7.antv.vision/zh/examples/control-reset/index.md)。

## `popup`

在地图坐标上锚定纯文本或一个 DOM 元素。

**最简案例**

```typescript
await map.addComponent({
  id: 'place-popup',
  type: 'popup',
  coordinates: [120.148, 30.249],
  content: 'West Lake',
});
```

**配置** · `PopupConfig`

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `id` | `string` | - | 必填，同一地图内组件 ID 唯一。 |
| `type` | `'popup'` | - | 必填，选择弹窗。 |
| `coordinates` | `[number, number]` | - | 必填。经纬度视图用 `[经度, 纬度]`，平面视图用 `[x, y]`。 |
| `content` | `string \| HTMLElement` | - | 必填，纯文本或已有的 DOM 元素。 |
| `closeButton` | `boolean` | `true` | 是否显示关闭按钮。关闭时将 `visible` 设为 `false`。 |
| `interactive` | `boolean` | `true` | 是否接收指针事件。 |
| `visible` | `boolean` | `true` | 是否显示组件。 |
| `offsetX` | `number` | `0` | 相对弹窗锚点的水平偏移，单位为 CSS 像素，向右为正。 |
| `offsetY` | `number` | `0` | 相对弹窗锚点的垂直偏移，单位为 CSS 像素，向下为正。 |

弹窗跟随 `coordinates` 对应的地图位置。关闭按钮会隐藏弹窗，保留它的 ID 和配置。之后可用 `await map.updateComponent('place-popup', { visible: true })` 重新打开。字符串按纯文本显示。需要图片、链接或按钮时，传入组装好的 `HTMLElement`。点击图层后打开弹窗的例子见[拾取](https://l7.antv.vision/zh/documentation/advanced/picking/index.md)。

[打开示例](https://l7.antv.vision/zh/examples/popup-landmark/index.md)。

## `marker`

在地图坐标上放置默认图钉或自定义 DOM。Marker 适合上车点等少量可交互点位；批量点用 `icon` 或 `point` 图层，详情用 `popup`。

```typescript
await map.addComponent({
  id: 'pickup', type: 'marker', coordinates: [4.9, 52.37], draggable: true,
  icon: 'car', color: '#157a50', size: 32,
  onDragEnd({ coordinates, cancelled }) {
    if (!cancelled) console.log(coordinates);
  },
});
```

**配置** · `MarkerConfig`

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `id` | `string` | - | 必填，同一地图内组件 ID 唯一。 |
| `type` | `'marker'` | - | 必填，选择点位标记。 |
| `coordinates` | `[number, number]` | - | 必填。经纬度视图用当前底图基准的 `[经度, 纬度]`，笛卡尔视图用 `[x, y]`。 |
| `element` | `HTMLElement` | 默认图钉 | 自定义可交互内容时可用原生按钮或链接。 |
| `icon` | `MarkerIcon` | `'pin'` | 图钉内的符号：`pin`（圆点）、`flag`（旗帜）、`car`（汽车）、`parking`（字母 P）、`restaurant`（刀叉）。 |
| `color` | `string` | `'#1764d5'` | 内置图钉的 CSS 底色，图钉内的符号保持白色。 |
| `size` | `number` | `24` | 内置图钉的宽度，单位为 CSS 像素，高度等比缩放。 |
| `anchor` | `MarkerAnchor` | `'bottom'` | 对准坐标的位置：`center`、`top`、`bottom`、`left`、`right`、`top-left`、`top-right`、`bottom-left`、`bottom-right`。 |
| `offsetX` / `offsetY` | `number` | `0` | 偏移量，单位为 CSS 像素；向右 / 向下为正。 |
| `visible` | `boolean` | `true` | Globe 背面的标记会自动隐藏，不改变此配置。 |
| `draggable` | `boolean` | `false` | 独立视图（含 Globe）支持鼠标和触屏拖拽；外置底图的手势处理因适配器而异。 |
| `onClick` | `(event: MarkerClickEvent) => void` | - | 点击标记时触发，拖拽后不额外触发。 |
| `onDragStart` / `onDrag` | `(event: MarkerDragEvent) => void` | - | 分别在越过拖拽阈值和拖拽期间坐标变化时触发。 |
| `onDragEnd` | `(event: MarkerDragEndEvent) => void` | - | 拖拽完成或浏览器取消手势时触发一次。 |

传入 `element` 会替换整个默认图钉，`icon`、`color`、`size` 不影响自定义 DOM。

回调提供 `coordinates` 和 `originalEvent`。坐标随拖拽自动更新。拖出球面松手时保留最后一个有效坐标；浏览器取消手势时恢复起点，`onDragEnd` 返回 `cancelled: true`。可用 `map.updateComponent` 主动移动标记，或在 `onClick` 中更新独立的 Popup。Marker 是 DOM 叠加层，不包含在 `map.exportImage()` 中。

[拖动上车点](https://l7.antv.vision/zh/examples/marker-pickup/index.md) · [地球上的城市标记](https://l7.antv.vision/zh/examples/marker-globe/index.md)

## `scale`

显示当前视角下一段屏幕长度代表的实际距离。

**最简案例**

```typescript
await map.addComponent({ id: 'distance', type: 'scale', unit: 'metric' });
```

**配置** · `ScaleConfig`

| 配置 | 类型 | 默认值 | 用法和说明 |
| --- | --- | --- | --- |
| `id` | `string` | - | 必填，同一地图内组件 ID 唯一。 |
| `type` | `'scale'` | - | 必填，选择比例尺。 |
| `position` | `ControlPosition` | `bottom-left` | 停靠位置：`top-left`、`top`、`top-right`、`bottom-left`、`bottom`、`bottom-right`、`left-top`、`left`、`left-bottom`、`right-top`、`right`、`right-bottom`。`left` 或 `right` 开头时竖排，其余横排。 |
| `unit` | `ScaleUnit` | `metric` | `metric` 显示米或千米，`imperial` 显示英尺或英里。 |
| `maxWidth` | `number` | `100` | 最大长度，单位为 CSS 像素。纵向时限制高度。 |
| `visible` | `boolean` | `true` | 是否显示组件。 |
| `offsetX` | `number` | `0` | 相对停靠位置的水平偏移，单位为 CSS 像素，向右为正。 |
| `offsetY` | `number` | `0` | 相对停靠位置的垂直偏移，单位为 CSS 像素，向下为正。 |

比例尺随相机更新。[平面视图](https://l7.antv.vision/zh/documentation/basemaps/configuration/index.md#%E5%B9%B3%E9%9D%A2%E8%A7%86%E5%9B%BE)需要配置 `metersPerUnit` 才显示比例尺。

[打开示例](https://l7.antv.vision/zh/examples/scale-metric/index.md)。

## `draw`

在地图上绘制和编辑点、线、面、矩形与圆，并导入或导出 GeoJSON。

**最简案例**

```typescript
await map.addComponent({ id: 'editor', type: 'draw' });
```

工具栏、编辑、测量和吸附等选项见 [DrawConfig 配置](https://l7.antv.vision/zh/documentation/component/draw/index.md#drawconfig)。
