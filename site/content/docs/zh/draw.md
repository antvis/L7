# 地图绘制

使用 `draw` 组件在地图上创建和编辑点、线、面、矩形与圆，并通过 GeoJSON 读取或保存结果。可以先打开[交互绘制与编辑示例](/examples/draw-basic/)体验，完整配置见 [Draw API](/documentation/draw/configuration/)。

## 快速开始

以下 `map` 来自[快速开始](/documentation/quickstart/)。组件加载完成后即可使用内置工具栏。

```javascript
const draw = await map.addComponent({
  id: 'editor',
  type: 'draw',
  position: 'top-left',
  distance: { enabled: true, showSegment: true, showTotal: true },
  area: { enabled: true },
  history: { maxSize: 100 },
  keyboard: true,
});

draw.on('change', ({ data }) => {
  console.log(data);
});
```

默认工具栏包含选择、五种绘制、撤销、重做、删除和清空。设置 `controls: false` 可隐藏工具栏，完全通过 API 操作，参见[编程式绘制与导出](/examples/draw-programmatic/)。

> 每个 Map 同时只能添加一个 Draw 实例。需要重建时，先调用 `map.removeComponent(id)` 移除原实例。

## 选择绘制模式

使用 `setMode(mode, options?)` 切换模式。第二个参数只作用于本次模式，长期配置请使用 `modeOptions`。

| 模式 | 用途 |
| --- | --- |
| `select` | 选择、移动和编辑已有图形，默认模式 |
| `point` | 单击添加点，默认连续绘制 |
| `line` | 添加折线节点，双击、点击首节点或按 Enter 完成 |
| `polygon` | 添加多边形节点，双击、点击首节点或按 Enter 完成 |
| `rectangle` | 通过两个角点创建矩形 |
| `circle` | 通过圆心和半径创建圆 |
| `static` | 只展示数据，不允许选择或编辑 |

矩形和圆支持 `click-move`、`click-drag`、`click-move-or-drag` 三种交互方式。线和面也支持拖拽采样创建，可用 `dragSample` 配置采样距离和时间间隔。

```javascript
draw.setMode('circle', {
  interaction: 'click-move-or-drag',
  steps: 64,
});
```

设置 `editable: false` 可保留选择但禁止编辑。`multiple: false` 时，已有一个图形后不可继续绘制；`maxCount` 限制可通过绘制创建的图形数量。它们不限制数据 API 的导入数量。各图形的最少节点数、最多节点数和连续绘制行为可通过 `modeOptions` 配置。

## 绘制与编辑

### 鼠标与键盘

| 操作 | 方式 |
| --- | --- |
| 添加点或节点 | 单击地图 |
| 预览图形 | 移动鼠标 |
| 完成线或面 | 双击、点击首节点或按 Enter |
| 取消当前绘制 | Escape 或 `abortDrawing()` |
| 删除最后一个临时节点 | `removeLastPoint()` |
| 选择图形 | 在 `select` 模式单击图形 |
| 多选或取消单个选中 | Shift + 单击图形 |
| 框选并追加选中 | Shift + 在空白处拖拽 |
| 批量移动 | 拖拽任意已选中图形 |
| 移动图形或节点 | 选中后拖拽；节点编辑只作用于主选中项 |
| 插入节点 | 拖拽边的中点 |
| 删除节点 | 右键节点，保留最小有效节点数 |
| 删除选中图形 | Delete、Backspace、工具栏或 `deleteSelected()` |
| 撤销/重做 | Ctrl/Cmd + Z、Ctrl/Cmd + Shift + Z |

快捷键在地图容器获得焦点后生效。点击地图或绘制工具即可聚焦；`keyboard: false` 可关闭全部快捷键。

### 编辑与多选

矩形支持角点调整，圆支持圆心和半径调整。通过 `edit` 可分别关闭整体拖拽、节点拖拽、中点插点和节点删除。交互示例见[图形与节点编辑](/examples/draw-editing/)和[矩形与圆](/examples/draw-shapes/)。

多选后，`getSelected()` 仍返回主选中项，`getSelectedIds()` 和 `getSelectedFeatures()` 返回全部选中项。也可用 `selectFeatures(ids)` 替换选中集，最后一个有效 ID 会成为主选中项。

批量移动只记录一次历史；任一图形校验失败，整批移动都会回滚。Delete 和 `deleteSelected()` 删除全部选中项。设置 `boxSelect: false` 可关闭框选。

### 触屏交互

触屏默认开启，支持单指点击、双击完成、图形和节点拖拽。`touchBuffer` 默认 25 CSS 像素；第二指不会接管当前绘制或编辑。

运行时设置 `touchEnabled: false` 可禁用触屏交互。组件销毁时会恢复地图原有的 `touch-action`。

