# 地图绘制

`draw` 组件用于在地图上创建和编辑点、线、面、矩形与圆，提供绘制工具栏、测量标注和 GeoJSON 导入导出。相关类型均可从 `@antv/l7` 导入。

## 快速开始

沿用[快速开始](/documentation/quickstart/)中的 `map`。`addComponent()` 完成后即可使用默认工具栏。选择「绘制点」，再点击地图放置一个点。

```typescript
const draw = await map.addComponent({ id: 'editor', type: 'draw' });
draw.on('change', ({ data }) => console.log(data));
```

> 每张地图同时只允许一个 Draw 实例。添加新实例前，先用 `map.removeComponent(draw.id)` 移除原实例。

Draw 的内部图层 ID 由组件 ID 加 `-polygon`、`-line`、`-point`、`-handles`、`-measurements` 后缀组成。添加业务图层时，请避开这些 ID。

[绘制与测量](/examples/draw-basic/) · [编辑已有图形](/examples/draw-editing/) · [编程式绘制与导出](/examples/draw-programmatic/)

## 绘制与编辑

通过工具栏或 `draw.setMode()` 切换模式。用 `select` 回到编辑状态，用 `static` 只展示数据。

| 模式 | 用途 |
| --- | --- |
| `select` | 选择、移动和编辑已有图形，默认模式 |
| `point` | 单击添加点，默认连续绘制 |
| `line` | 添加折线节点，双击、点击首节点或按 Enter 完成 |
| `polygon` | 添加多边形节点，双击、点击首节点或按 Enter 完成 |
| `rectangle` | 通过两个角点创建矩形 |
| `circle` | 通过圆心和半径创建圆 |
| `static` | 只展示数据，不允许选择或编辑 |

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

矩形支持角点调整，圆支持圆心和半径调整。通过 `edit` 可分别关闭整体拖拽、节点拖拽、中点插点和节点删除。交互示例见[多种图形的编辑](/examples/draw-editing/)。

多选后，`getSelected()` 仍返回主选中项，`getSelectedIds()` 和 `getSelectedFeatures()` 返回全部选中项。也可用 `selectFeatures(ids)` 替换选中集，最后一个有效 ID 会成为主选中项。

批量移动只记录一次历史；任一图形校验失败，整批移动都会回滚。Delete 和 `deleteSelected()` 删除全部选中项。设置 `boxSelect: false` 可关闭框选。

### 触屏交互

触屏默认开启，支持单指点击、双击完成、图形和节点拖拽。`touchBuffer` 默认 25 CSS 像素；第二指不会接管当前绘制或编辑。

运行时设置 `touchEnabled: false` 可禁用触屏交互。组件销毁时会恢复地图原有的 `touch-action`。

### 编程式绘制

应用自己提供控制界面时，可用 `controls: false` 隐藏默认工具栏。追加点坐标时会立即提交；线和面可调用 `finishDrawing()` 完成。

```typescript
await map.updateComponent('editor', { controls: false });
draw.setMode('line');
draw.appendCoordinates([[120.14, 30.25], [120.16, 30.26]]);
const feature = draw.finishDrawing();
```

## GeoJSON 数据

通过 `data` 传入 `FeatureCollection` 导入已有图形。下面替换当前数据，并在导出时包含包围盒。

```typescript
await map.updateComponent('editor', {
  data: {
    type: 'FeatureCollection',
    features: [{
      type: 'Feature', id: 'lake', properties: { name: '西湖' },
      geometry: { type: 'Point', coordinates: [120.148, 30.249] },
    }],
  },
  bbox: true,
});

draw.selectFeature('lake');
draw.setFeatureProperty('lake', 'name', '保护区');
const saved = draw.getAll();
```

支持 `Point`、`MultiPoint`、`LineString`、`MultiLineString`、`Polygon` 和 `MultiPolygon`。多部件图形可以按部件或环编辑，并保留原几何类型。矩形和圆以 `Polygon` 导出，由 `properties.drawType` 区分；圆额外保留 `properties.center` 和 `properties.radius`（米）。导出不包含临时节点、参考线或选中状态。

## 配置

下面各例独立配置快速开始中的 `editor`。`map.updateComponent()` 浅合并配置；更新 `snapping` 或 `styles` 这类嵌套配置时，需要传入所有想保留的值。

### DrawConfig

