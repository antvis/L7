# Draw API

`draw` 是 L7 的地图绘制组件，通过 `map.addComponent()` 创建。公开数据使用 GeoJSON，相关类型均可从 `@antv/l7` 导入。示例中的 `map` 来自[快速开始](/documentation/quickstart/)，交互用法见[地图绘制指南](/documentation/draw/)。

## 创建组件

```typescript
const draw = await map.addComponent({ id: 'editor', type: 'draw' });
```

> 每个 Map 同时只允许一个 Draw 实例，重复添加会抛出错误；移除原实例后可重新添加。

### DrawConfig

| 字段 | 类型与默认值 | 说明 |
| --- | --- | --- |
| `id`、`type` | `string`、`'draw'` | 必填组件标识与类型 |
| `data` | `FeatureCollection` | 初始数据 |
| `mode` | `DrawMode`，默认 `'select'` | 初始模式 |
| `controls` | `DrawControlItem[] \| false` | 按钮及顺序；`false` 隐藏工具栏 |
| `visible` | `boolean`，默认 `true` | 同时控制工具栏与绘制图层 |
| `position`、`offsetX`、`offsetY` | 同 [Control](/documentation/components/configuration/#control) | 工具栏位置与偏移 |
| `editable` | `boolean`，默认 `true` | 是否允许编辑 |
| `autoActive` | `boolean`，默认 `true` | 完成后自动选中新图形 |
| `multiple` | `boolean`，默认 `true` | `false` 时，已有一个图形后不可继续绘制；不限制数据 API 导入 |
| `maxCount` | `number` | 可通过绘制创建的最大图形数量；不限制数据 API 导入 |
| `pointerTolerance` | `number`，默认 `10` | 鼠标节点和图形命中容差，CSS 像素 |
| `touchEnabled` | `boolean`，默认 `true` | 是否响应触屏绘制与编辑，可运行时更新 |
| `touchBuffer` | `number`，默认 `25` | 触屏命中容差，CSS 像素 |
| `boxSelect` | `boolean`，默认 `true` | 是否允许 Shift + 空白拖拽框选 |
| `modeOptions` | `Partial<Record<DrawGeometryMode, DrawModeOptions>>` | 各绘制模式的长期配置 |
| `edit` | `DrawEditOptions` | 整体拖拽、节点拖拽、中点与删除开关 |
| `distance`、`area` | `DrawDistanceOptions`、`DrawAreaOptions` | 测量显示与格式化 |
| `constraints` | `DrawConstraintOptions` | 自相交、长度、面积、半径、包含与禁止相交约束 |
| `snapping` | `false \| DrawSnappingOptions` | 吸附，默认关闭 |
| `history` | `false \| DrawHistoryOptions` | 历史记录，默认开启，最多 100 条 |
| `keyboard` | `boolean`，默认 `true` | 快捷键开关 |
| `helper` | `boolean \| DrawHelperOptions` | 绘制提示，默认开启 |
| `styles` | `DrawStyleOptions` | 图形、节点、参考线与测量样式 |
| `iconColor`、`activeIconColor` | `string` | SVG 图标普通色与激活色 |
| `bbox` | `boolean`，默认 `false` | 导出时写入要素包围盒 |

`DrawMode` 为 `'select' | 'point' | 'line' | 'polygon' | 'rectangle' | 'circle' | 'static'`，`DrawGeometryMode` 为其中除 `'select'` 和 `'static'` 外的五种绘制模式。

默认工具栏按钮依次为 `select`、`point`、`line`、`polygon`、`rectangle`、`circle`、`undo`、`redo`、`delete`、`clear`。`controls` 也可接收自定义按钮，格式见[组件 API](/documentation/components/configuration/#control)。

数据 API 支持 `Point`、`MultiPoint`、`LineString`、`MultiLineString`、`Polygon` 和 `MultiPolygon`。Multi 图形按 part/ring 编辑节点，导出保持原几何类型；交互说明见[地图绘制](/documentation/draw/)和 [Multi 编辑示例](/examples/draw-editing/)。

### DrawModeOptions

通过 `modeOptions` 设置长期配置，或在 `setMode(mode, options)` 中设置本次模式的临时配置。同名字段以 `setMode` 的临时配置为准。

| 字段 | 类型与默认值 | 说明 |
| --- | --- | --- |
| `minPoints`、`maxPoints` | `number` | 最少和最多节点数；点、线、面、矩形/圆的默认最少节点数分别为 1、2、3、2 |
| `continueDrawing` | `boolean` | 完成后是否保持当前绘制模式；点默认 `true`，其余默认 `false` |
| `interaction` | `DrawInteraction`，默认 `'click-move'` | 可选 `'click-move'`、`'click-drag'`、`'click-move-or-drag'` |
| `steps` | `number`，默认 `64` | 圆的边数，最小为 3 |
| `dragSample` | `{ distance?: number; interval?: number }` | 拖拽采样距离与间隔，默认分别为 12 CSS 像素、40 毫秒 |
| `validate` | `(feature, { mode, phase }) => DrawValidationResult` | 自定义几何校验 |

`DrawValidationResult` 为 `boolean | { valid: boolean; reason?: string }`。无效编辑不提交，并触发 `error`。

`validate` 的第二个参数为 `DrawValidationContext`：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `mode` | `DrawGeometryMode` | 当前绘制模式 |
| `phase` | `DrawValidationPhase` | 校验阶段：`'provisional' \| 'commit' \| 'finish'` |

`provisional` 在拖拽预览和绘制节点实时校验中触发，`commit` 在节点插点、删点或移动提交时触发，`finish` 在完成绘制时触发。

```typescript
draw.setMode('polygon', {
  minPoints: 3,
  maxPoints: 20,
});
```

### DrawEditOptions

以下开关默认均为 `true`，`editable: false` 会禁用整组编辑能力。

| 字段 | 说明 |
| --- | --- |
| `draggable` | 是否允许整体拖拽图形 |
| `coordinates.draggable` | 是否允许拖拽节点 |
| `coordinates.midpoints` | 是否显示中点并允许拖拽插点 |
| `coordinates.deletable` | 是否允许右键删除节点 |

### 测量选项

`DrawDistanceOptions` 用于线和 MultiLineString，`DrawAreaOptions` 用于面和 MultiPolygon。测量功能默认关闭，需设置 `enabled: true`。

| 字段 | 适用配置 | 类型与默认值 | 说明 |
| --- | --- | --- | --- |
| `enabled` | `distance`、`area` | `boolean`，默认 `false` | 是否显示测量结果 |
| `showSegment` | `distance` | `boolean`，默认 `true` | 是否显示分段长度 |
| `showTotal` | `distance` | `boolean`，默认 `false` | 是否显示总长度 |
| `showWhen` | `distance`、`area` | `DrawVisibility[]`，默认 `['normal', 'active']` | 在普通或选中状态显示 |
| `format` | `distance` | `(meters: number) => string` | 自定义长度格式 |
| `format` | `area` | `(squareMeters: number) => string` | 自定义面积格式 |

### DrawConstraintOptions

| 字段 | 类型与默认值 | 说明 |
| --- | --- | --- |
| `allowSelfIntersection` | `boolean`，默认 `true` | 设为 `false` 时禁止线/面自相交 |
| `minLength`、`maxLength` | `number` | 线或 MultiLineString 的总长度限制，单位米 |
| `minArea`、`maxArea` | `number` | 面或 MultiPolygon 的总面积限制，单位平方米，外环减孔 |
| `minRadius`、`maxRadius` | `number` | 圆半径限制，单位米 |
| `containWithin` | `Feature` | 要求坐标和线段位于指定 Polygon/MultiPolygon 内，且不进入孔 |
| `preventIntersectionWith` | `FeatureCollection \| Feature[]` | 禁止与指定图形相交，包含边界接触和完全包含 |

内置约束先于自定义 `validate` 执行，并应用于创建预览、绘制节点、编辑提交和最终完成阶段；失败时触发包含原因的 `error`，该节点不会被添加。批量移动中任一图形校验失败，整批移动都会回滚。

### DrawSnappingOptions

| 字段 | 类型与默认值 | 说明 |
| --- | --- | --- |
| `toCoordinate` | `boolean`，默认 `true` | 吸附节点 |
| `toLine` | `boolean`，默认 `true` | 吸附边 |
| `toMidpoint` | `boolean`，默认 `false` | 吸附边中点，可独立开启 |
| `toDegree` | `{ degree: number; backTracking?: boolean }` | 按角度间隔吸附新增节点；`backTracking` 默认 `false` |
| `toCustom` | `(position) => Position \| null` | 自定义吸附，返回 `null` 时继续内置吸附 |
| `showGuides` | `boolean`，默认 `false` | 显示吸附参考点和参考线 |
| `coordinateTolerance`、`lineTolerance` | `number` | 节点/边容差，默认分别为 `12`、`10` CSS 像素 |
| `filter` | `(feature: Feature) => boolean` | 过滤可参与吸附的图形 |
| `data` | `'draw' \| FeatureCollection \| Feature[] \| function` | 吸附数据，默认 `'draw'`；函数接收当前位置并返回数据 |

吸附顺序为自定义、节点/边/中点、未命中时的角度吸附。`styles.snapColor` 控制参考样式，`snap` 和 `unsnap` 通知状态变化。

### DrawHelperOptions

`helper: false` 关闭提示；传入对象可替换默认文案。

| 字段 | 说明 |
| --- | --- |
| `draw` | 开始绘制前 |
| `drawContinue` | 继续添加节点时 |
| `drawFinish` | 可以完成绘制时 |
| `edit` | 选中可编辑图形时 |

### DrawStyleOptions

颜色使用 `ColorValue`，即十六进制字符串或 0 到 1 的 RGBA 元组。未设置回退色时，预览使用选中色，悬停使用普通色。

| 字段 | 默认值 | 说明 |
| --- | --- | --- |
| `normalColor` | `'#1677ff'` | 普通图形描边和点颜色 |
| `activeColor` | `'#d97706'` | 选中图形描边和点颜色 |
| `hoverColor` | `normalColor` | 悬停图形描边和点颜色 |
| `draftColor` | `activeColor` | 预览图形描边和点颜色 |
| `normalFill` | `'#1677ff44'` | 普通面填充 |
| `activeFill` | `'#f59e0b55'` | 选中面填充 |
| `hoverFill` | `normalFill` | 悬停面填充 |
| `draftFill` | `activeFill` | 预览面填充 |
| `lineWidth` | `2` | 线宽，CSS 像素 |
| `pointRadius` | `5` | 点半径，CSS 像素 |
| `vertexColor` | `'#f59e0b'` | 节点颜色 |
| `midpointColor` | `'#ffffff'` | 中点颜色 |
| `handleStrokeColor` | `'#d97706'` | 节点和中点描边 |
| `handleRadius`、`midpointRadius` | `5`、`4` | 节点和中点半径，CSS 像素 |
| `measurementColor` | `'#1f2937'` | 测量文字颜色 |
| `measurementHaloColor` | `'#ffffff'` | 测量文字光晕颜色 |
| `measurementFontSize` | `12` | 测量文字字号 |
| `snapColor` | `'#06b6d4'` | 吸附参考点和参考线颜色 |

## 继承成员

Draw 继承 `BaseComponent`，除自身方法外还提供以下公开成员：

| 成员 | 说明 |
| --- | --- |
| `draw.id: string` | 只读组件 ID |
| `draw.type: 'draw'` | 只读组件类型 |
| `draw.options: Readonly<DrawConfig>` | 当前完整配置 |
| `draw.update(patch: DrawUpdate): void` | 同步浅合并配置；业务代码通常使用 `map.updateComponent()` |
| `draw.destroy(): void` | 销毁实例；业务代码通常使用 `map.removeComponent()`，同时从 Map 注销 |

`DrawUpdate` 为 `Partial<Omit<DrawConfig, 'id' | 'type'>>`，因此更新补丁不能修改 `id` 和 `type`。直接调用 `update()` 时同样采用浅合并，嵌套配置需传入完整的新值。

## 方法

### 模式与当前绘制

| 方法签名 | 说明 |
| --- | --- |
| `draw.setMode(mode: DrawMode, options?: DrawModeOptions): void` | 切换模式；临时配置只作用于本次模式，切换前放弃未完成图形 |
| `draw.getMode(): DrawMode` | 返回当前模式 |
| `draw.getModeState(): DrawModeState` | 返回 `'ready' \| 'drawing'` |
| `draw.finishDrawing(): Feature \| undefined` | 完成有效图形；无草稿或校验失败时返回 `undefined` |
| `draw.abortDrawing(): void` | 放弃未完成图形 |
| `draw.removeLastPoint(): void` | 删除最后一个临时节点 |
| `draw.appendCoordinates(coordinates: Position[]): void` | 以程序方式追加节点；点立即提交，其余类型可再调用 `finishDrawing()` |

```typescript
draw.setMode('line');
draw.appendCoordinates([[120.14, 30.25], [120.16, 30.26]]);
const feature = draw.finishDrawing();
```

### 数据

`FeatureId` 为要素的 `id`。添加数据时，无 ID 的要素会自动生成 ID，重复 ID 会抛出错误。读取方法返回副本，修改返回值不会直接改变组件数据。

| 方法签名 | 说明 |
| --- | --- |
| `draw.add(input: Feature \| FeatureCollection): FeatureId[]` | 添加数据并返回新增要素 ID |
| `draw.get(id: FeatureId): Feature \| undefined` | 按 ID 返回要素副本 |
| `draw.getAll(): FeatureCollection` | 返回完整数据副本 |
| `draw.set(data: FeatureCollection): void` | 覆盖全部数据 |
| `draw.delete(ids: FeatureId \| readonly FeatureId[]): void` | 删除指定要素 |
| `draw.deleteAll(): void` | 清空数据 |
| `draw.deleteSelected(): void` | 删除全部选中要素 |
| `draw.setFeatureProperty(id: FeatureId, property: string, value: unknown): void` | 更新一个业务属性 |

矩形和圆以 `Polygon` 导出，`properties.drawType` 区分类型。圆额外保留 `properties.center` 和 `properties.radius`（米）。设置 `bbox: true` 时，读取结果包含 `bbox`。

### 选择

| 方法签名 | 说明 |
| --- | --- |
| `draw.selectFeature(id: FeatureId): void` | 替换为单个选中项并进入可编辑状态 |
| `draw.selectFeatures(ids: readonly FeatureId[]): void` | 替换选中集，最后一个有效 ID 为主选中项 |
| `draw.deselectFeature(): void` | 取消全部选择 |
| `draw.getSelected(): Feature \| undefined` | 返回主选中项 |
| `draw.getSelectedIds(): FeatureId[]` | 返回全部选中 ID |
| `draw.getSelectedFeatures(): Feature[]` | 返回全部选中项 |

节点编辑只作用于主选中项，整体拖拽和删除作用于全部选中项。

### 历史

| 方法签名 | 说明 |
| --- | --- |
| `draw.canUndo(): boolean` | 是否可撤销 |
| `draw.canRedo(): boolean` | 是否可重做 |
| `draw.undo(): boolean` | 撤销并返回是否恢复成功 |
| `draw.redo(): boolean` | 重做并返回是否恢复成功 |

历史记录覆盖创建、编辑、删除、清空、数据覆盖和属性更新。`history: false` 时，上述方法始终返回 `false`。

### 事件与提示

| 方法签名 | 说明 |
| --- | --- |
| `draw.on(event: DrawEventName, handler: DrawEventHandler): void` | 注册事件监听 |
| `draw.off(event: DrawEventName, handler: DrawEventHandler): void` | 移除监听，需传入同一个函数引用 |
| `draw.setHelper(content: string \| HTMLElement): void` | 覆盖当前提示内容，持续生效直到再次调用 |

## 事件

| 分类 | 事件 |
| --- | --- |
| 生命周期 | `ready`、`destroy`、`modechange` |
| 绘制 | `drawstart`、`drawend`、`drawabort` |
| 数据 | `create`、`update`、`delete`、`clear`、`change` |
| 选择 | `select`、`deselect`、`selectionchange` |
| 吸附 | `snap`、`unsnap` |
| 编辑 | `dragstart`、`dragging`、`dragend`、`vertexadd`、`vertexremove` |
| 错误 | `error` |

所有回调接收 `DrawEventPayload`，包含以下字段：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `mode` | `DrawMode` | 事件触发时的模式 |
| `data` | `FeatureCollection` | 当前公开数据 |
| `action` | `string` | `change` 或 `update` 的具体动作，取值见下 |
| `feature` | `Feature` | 相关要素；`selectionchange` 中为主选中项 |
| `features` | `Feature[]` | 相关要素集合；`selectionchange` 中为全部选中项 |
| `vertex` | `Position` | 相关节点坐标 |
| `position` | `Position` | 当前指针或吸附位置 |
| `error` | `Error` | 错误详情 |
| `phase` | `DrawValidationPhase` | 校验阶段 |

`action` 的取值：

- `change`：`create`、`add`、`set`、`delete`、`deleteAll`、`propertychange`、`undo`、`redo`、`move`、`changeCoordinates`、`addVertex`、`removeVertex`
- `update`：`move`（移动提交）、`changeCoordinates`（节点编辑提交）

完成有效图形时依次触发 `drawend` 和 `create`，放弃当前绘制时触发 `drawabort`；`vertexadd`、`vertexremove` 分别在中点插点和删除节点提交后触发。用户交互触发具体事件后还会触发 `change`。调用 `add`、`set`、`delete`、`deleteAll` 等数据 API 默认只触发 `change`，避免重复通知。

```typescript
const onChange = ({ action, data }) => console.log(action, data);
const onError = ({ error, feature, phase }) => console.error(error, feature, phase);

draw.on('change', onChange);
draw.on('error', onError);

// 不再使用时移除监听。
draw.off('change', onChange);
draw.off('error', onError);
```

## 更新与销毁

`map.updateComponent(id, patch)` 浅合并配置并返回同一实例的 Promise。更新嵌套配置时传入完整的新值，例如完整的 `snapping` 或 `styles` 对象。运行时更新 `data` 会替换全部数据，更新 `mode` 会切换模式。

```typescript
await map.updateComponent('editor', {
  visible: false,
  iconColor: '#64748b',
  activeIconColor: '#ff5500',
  snapping: { toCoordinate: true, toLine: true },
  styles: { activeColor: '#ff5500', lineWidth: 3 },
});

map.removeComponent('editor');
```

`removeComponent` 会移除绘制图层、工具栏、提示、事件监听和地图焦点状态。完整可运行代码见[绘制示例](/examples/draw-basic/)。

## 框架内部生命周期

> 以下公开方法由 Map 和渲染流程调用，不属于业务交互 API，请勿手动调用。

| 方法签名 | 说明 |
| --- | --- |
| `draw.initialize(): Promise<void>` | 由 Map 在添加组件时调用，创建 Draw 内部图层 |
| `draw.refresh(viewport: Viewport): void` | `BaseComponent` 的渲染钩子；Draw 的实现为空，由内部图层更新驱动绘制 |
