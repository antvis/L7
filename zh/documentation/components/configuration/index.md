# 组件配置

用 L7 的 `map.addComponent` 配置缩放和复位控件、弹窗与比例尺，查找位置、偏移、按钮动作和单位等选项。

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

[打开示例](https://l7.antv.vision/zh/examples/control-reset/)。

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

[打开示例](https://l7.antv.vision/zh/examples/popup-landmark/)。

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

[打开示例](https://l7.antv.vision/zh/examples/scale-metric/)。
