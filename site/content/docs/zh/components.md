# 地图组件

`map.addComponent(config)` 支持三种组件：控件（`control`）、弹窗（`popup`）和比例尺（`scale`）。组件是地图上的 DOM 元素，有独立的 `id`，可随时更新或移除。

## 缩放与重置按钮

```javascript
await map.addComponent({
  id: 'navigation',
  type: 'control',
  position: 'right-top',
  offsetX: -12,
  offsetY: 12,
  buttons: [['zoom-in', 'zoom-out'], ['reset-view']],
});
```

`buttons` 可以是一组按钮，也可以是多组。默认显示放大和缩小，每次改变一级。`reset-view` 恢复 L7 初始化完成时的视角。自定义按钮用 `{ id, label, icon, onClick }`，其中 `icon` 可以是文字或 DOM 元素，回调收到 `{ map, event }`。

默认位置为 `top-right`。用 `left` 或 `right` 开头的位置时按钮纵向排列，用 `top` 或 `bottom` 开头时横向排列。偏移量使用 CSS 像素，向右、向下为正。全部位置见 [组件 API](/api/components/)。

## 显示弹窗

```javascript
await map.addComponent({
  id: 'place-popup',
  type: 'popup',
  coordinates: [120.148, 30.249],
  content: '西湖',
  offsetY: -12,
  closeButton: true,
});
```

弹窗跟随 `coordinates` 对应的地图位置。关闭按钮会隐藏弹窗，保留它的 ID 和配置。之后可用 `await map.updateComponent('place-popup', { visible: true })` 重新打开。字符串按纯文本显示。需要图片、链接或按钮时，传入组装好的 `HTMLElement`。点击图层后打开弹窗的例子见[拾取](/documentation/advanced/picking/)。

## 添加比例尺

```javascript
await map.addComponent({
  id: 'distance',
  type: 'scale',
  position: 'bottom-left',
  offsetX: 12,
  offsetY: -12,
  unit: 'metric',
  maxWidth: 100,
});
```

`metric` 显示米或千米，`imperial` 显示英尺或英里。比例尺根据当前视角更新。`cartesian` 视图配置 `metersPerUnit` 后显示比例尺。`maxWidth` 表示比例尺的最大 CSS 像素长度，纵向时限制高度。

## 更新与移除

`addComponent` 会等待地图就绪。用 `getComponent(id)` 查找组件，`updateComponent(id, patch)` 修改可更新字段，`removeComponent(id)` 将其从地图移除。调用 `map.destroy()` 时，地图会移除所有组件。

```javascript
await map.updateComponent('place-popup', { visible: true });
map.removeComponent('place-popup');
```
