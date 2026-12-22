# 地图绘制

Draw 用于在地图上绘制、编辑和测量图形，并以 GeoJSON 读写数据。以下示例沿用[快速开始](https://l7.antv.vision/zh/documentation/quickstart/index.md)中的 `map`。

## 快速开始

```javascript
const draw = await map.addComponent({
  id: 'editor',
  type: 'draw',
});

draw.on('change', ({ data }) => {
  console.log(data);
});
```

## 配置

### DrawConfig

传给 `map.addComponent()`。每张地图只能添加一个 Draw 实例。

| 配置 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `id` | `string` | 必填 | 组件 ID。 |
| `type` | `'draw'` | 必填 | 固定为 `'draw'`。 |
| `data` | `FeatureCollection` | 空集合 | 初始 GeoJSON 数据。 |
| [`mode`](#mode) | `DrawMode` | `'edit'` | 初始工具：`'edit'`、`'select'`、`'point'`、`'line'`、`'polygon'`、`'rectangle'`、`'circle'`、`'static'`。 |
| `visible` | `boolean` | `true` | 设为 `false` 隐藏图形和工具栏，并暂停 Draw 输入；不清空数据。 |
| [`buttons`](#工具栏) | `readonly DrawControlItem[]` | 默认按钮 | 工具栏按钮及顺序；空数组 `[]` 隐藏工具栏。 |
| `position` | `ControlPosition` | `'top-left'` | `'top-left'`、`'top'`、`'top-right'`、`'bottom-left'`、`'bottom'`、`'bottom-right'`、`'left-top'`、`'left'`、`'left-bottom'`、`'right-top'`、`'right'`、`'right-bottom'`。 |
| `offsetX` | `number` | `0` | 水平偏移，单位为 CSS 像素，向右为正。 |
| `offsetY` | `number` | `0` | 垂直偏移，单位为 CSS 像素，向下为正。 |
| `iconColor` | `string` | `'#344252'` | 普通图标颜色。 |
| `activeIconColor` | `string` | `'#1764d5'` | 当前工具的图标颜色。 |
| [`keyboard`](#keyboard) | `boolean` | `true` | 是否启用 Draw 快捷键。 |
| `autoSelect` | `boolean` | `true` | 绘制完成并回到 `edit` 或 `select` 时，选中新图形。 |
| `maxCount` | `number` | 不限 | 绘制可创建的图形数量上限。已有要素计入，但不限制导入。设为 `1` 可限制为单图形。 |
| [`modeOptions`](#modeoptions) | `DrawModes` | 各工具的默认设置 | 分别配置 `point`、`line`、`polygon`、`rectangle`、`circle`。 |
| [`constraints`](#constraints) | `DrawConstraintOptions` | 无限制 | 长度、面积、半径、边界与相交限制。 |
| [`measure`](#measure) | `DrawMeasureOptions` | 关闭 | 线长和面积标注。 |
| [`history`](#history) | `number` | `100` | 可保留的历史快照数；`0` 关闭撤销和重做。 |
| [`snapping`](#snapping) | `false \| DrawSnappingOptions` | 关闭 | 顶点、边、中点和角度吸附。 |
| [`hints`](#hints) | `false \| DrawHintOptions` | 内置提示 | 绘制提示文案；`false` 隐藏。 |
| [`styles`](#styles) | `DrawStyleOptions` | 内置样式 | 图形、手柄、标签和吸附参考线的样式。 |

用 [`draw.update()`](#update) 更新配置。更新为**浅合并**：传入的子对象会整体替换，例如更新 `snapping` 时，需要一并传入要保留的吸附设置。

### `mode`

`mode` 决定当前用户操作是选择、绘制，还是仅查看。运行时通过 [`draw.setMode()`](#setmode) 切换工具。

| 值 | 行为 |
| --- | --- |
| `'edit'` | 选择、移动、编辑和删除图形，允许清空、撤销和重做。默认模式。 |
| `'select'` | 只选择图形，支持多选和框选；不会显示编辑手柄或允许修改已有图形。 |
| `'point'` | 点击放置一个点，默认可连续放置。 |
| `'line'` | 添加节点绘制折线。 |
| `'polygon'` | 添加顶点绘制多边形。 |
| `'rectangle'` | 用两个对角点定义矩形。 |
| `'circle'` | 用圆心和圆周上一点定义圆。 |
| `'static'` | 只展示图形，不显示工具栏、不接管地图输入。仍可用数据 API。 |

`edit` 和 `select` 之间切换时保留选中项。完成非连续绘制后，回到最近使用的 `edit` 或 `select`；如果未使用过这两个工具，回到 `edit`。从 `select` 进入绘制时，删除、清空、撤销和重做仍不可通过内置按钮或快捷键使用。数据和历史 API 不受模式限制。

```javascript
draw.update({ mode: 'static' });
```

### 工具栏

默认按钮依次为 `edit`、`select`、`point`、`line`、`polygon`、`rectangle`、`circle`、`undo`、`redo`、`delete`、`clear`。用顶层 `buttons` 自定义按钮和顺序。自定义按钮复用 [Control 按钮格式](https://l7.antv.vision/zh/documentation/components/configuration/index.md#control) `{ id, label, icon, onClick }`，其回调可以调用 Draw 公开 API。

```javascript
draw.update({
  buttons: ['edit', 'polygon', 'undo'],
  position: 'top-right',
  offsetX: -12,
  offsetY: 12,
});
```

### `keyboard`

`keyboard` 只控制 Draw 的快捷键，不禁用鼠标、触屏、Shift 框选或底图快捷键。使用快捷键前，先让地图获得焦点。

| 操作 | 鼠标或键盘 |
| --- | --- |
| 添加点或节点 | 单击地图；移动鼠标预览草稿。 |
| 完成线或面 | 节点足够后，双击、点击首节点或按 Enter。 |
| 取消绘制或清除选中 | Escape；有草稿时先取消草稿。 |
| 选择图形 | 在 `edit` 或 `select` 模式下单击图形；单击空白处清除选中。 |
| 切换单个选中项 | Shift + 单击图形。 |
| 框选并追加选中 | Shift + 从空白处拖出选框。 |
| 移动图形或顶点 | 拖动选中图形或主选中项的顶点。 |
| 插入或删除顶点 | 拖动边的中点插入；右键顶点删除。 |
| 删除选中图形 | Delete 或 Backspace。 |
| 撤销、重做 | Ctrl/Cmd + Z、Ctrl/Cmd + Shift + Z。 |

```javascript
draw.update({ keyboard: false });
```

### `modeOptions`

`modeOptions` 是一个对象，以绘制工具名为键，值是该工具的配置对象。只写需要自定义的工具，其余沿用默认配置。`edit`、`select` 和 `static` 不是绘制工具，不放进 `modeOptions`。

```javascript
draw.update({
  modeOptions: {
    point: { continueDrawing: false },
    line: {
      interaction: 'drag',
      dragSample: { distance: 16, interval: 50 },
    },
    polygon: { minPoints: 4, maxPoints: 12 },
    rectangle: { interaction: 'click-or-drag' },
    circle: { steps: 48 },
  },
});
```

| 字段 | 类型 | 适用工具 | 默认值与说明 |
| --- | --- | --- | --- |
| `continueDrawing` | `boolean` | 所有绘制工具 | 点为 `true`，其他为 `false`。完成后是否保留当前工具；达到 `maxCount` 时退出。 |
| `interaction` | `DrawGesture` | 线、面、矩形、圆 | 默认 `'click'`；可选 `'drag'`（拖绘）或 `'click-or-drag'`（两者皆可）。 |
| `minPoints` | `number` | 线、面 | 最少节点数，线默认 `2`，面默认 `3`。 |
| `maxPoints` | `number` | 线、面 | 最多节点数，默认不限。达到上限时尝试完成。 |
| `dragSample.distance` | `number` | 拖绘线、面 | 采样点的最小间距，默认 `12` CSS 像素。 |
| `dragSample.interval` | `number` | 拖绘线、面 | 采样的最小时间间隔，默认 `40` 毫秒。 |
| `steps` | `number` | 圆 | `64`；输出多边形的边数，最少 3。 |
| `validate` | `(feature: Feature, context: DrawValidationContext) => DrawValidationResult` | 所有绘制工具 | 默认无。`(feature, { mode, phase })` 返回布尔值或 `{ valid, reason }`。 |

`phase` 为 `provisional`（添加临时节点）、`finish`（完成绘制）或 `commit`（提交编辑）。矩形和圆各使用两个位置，不配置节点数。要临时覆盖工具设置，使用 `setMode(mode, options)`。

### `constraints`

绘制和编辑时校验几何；`data`、`add()` 和 `set()` 导入的要素不经过这些交互约束。

| 字段 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `allowSelfIntersection` | `boolean` | `true` | 是否允许线或面自相交。 |
| `minLength` | `number` | 不限 | 线的最小总长，单位为米。 |
| `maxLength` | `number` | 不限 | 线的最大总长，单位为米。 |
| `minArea` | `number` | 不限 | 面的最小总面积，单位为平方米，扣除孔洞。 |
| `maxArea` | `number` | 不限 | 面的最大总面积，单位为平方米，扣除孔洞。 |
| `minRadius` | `number` | 不限 | 圆的最小半径，单位为米。 |
| `maxRadius` | `number` | 不限 | 圆的最大半径，单位为米。 |
| `containWithin` | `Extract<Geometry, { type: 'Polygon' \| 'MultiPolygon' }>` | 无 | `Polygon` 或 `MultiPolygon` 几何。可以接触边界，但不能越界或进入孔洞。 |
| `preventIntersectionWith` | `FeatureCollection` | 无 | 不得与此 `FeatureCollection` 内的要素相交，包括接触和包含。 |

```javascript
draw.update({ constraints: { allowSelfIntersection: false, minArea: 1000 } });
```

### `measure`

传入对象（包括 `{}`）开启对应标注，传 `false` 或省略则关闭。

| 字段 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `distance` | `false \| DrawDistanceOptions` | 关闭 | 线长标注。 |
| `area` | `false \| DrawAreaOptions` | 关闭 | 多边形、矩形和圆的面积标注。 |

```javascript
draw.update({
  measure: {
    distance: { showSegment: false, showTotal: true },
    area: { showWhen: ['selected'] },
  },
});
```

`update()` 替换整个 `measure`。只关闭线长并继续显示面积时，传入 `measure: { distance: false, area: {} }`。

#### `measure.distance`

| 字段 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `showSegment` | `boolean` | `true` | 显示各段长度。 |
| `showTotal` | `boolean` | `false` | 显示总长。 |
| `showWhen` | `readonly DrawMeasureState[]` | `['unselected', 'selected', 'draft']` | 显示线长的状态。 |
| `format` | `(meters: number) => string` | 公制格式 | 自定义线长文本。 |

#### `measure.area`

| 字段 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `showWhen` | `readonly DrawMeasureState[]` | `['unselected', 'selected', 'draft']` | 显示面积的状态。 |
| `format` | `(squareMeters: number) => string` | 公制格式 | 自定义面积文本。 |

### `history`

保留的历史快照数，默认 `100`。设为 `0` 会清空记录并关闭撤销和重做。

```javascript
draw.update({ history: 30 });
```

### `snapping`

`snapping: {}` 开启顶点和边吸附，`snapping: false` 关闭。吸附距离与选择图形的命中容差独立。

| 字段 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `toCoordinate` | `boolean` | `true` | 吸附顶点。 |
| `toLine` | `boolean` | `true` | 吸附边。 |
| `toMidpoint` | `boolean` | `false` | 吸附边中点，不依赖 `toLine`。 |
| `coordinateTolerance` | `number` | `12` | 顶点和中点吸附距离，单位为 CSS 像素。 |
| `lineTolerance` | `number` | `10` | 边吸附距离，单位为 CSS 像素。 |
| `toDegree` | `{ degree: number; backTracking?: boolean }` | 关闭 | 传对象开启角度吸附。 |
| `toDegree.degree` | `number` | 开启时必填 | 屏幕角度步长，单位为度。 |
| `toDegree.backTracking` | `boolean` | `false` | 是否允许反向吸附。 |
| `showGuides` | `boolean` | `false` | 显示吸附点和参考线。 |
| `data` | `FeatureCollection \| ((position: Position) => FeatureCollection)` | Draw 当前要素 | 外部目标集合或返回集合的函数。 |
| `filter` | `(feature: Feature) => boolean` | 不做额外过滤 | 返回 `true` 则保留候选要素。 |
| `toCustom` | `(position: Position) => Position \| null` | 无 | 自定义结果优先；返回 `null` 回退到内置吸附。 |

```javascript
draw.update({ snapping: { toLine: false, toMidpoint: true, showGuides: true } });
```

### `hints`

`hints: false` 隐藏所有提示。传对象可替换默认文案。

| 字段 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `draw` | `string` | `Click to start.` | 开始绘制前。 |
| `drawContinue` | `string` | `Click to add a vertex.` | 继续添加节点时。 |
| `drawFinish` | `string` | `Double-click or Enter to finish. Esc to cancel.` | 草稿可完成时。 |
| `edit` | `string` | 无 | 选中可编辑图形时。 |

```javascript
draw.update({ hints: { draw: '单击开始', drawFinish: '双击完成' } });
```

### `styles`

`Color` 字段用于点填充、线颜色和面描边。图形的 `Fill` 字段只用于面填充。尺寸以 CSS 像素计。

| 字段 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `normalColor` | `ColorValue` | `'#1677ff'` | 未选中图形的颜色。 |
| `normalFill` | `ColorValue` | `'#1677ff44'` | 未选中面的填充颜色。 |
| `activeColor` | `ColorValue` | `'#d97706'` | 选中图形的颜色。 |
| `activeFill` | `ColorValue` | `'#f59e0b55'` | 选中面的填充颜色。 |
| `hoverColor` | `ColorValue` | `normalColor` | 悬停图形的颜色。 |
| `hoverFill` | `ColorValue` | `normalFill` | 悬停面的填充颜色。 |
| `draftColor` | `ColorValue` | `activeColor` | 草稿图形的颜色。 |
| `draftFill` | `ColorValue` | `activeFill` | 草稿面的填充颜色。 |
| `lineWidth` | `number` | `2` | 线与面的描边宽度。 |
| `pointRadius` | `number` | `5` | 点半径。 |
| `vertexColor` | `ColorValue` | `'#f59e0b'` | 编辑手柄的填充颜色。 |
| `handleStrokeColor` | `ColorValue` | `'#d97706'` | 编辑手柄的描边颜色。 |
| `handleRadius` | `number` | `5` | 编辑手柄的半径。 |
| `midpointColor` | `ColorValue` | `'#ffffff'` | 边中点手柄的颜色。 |
| `midpointRadius` | `number` | `4` | 边中点手柄的半径。 |
| `measurementColor` | `ColorValue` | `'#1f2937'` | 测量文字的颜色。 |
| `measurementHaloColor` | `ColorValue` | `'#ffffff'` | 测量文字的光晕颜色。 |
| `measurementFontSize` | `number` | `12` | 测量文字的字号。 |
| `snapColor` | `ColorValue` | `'#06b6d4'` | 吸附点和参考线。 |

```javascript
draw.update({ styles: { activeColor: '#dc2626', activeFill: '#dc262633', lineWidth: 3 } });
```

## API

`draw.id`、`draw.type`、`draw.options` 是只读属性。用 `getMode()` 读取当前工具；`options.mode` 是配置值，不随工具栏切换自动变化。以下示例用 `'lake'`、`'park'` 指代已存在的要素 ID。

| 方法 | 用途 |
| --- | --- |
| [`update()`](#update)、[`destroy()`](#destroy) | 更新配置或销毁组件。 |
| [`setMode()`](#setmode)、[`getMode()`](#getmode)、[`getModeState()`](#getmodestate) | 切换工具、读取当前工具或草稿状态。 |
| [`appendCoordinates()`](#appendcoordinates)、[`removeLastPoint()`](#removelastpoint)、[`finishDrawing()`](#finishdrawing)、[`abortDrawing()`](#abortdrawing) | 操作当前绘制草稿。 |
| [`add()`](#add)、[`get()`](#get)、[`getAll()`](#getall)、[`set()`](#set) | 增加、读取、导出或替换数据。 |
| [`delete()`](#delete)、[`deleteSelected()`](#deleteselected)、[`deleteAll()`](#deleteall)、[`setFeatureProperty()`](#setfeatureproperty) | 删除图形或更新业务属性。 |
| [`selectFeature()`](#selectfeature)、[`selectFeatures()`](#selectfeatures)、[`clearSelection()`](#clearselection) | 更新选中集合。 |
| [`getPrimary()`](#getprimary)、[`getSelectedIds()`](#getselectedids)、[`getSelectedFeatures()`](#getselectedfeatures) | 读取选中项。 |
| [`canUndo()`](#canundo)、[`canRedo()`](#canredo)、[`undo()`](#undo)、[`redo()`](#redo) | 查询或操作历史。 |
| [`on()`](#on)、[`off()`](#off)、[`setHint()`](#sethint) | 订阅事件或覆盖提示。 |

### `update()`

同步浅合并配置，不可更改 `id` 或 `type`。

```javascript
draw.update({ visible: false });
```

### `destroy()`

释放 Draw 资源。通过 `map.addComponent()` 创建时，推荐用 `map.removeComponent(draw.id)`，同时从地图注销组件。

```javascript
draw.destroy();
```

### `setMode()`

设置当前工具，取消未完成的绘制。可选的第二个参数覆盖该次绘制会话的 `modeOptions` 设置。

```javascript
draw.setMode('polygon', { maxPoints: 6 });
```

### `getMode()`

返回当前工具，例如 `'select'` 或 `'polygon'`。

```javascript
const mode = draw.getMode();
```

### `getModeState()`

有未提交草稿时返回 `'drawing'`，否则返回 `'ready'`。

```javascript
const drawing = draw.getModeState() === 'drawing';
```

### `appendCoordinates()`

向当前绘制工具追加 `[经度, 纬度]` 坐标。点立即提交；其他工具可用 `finishDrawing()` 提交。

```javascript
draw.setMode('line');
draw.appendCoordinates([[120.14, 30.25], [120.16, 30.26]]);
```

### `removeLastPoint()`

移除草稿的最后一个节点，不修改已提交的图形。

```javascript
draw.removeLastPoint();
```

### `finishDrawing()`

校验并提交当前草稿，返回新要素。无草稿或校验失败时返回 `undefined`。

```javascript
const feature = draw.finishDrawing();
```

### `abortDrawing()`

放弃当前草稿，保留已提交的数据。

```javascript
draw.abortDrawing();
```

### `add()`

添加 GeoJSON `Feature` 或 `FeatureCollection`，返回新增要素的 ID 数组。

```javascript
const [id] = draw.add({
  type: 'Feature', properties: {}, geometry: { type: 'Point', coordinates: [120.14, 30.25] },
});
```

### `get()`

按 ID 读取要素副本；找不到时返回 `undefined`。

```javascript
const feature = draw.get('lake');
```

### `getAll()`

返回当前已提交数据的 `FeatureCollection` 副本。仅当本次传入 `bbox: true` 时，为导出的各要素计算包围盒。

```javascript
const data = draw.getAll({ bbox: true });
```

### `set()`

用传入的 `FeatureCollection` 替换全部数据。

```javascript
draw.set({ type: 'FeatureCollection', features: [] });
```

### `delete()`

按一个 ID 或 ID 数组删除要素。

```javascript
draw.delete('lake');
```

### `deleteSelected()`

删除所有选中的要素。

```javascript
draw.deleteSelected();
```

### `deleteAll()`

清空已提交的要素和选中项。

```javascript
draw.deleteAll();
```

### `setFeatureProperty()`

更新一个要素的业务属性，不替换其他属性。

```javascript
draw.setFeatureProperty('lake', 'name', '西湖');
```

### `selectFeature()`

将选中集合替换为指定要素，不切换工具。在 `static` 模式下无效。

```javascript
draw.selectFeature('lake');
```

### `selectFeatures()`

替换选中集合，最后一个有效 ID 为主选中项。在 `static` 模式下无效。

```javascript
draw.selectFeatures(['lake', 'park']);
```

### `clearSelection()`

取消所有选中项，不删除要素。

```javascript
draw.clearSelection();
```

### `getPrimary()`

返回主选中要素；没有选中项时返回 `undefined`。

```javascript
const primary = draw.getPrimary();
```

### `getSelectedIds()`

返回所有选中要素的 ID。

```javascript
const ids = draw.getSelectedIds();
```

### `getSelectedFeatures()`

返回所有选中要素的副本。

```javascript
const selected = draw.getSelectedFeatures();
```

### `canUndo()`

返回当前是否可以撤销。

```javascript
const canUndo = draw.canUndo();
```

### `canRedo()`

返回当前是否可以重做。

```javascript
const canRedo = draw.canRedo();
```

### `undo()`

恢复上一份历史快照；成功返回 `true`。

```javascript
draw.undo();
```

### `redo()`

恢复上一次撤销的改动；成功返回 `true`。

```javascript
draw.redo();
```

### `on()`

监听 Draw 事件。需要保存数据或同步业务状态时，优先监听 `change`。

```javascript
draw.on('change', ({ action, data }) => console.log(action, data));
```

#### 事件

| 类别 | 事件 | 何时使用 |
| --- | --- | --- |
| 数据 | `change` | 已提交数据发生变化；读取 `data` 或按 `action` 区分操作。 |
| 数据 | `create`、`update`、`delete`、`clear` | 监听绘制完成、交互编辑、删除或清空。`delete` 和 `clear` 的 `features` 包含被移除的要素。 |
| 绘制 | `drawstart`、`drawend`、`drawabort` | 监听草稿开始、正常提交或取消。`drawend` 提供新要素。 |
| 选中 | `select`、`deselect`、`selectionchange` | 监听单个要素的选中或取消，或读取完整选中集合。 |
| 编辑 | `dragstart`、`dragging`、`dragend`、`vertexadd`、`vertexremove` | 监听拖动或顶点增删。 |
| 吸附 | `snap`、`unsnap` | 读取吸附或脱离时的 `position`。 |
| 模式 | `modechange` | 工具切换时读取 `mode`。 |
| 生命周期 | `ready`、`destroy` | Draw 准备就绪或销毁。 |
| 错误 | `error` | 读取错误；几何校验失败时还可读取校验 `phase`。 |

回调总是包含 `mode`（事件触发时的模式）和 `data`（已提交的 `FeatureCollection`）。按事件提供的字段还有 `action`、`feature`、`features`、`vertex`、`position`、`error`、`phase`。`selectionchange` 的 `feature` 是主选中项，`features` 是全部选中项。

完成绘制时依次触发 `drawend`、`create` 和 `change`。无论通过工具栏、快捷键还是直接调用 API，删除时先触发 `delete` 再触发 `change`；清空时先触发 `clear` 再触发 `change`。若选中集合变化，会先触发 `selectionchange`。`add()`、`set()` 导入数据不触发 `create`。

- `change.action`：`create`、`add`、`set`、`delete`、`clear`、`propertychange`、`undo`、`redo`、`move`、`changeCoordinates`、`addVertex`、`removeVertex`。
- `update.action`：`move`、`changeCoordinates`。

### `off()`

移除监听器，传入注册时的同一个函数引用。

```javascript
const log = ({ data }) => console.log(data);
draw.on('change', log);
draw.off('change', log);
```

### `setHint()`

用字符串或 DOM 元素覆盖当前提示文案，不开启被 `hints: false` 关闭的提示。

```javascript
draw.setHint('单击添加顶点');
```

## 常用场景

### 编辑与多选

在 `edit` 和 `select` 中，Shift + 单击增减选中项；在空白处 Shift + 拖动将框内图形加到选中集合。在 `edit` 中拖动选中图形可移动整组；只有主选中项显示顶点手柄。若应用只允许选择而不允许编辑，将初始模式设为 `select`，且不要在工具栏中提供 `edit` 按钮。

```javascript
draw.setMode('edit');
draw.selectFeatures(['lake', 'park']); // park 是主选中项
```

### 触屏

单指轻触添加节点或选中图形，拖动手柄编辑。线和面节点足够后，可轻触首节点或再次轻触末节点完成。无需额外配置。

### 编程绘制

隐藏内置工具栏后，仍可从自己的按钮调用绘制 API。与 `add()` 导入不同，`finishDrawing()` 会运行绘制校验。

```javascript
draw.update({ buttons: [] });
draw.setMode('line');
draw.appendCoordinates([[120.14, 30.25], [120.16, 30.26]]);
const feature = draw.finishDrawing();
```

### 导入与导出 GeoJSON

支持 `Point`、`MultiPoint`、`LineString`、`MultiLineString`、`Polygon` 和 `MultiPolygon`。矩形和圆导出为 `Polygon`，由 `properties.drawType` 区分；圆保留 `properties.center` 和 `properties.radius`（米）。草稿、参考线和选中状态不导出。

```javascript
draw.set({
  type: 'FeatureCollection',
  features: [{
    type: 'Feature', id: 'lake', properties: { name: '西湖' },
    geometry: { type: 'Point', coordinates: [120.148, 30.249] },
  }],
});
const saved = draw.getAll();
```