## GeoJSON 数据

使用数据 API 导入、读取、覆盖或删除要素：

```javascript
const ids = draw.add(featureOrCollection);
const feature = draw.get(ids[0]);
const all = draw.getAll();

draw.set(savedFeatureCollection);
draw.delete(ids[0]);
draw.deleteAll();
draw.setFeatureProperty(ids[0], 'name', '重点区域');
```

创建和编辑支持 `Point`、`MultiPoint`、`LineString`、`MultiLineString`、`Polygon`、`MultiPolygon`。Multi 图形可整体拖拽，也可编辑指定 part/ring 的节点和中点，导出时保留原 Multi 类型。[Multi 数据导入与编辑示例](/examples/draw-multi/)展示了这三种 Multi 几何。

公开数据不会包含临时节点、中点、辅助线或选中状态。`get()` 和 `getAll()` 返回副本；设置 `bbox: true` 时，导出要素包含 `bbox`。

矩形和圆以 `Polygon` 导出，`properties.drawType` 区分类型。圆额外保留 `properties.center` 和 `properties.radius`（米）。

## 历史记录

历史默认开启，可用 `history: false` 关闭，`history.maxSize` 默认 100。历史记录覆盖创建、编辑、删除、清空、数据覆盖和属性更新。

```javascript
draw.undo();
draw.redo();
console.log(draw.canUndo(), draw.canRedo());
```

`undo()` 和 `redo()` 返回是否恢复成功。工具栏和快捷键操作见[撤销、重做与快捷键](/examples/draw-history/)。

## 几何约束

使用 `constraints` 限制可创建或编辑的几何：

```javascript
await map.updateComponent('editor', {
  constraints: {
    allowSelfIntersection: false,
    minLength: 100,
    maxLength: 5000,
    minArea: 1000,
    maxArea: 1000000,
    minRadius: 50,
    maxRadius: 5000,
    containWithin: boundaryFeature,
    preventIntersectionWith: protectedFeatures,
  },
});
```

长度单位为米，面积单位为平方米。内置约束同时作用于创建和编辑，并在自定义 `validate` 之前执行。校验失败时不会提交编辑，并触发包含原因的 `error` 事件。

- `allowSelfIntersection: false` 检查整个 Feature 的跨 part/ring 交叉。
- `containWithin` 允许边界接触，但不允许进入孔或穿越外边界。
- `preventIntersectionWith` 包含边界接触和完全包含。
- 批量移动中任一选中图形违反约束，整批移动都不会提交。

自定义校验和面积显示见[面、面积与校验](/examples/draw-polygon/)。

## 吸附

设置 `snapping` 后，可将新增或拖拽的位置吸附到节点、边、中点或指定角度：

```javascript
await map.updateComponent('editor', {
  snapping: {
    toCoordinate: true,
    toLine: true,
    toMidpoint: true,
    toDegree: { degree: 45, backTracking: false },
    toCustom: (position) => null,
    showGuides: true,
    coordinateTolerance: 12,
    lineTolerance: 10,
    filter: (feature) => feature.properties?.snapIgnore !== true,
  },
});
```

默认吸附当前绘制数据，也可通过 `snapping.data` 提供 `FeatureCollection`、`Feature[]` 或动态数据函数。节点吸附优先于边吸附，容差单位为 CSS 像素。

`toMidpoint` 可独立开启；`toDegree` 在未命中其他吸附时约束新增节点角度，`backTracking` 控制是否允许回退；`toCustom` 优先于内置吸附。

设置 `showGuides: true` 显示参考点和参考线，`styles.snapColor` 设置颜色；通过 `snap`、`unsnap` 事件监听状态变化。完整交互见[高级吸附示例](/examples/draw-snapping/)。

## 提示与样式

`helper` 默认开启，可替换各阶段提示或完全关闭：

```javascript
await map.updateComponent('editor', {
  helper: {
    draw: '单击开始',
    drawContinue: '继续添加节点',
    drawFinish: '双击或按 Enter 完成',
  },
});

draw.setHelper('自定义提示');
```

通过 `styles` 设置普通、悬停、选中、预览、节点和测量样式，通过 `iconColor`、`activeIconColor` 设置 SVG 工具栏图标颜色：

```javascript
await map.updateComponent('editor', {
  iconColor: '#64748b',
  activeIconColor: '#ff5500',
  styles: {
    normalColor: '#1677ff',
    activeColor: '#ff5500',
    activeFill: '#ff550033',
    lineWidth: 3,
    pointRadius: 6,
    measurementColor: '#111827',
  },
});
```

动态更新效果见[自定义绘制主题](/examples/draw-style/)，距离显示见[线与距离测量](/examples/draw-line/)。更多配置、方法和事件见 [Draw API](/documentation/draw/configuration/)。
