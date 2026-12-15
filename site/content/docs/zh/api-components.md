# 组件 API

用 `Map` 添加和管理控件、弹窗及比例尺。示例中的 `map` 来自[快速开始](/documentation/quickstart/)。

## Map 上的组件方法

| 方法 | 用途 |
| --- | --- |
| [`addComponent`](#addcomponent) | 添加控件、弹窗或比例尺 |
| [`getComponent`](#getcomponent) | 按 ID 查找组件 |
| [`updateComponent`](#updatecomponent) | 更新组件配置 |
| [`removeComponent`](#removecomponent) | 移除组件 |

### `addComponent`

`map.addComponent(config: ControlConfig | PopupConfig | ScaleConfig)`

等待地图初始化，返回 `Promise<Control | Popup | Scale>`，具体返回类型由配置的 `type` 决定。相同 ID 重复添加时 Promise 拒绝。

`type` 支持 `control`、`popup` 和 `scale`。

```typescript
const control = await map.addComponent({ id: 'navigation', type: 'control' });
```

### `getComponent`

`map.getComponent(id: string): Control | Popup | Scale | undefined`

按 ID 查找当前实例。未添加或已移除时返回 `undefined`。用 `options` 读取配置。

```typescript
console.log(map.getComponent('navigation')?.options.visible);
```

### `updateComponent`

`map.updateComponent(id: string, patch: ControlUpdate | PopupUpdate | ScaleUpdate)`

浅合并补丁并返回同一实例的 Promise。各更新类型允许修改原配置中除 `id` 和 `type` 外的字段。按目标组件类型传入补丁。ID 不存在时 Promise 拒绝。

```typescript
await map.updateComponent('navigation', { visible: false });
```

### `removeComponent`

`map.removeComponent(id: string): boolean`

移除组件并销毁其 DOM 和监听器。ID 存在时返回 `true`，否则返回 `false`。

```typescript
const removed = map.removeComponent('navigation');
```

## 公用选项

| 字段 | 用法 |
| --- | --- |
| `id: string` | 必填，同一地图内组件 ID 唯一。 |
| `visible?: boolean` | 默认 `true`。 |
| `offsetX?: number` | 默认 0，向右的 CSS 像素数。 |
| `offsetY?: number` | 默认 0，向下的 CSS 像素数。 |

`control` 和 `scale` 的 `position` 接收 `top-left`、`top`、`top-right`、`bottom-left`、`bottom`、`bottom-right`、`left-top`、`left`、`left-bottom`、`right-top`、`right`、`right-bottom`。`left` 或 `right` 开头时竖排，其余横排。

## ControlConfig

| 字段 | 用法 |
| --- | --- |
| `type` | 必填，`'control'`。 |
| `position` | 默认 `top-right`。 |
| `buttons` | 一个按钮组或多个分组，默认 `['zoom-in', 'zoom-out']`。支持 `reset-view` 恢复初始相机。 |

```typescript
await map.addComponent({ id: 'zoom-buttons', type: 'control', buttons: ['zoom-in', 'zoom-out'] });
```

自定义按钮需要 `id`、无障碍标签 `label`、`icon` 和 `onClick({ map, event })`。`icon` 可以是文本或 `HTMLElement`。

```typescript
await map.addComponent({
  id: 'custom-control',
  type: 'control',
  buttons: [{ id: 'home', label: 'West Lake', icon: '⌂', onClick: ({ map }) => map.setCenter([120.148, 30.249]) }],
});
```

## PopupConfig

| 字段 | 用法 |
| --- | --- |
| `type` | 必填，`'popup'`。 |
| `coordinates` | 必填，`[经度, 纬度]`，平面视图中为 `[x, y]`。 |
| `content` | 必填，纯文本字符串或 `HTMLElement`。 |
| `closeButton` | 默认 `true`。关闭时将 `visible` 设为 `false`。 |
| `interactive` | 是否接收指针事件，默认 `true`。 |

```typescript
await map.addComponent({
  id: 'place-popup',
  type: 'popup',
  coordinates: [120.148, 30.249],
  content: 'West Lake',
});
```

## ScaleConfig

| 字段 | 用法 |
| --- | --- |
| `type` | 必填，`'scale'`。 |
| `position` | 默认 `bottom-left`。 |
| `unit` | `metric`（默认）或 `imperial`。平面视图坐标距离按米计算。 |
| `maxWidth` | 默认 100 CSS 像素，竖排时限制高度。 |

```typescript
await map.addComponent({ id: 'distance', type: 'scale', unit: 'metric' });
```

需要更新已有弹窗或控件时，使用 [`updateComponent`](#updatecomponent)。更多交互用法见[地图组件指南](/documentation/components/)。
