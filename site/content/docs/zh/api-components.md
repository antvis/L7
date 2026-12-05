# 组件 API

通过 `Map` 管理三种组件。每个组件用 `type` 识别配置，用 `id` 查找实例。

## Map 上的组件方法

| 方法 | 行为 |
| --- | --- |
| `addComponent(config)` | 等待地图就绪。返回组件实例的 Promise。相同 ID 只能添加一次。 |
| `getComponent(id)` | 返回组件实例，找不到时为 `undefined`。 |
| `updateComponent(id, patch)` | 浅合并选项，返回同一实例的 Promise。找不到该 ID 时拒绝。 |
| `removeComponent(id)` | 移除组件并返回 `true`。ID 不存在时返回 `false`。 |

实例的 `options` 可读取当前配置。`ControlUpdate`、`PopupUpdate`、`ScaleUpdate` 是各自的可更新字段类型，更新时保留 `id` 和 `type`。更完整的示例见[地图组件](/documentation/components/)。

## 公用选项

| 字段 | 类型 | 默认值 / 说明 |
| --- | --- | --- |
| `id` | `string` | 必填，同一地图内组件 ID 唯一。 |
| `visible` | `boolean` | 默认 `true`。 |
| `offsetX`、`offsetY` | `number` | 默认 `0` CSS 像素，正值向右或向下。 |

`control` 和 `scale` 还有 `position: ControlPosition`。支持 `top-left`、`top`、`top-right`、`bottom-left`、`bottom`、`bottom-right`、`left-top`、`left`、`left-bottom`、`right-top`、`right`、`right-bottom`。

## ControlConfig

`type: 'control'`。`position` 默认 `top-right`。`buttons` 接受一个 `ControlButtonGroup` 或多个分组，默认是 `['zoom-in', 'zoom-out']`。第三种内置按钮 `reset-view` 恢复初始相机状态。自定义按钮 `CustomControlButton` 需要 `id`、`label`、`icon` 和 `onClick({ map, event })`。

## PopupConfig

`type: 'popup'`。`coordinates` 为必填坐标对，`content` 为必填字符串或 `HTMLElement`。`closeButton` 默认 `true`，点击后将 `visible` 设为 `false`。

## ScaleConfig

`type: 'scale'`。`position` 默认 `bottom-left`，`unit` 默认 `metric`，也可设为 `imperial`。`maxWidth` 默认 100 CSS 像素，根据摆放方向限制宽度或高度。平面视图用坐标距离作为米制距离。