| 字段 | 类型与默认值 | 说明 |
| --- | --- | --- |
| `id`、`type` | `string`、`'draw'` | 必填组件标识与类型 |
| `data` | `FeatureCollection` | 初始数据，见 [GeoJSON 数据](#geojson-数据) |
| `mode` | `DrawMode`，默认 `'select'` | 初始模式 |
| `controls` | `DrawControlItem[] \| false` | 按钮及顺序；`false` 隐藏工具栏 |
| `visible` | `boolean`，默认 `true` | 同时控制工具栏与绘制图层 |
| `position`、`offsetX`、`offsetY` | 同 [Control](/documentation/components/configuration/#control) | 工具栏位置与 CSS 像素偏移，默认为 `'top-left'`、`0`、`0` |
| `editable` | `boolean`，默认 `true` | 设为 `false` 时只允许选择，不允许编辑 |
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

### 工具栏与输入

默认工具栏依次包含 `select`、`point`、`line`、`polygon`、`rectangle`、`circle`、`undo`、`redo`、`delete`、`clear`。自定义按钮沿用 [Control 按钮格式](/documentation/components/configuration/#control)。

```typescript
await map.updateComponent('editor', {
  controls: ['select', 'polygon', 'undo', 'delete', {
    id: 'export', label: '输出 GeoJSON', icon: 'JSON',
    onClick: () => console.log(draw.getAll()),
  }],
  visible: true, position: 'top-right', offsetX: -12, offsetY: 12,
  mode: 'polygon', autoActive: true, multiple: true, maxCount: 5,
  keyboard: true, pointerTolerance: 10, touchEnabled: true, touchBuffer: 25,
});
```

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
await map.updateComponent('editor', {
  modeOptions: {
    line: { interaction: 'click-move-or-drag', dragSample: { distance: 16, interval: 50 } },
    polygon: { minPoints: 3, maxPoints: 20, continueDrawing: false },
    circle: { interaction: 'click-drag', steps: 48 },
  },
});

draw.setMode('polygon', {
  maxPoints: 8,
  validate(feature, { phase }) {
    return phase === 'finish' && feature.geometry.type === 'Polygon' && feature.geometry.coordinates[0].length < 5
      ? { valid: false, reason: '请至少绘制四个节点' }
      : true;
  },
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

```typescript
await map.updateComponent('editor', {
  editable: true,
  boxSelect: false,
  edit: { draggable: false, coordinates: { draggable: true, midpoints: true, deletable: false } },
});
```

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

```typescript
await map.updateComponent('editor', {
  distance: {
    enabled: true, showSegment: true, showTotal: true, showWhen: ['normal', 'active'],
    format: (meters) => `${Math.round(meters)} 米`,
  },
  area: {
    enabled: true, showWhen: ['active'],
    format: (squareMeters) => `${(squareMeters / 10_000).toFixed(2)} 公顷`,
  },
});
```

### DrawConstraintOptions

| 字段 | 类型与默认值 | 说明 |
| --- | --- | --- |
| `allowSelfIntersection` | `boolean`，默认 `true` | 设为 `false` 时禁止线/面自相交 |
| `minLength`、`maxLength` | `number` | 线或 MultiLineString 的总长度限制，单位米 |
| `minArea`、`maxArea` | `number` | 面或 MultiPolygon 的总面积限制，单位平方米，外环减孔 |
| `minRadius`、`maxRadius` | `number` | 圆半径限制，单位米 |
| `containWithin` | `Feature` | 要求坐标和线段位于指定 Polygon/MultiPolygon 内，且不进入孔 |
| `preventIntersectionWith` | `FeatureCollection \| Feature[]` | 禁止与指定图形相交，包含边界接触和完全包含 |

内置约束先于自定义 `validate` 执行，并应用于创建预览、绘制节点、编辑提交和最终完成阶段；失败时触发包含原因的 `error`，无效几何不会提交。`containWithin` 允许接触边界，但不允许越界或进入孔。批量移动中任一图形校验失败，整批移动都会回滚。

```typescript
await map.updateComponent('editor', {
  constraints: {
    allowSelfIntersection: false,
    minLength: 100, maxLength: 5_000,
    minArea: 1_000, maxArea: 1_000_000,
    minRadius: 50, maxRadius: 500,
    containWithin: {
      type: 'Feature', properties: {},
      geometry: { type: 'Polygon', coordinates: [[
        [120.128, 30.236], [120.168, 30.236], [120.168, 30.264],
        [120.128, 30.264], [120.128, 30.236],
      ]] },
    },
    preventIntersectionWith: [{
      type: 'Feature', properties: {},
      geometry: { type: 'LineString', coordinates: [[120.14, 30.247], [120.15, 30.247]] },
    }],
  },
});
```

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

先执行自定义吸附。节点优先于边，中点可独立开启；没有其他吸附命中时才尝试角度吸附。`styles.snapColor` 控制参考样式，`snap` 和 `unsnap` 通知状态变化。

```typescript
await map.updateComponent('editor', {
  snapping: {
    data: 'draw',
    toCoordinate: true, toLine: true, toMidpoint: true,
    toDegree: { degree: 45, backTracking: false },
    toCustom: ([x, y]) => Math.hypot(x - 120.148, y - 30.249) < 0.0001 ? [120.148, 30.249] : null,
    showGuides: true, coordinateTolerance: 12, lineTolerance: 10,
    filter: (feature) => feature.properties?.snapIgnore !== true,
  },
});
```

### DrawHistoryOptions

通过 `history.maxSize` 调整默认的 100 条历史记录。设为 `history: false` 可关闭记录及撤销、重做。

```typescript
await map.updateComponent('editor', { history: { maxSize: 30 } });
if (draw.canUndo()) draw.undo();
if (draw.canRedo()) draw.redo();
```

### DrawHelperOptions

`helper: false` 关闭提示；传入对象可替换默认文案。

| 字段 | 说明 |
| --- | --- |
| `draw` | 开始绘制前 |
| `drawContinue` | 继续添加节点时 |
| `drawFinish` | 可以完成绘制时 |
| `edit` | 选中可编辑图形时 |

```typescript
await map.updateComponent('editor', {
  helper: {
    draw: '单击开始', drawContinue: '继续添加节点',
    drawFinish: '双击或按 Enter 完成', edit: '拖动节点以编辑',
  },
});

draw.setHelper('请绘制研究区域的边界');
```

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

未设置 `iconColor` 和 `activeIconColor` 时，内置 SVG 图标使用工具栏的文字色和激活色。

```typescript
await map.updateComponent('editor', {
  iconColor: '#64748b', activeIconColor: '#ea580c',
  styles: {
    normalColor: '#1677ff', hoverColor: '#0284c7', activeColor: '#ea580c', draftColor: '#0891b2',
    normalFill: '#1677ff44', hoverFill: '#0284c744', activeFill: '#ea580c55', draftFill: '#0891b233',
    lineWidth: 3, pointRadius: 6,
    vertexColor: '#f59e0b', midpointColor: '#ffffff', handleStrokeColor: '#b45309',
    handleRadius: 6, midpointRadius: 4,
    measurementColor: '#111827', measurementHaloColor: '#ffffff', measurementFontSize: 13,
    snapColor: '#06b6d4',
  },
});
```

## 方法

### 生命周期

Draw 继承 `BaseComponent`，除自身方法外还提供以下公开成员：

| 成员 | 说明 |
| --- | --- |
| `draw.id: string` | 只读组件 ID |
| `draw.type: 'draw'` | 只读组件类型 |
| `draw.options: Readonly<DrawConfig>` | 当前完整配置 |
| `draw.update(patch: DrawUpdate): void` | 同步浅合并配置；业务代码通常使用 `map.updateComponent()` |
| `draw.destroy(): void` | 销毁实例；业务代码通常使用 `map.removeComponent()`，同时从 Map 注销 |

`DrawUpdate` 为 `Partial<Omit<DrawConfig, 'id' | 'type'>>`。`map.updateComponent()` 返回解析为同一实例的 Promise。更新 `data` 会替换全部图形，更新 `mode` 会切换绘制模式。

```typescript
await map.updateComponent('editor', { visible: false });
map.removeComponent('editor');
```

`addComponent()` 会等待绘制图层初始化完成。移除组件会清理图层、工具栏、提示和监听器，并恢复地图焦点状态。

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

### 数据

`FeatureId` 为要素的 `id`。Draw 保留已有 ID，为没有 ID 的新要素分配递增的 `draw-N` ID。同一要素集合内的重复 ID 会抛出错误。读取方法返回副本，修改返回值不会直接改变组件数据。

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
import type { DrawEventHandler } from '@antv/l7';

const onChange: DrawEventHandler = ({ action, data }) => console.log(action, data);
const onError: DrawEventHandler = ({ error, feature, phase }) => console.error(error, feature, phase);

draw.on('change', onChange);
draw.on('error', onError);

// 不再使用时移除监听。
draw.off('change', onChange);
draw.off('error', onError);
```
