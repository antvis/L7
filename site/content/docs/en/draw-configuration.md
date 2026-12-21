# Draw API

The `draw` component adds interactive map drawing through `map.addComponent()`. Public data uses GeoJSON, and all related types can be imported from `@antv/l7`. The `map` in these examples comes from [Quick start](/documentation/quickstart/). For interaction workflows, see the [Map drawing guide](/documentation/draw/).

## Create a component

```typescript
const draw = await map.addComponent({ id: 'editor', type: 'draw' });
```

> A map supports one active Draw instance; adding another throws an error. Remove the existing instance before adding a new one.

### DrawConfig

| Field | Type/default | Description |
| --- | --- | --- |
| `id`, `type` | `string`, `'draw'` | Required component ID and type |
| `data` | `FeatureCollection` | Initial features |
| `mode` | `DrawMode`, default `'select'` | Initial mode |
| `controls` | `DrawControlItem[] \| false` | Buttons and order; `false` hides the toolbar |
| `visible` | `boolean`, default `true` | Controls both toolbar and drawing layers |
| `position`, `offsetX`, `offsetY` | Same as [Control](/documentation/components/configuration/#control) | Toolbar placement and offsets |
| `editable` | `boolean`, default `true` | Enables editing |
| `autoActive` | `boolean`, default `true` | Selects new features after completion |
| `multiple` | `boolean`, default `true` | With `false`, no more features can be drawn once one exists; data API imports are not limited |
| `maxCount` | `number` | Maximum features created by drawing; data API imports are not limited |
| `pointerTolerance` | `number`, default `10` | Mouse hit tolerance in CSS pixels |
| `touchEnabled` | `boolean`, default `true` | Enables touch drawing and editing; can be updated at runtime |
| `touchBuffer` | `number`, default `25` | Touch hit tolerance in CSS pixels |
| `boxSelect` | `boolean`, default `true` | Enables Shift + empty-area drag box selection |
| `modeOptions` | `Partial<Record<DrawGeometryMode, DrawModeOptions>>` | Persistent per-mode options |
| `edit` | `DrawEditOptions` | Feature drag, coordinate drag, midpoint, and deletion switches |
| `distance`, `area` | `DrawDistanceOptions`, `DrawAreaOptions` | Measurement display and formatting |
| `constraints` | `DrawConstraintOptions` | Self-intersection, length, area, radius, containment, and intersection constraints |
| `snapping` | `false \| DrawSnappingOptions` | Snapping, disabled by default |
| `history` | `false \| DrawHistoryOptions` | History, enabled with 100 snapshots by default |
| `keyboard` | `boolean`, default `true` | Keyboard shortcuts |
| `helper` | `boolean \| DrawHelperOptions` | Drawing helper, enabled by default |
| `styles` | `DrawStyleOptions` | Geometry, handle, guide, and measurement styles |
| `iconColor`, `activeIconColor` | `string` | Normal and active SVG icon colors |
| `bbox` | `boolean`, default `false` | Adds bounding boxes to exported features |

`DrawMode` is `'select' | 'point' | 'line' | 'polygon' | 'rectangle' | 'circle' | 'static'`. `DrawGeometryMode` excludes `'select'` and `'static'`, leaving the five geometry modes.

The default toolbar order is `select`, `point`, `line`, `polygon`, `rectangle`, `circle`, `undo`, `redo`, `delete`, `clear`. `controls` also accepts custom buttons in the format described by the [component API](/documentation/components/configuration/#control).

Data APIs support `Point`, `MultiPoint`, `LineString`, `MultiLineString`, `Polygon`, and `MultiPolygon`. Multi features are edited by part/ring and retain their geometry type on export. See the [drawing guide](/documentation/draw/) and the [Multi editing example](/examples/draw-editing/).

### DrawModeOptions

Use `modeOptions` for persistent configuration or `setMode(mode, options)` for temporary options for one mode session. Temporary options take precedence over persistent fields with the same name.

| Field | Type/default | Description |
| --- | --- | --- |
| `minPoints`, `maxPoints` | `number` | Minimum and maximum vertex counts; default minimums for point, line, polygon, and rectangle/circle are 1, 2, 3, and 2 |
| `continueDrawing` | `boolean` | Keeps the drawing mode active; defaults to `true` for points and `false` for other modes |
| `interaction` | `DrawInteraction`, default `'click-move'` | Use `'click-move'`, `'click-drag'`, or `'click-move-or-drag'` |
| `steps` | `number`, default `64` | Circle segment count, minimum 3 |
| `dragSample` | `{ distance?: number; interval?: number }` | Drag sampling distance and interval, defaults 12 CSS pixels and 40 milliseconds |
| `validate` | `(feature, { mode, phase }) => DrawValidationResult` | Custom geometry validation |

`DrawValidationResult` is `boolean | { valid: boolean; reason?: string }`. Invalid edits are not committed and emit `error`.

The second `validate` argument is a `DrawValidationContext`:

| Field | Type | Description |
| --- | --- | --- |
| `mode` | `DrawGeometryMode` | Current drawing mode |
| `phase` | `DrawValidationPhase` | Validation phase: `'provisional' \| 'commit' \| 'finish'` |

`provisional` fires for drag previews and real-time validation of drawn vertices, `commit` when a vertex insertion, deletion, or move is committed, and `finish` when a feature is finished.

```typescript
draw.setMode('polygon', {
  minPoints: 3,
  maxPoints: 20,
});
```

### DrawEditOptions

All switches default to `true`. Setting `editable: false` disables the entire editing group.

| Field | Description |
| --- | --- |
| `draggable` | Allows dragging whole features |
| `coordinates.draggable` | Allows dragging vertices |
| `coordinates.midpoints` | Shows midpoints and allows drag insertion |
| `coordinates.deletable` | Allows right-click vertex deletion |

### Measurement options

`DrawDistanceOptions` applies to LineString and MultiLineString, while `DrawAreaOptions` applies to Polygon and MultiPolygon. Measurements are disabled by default; set `enabled: true` to display them.

| Field | Configuration | Type/default | Description |
| --- | --- | --- | --- |
| `enabled` | `distance`, `area` | `boolean`, default `false` | Displays measurements |
| `showSegment` | `distance` | `boolean`, default `true` | Displays segment lengths |
| `showTotal` | `distance` | `boolean`, default `false` | Displays total length |
| `showWhen` | `distance`, `area` | `DrawVisibility[]`, default `['normal', 'active']` | Displays measurements in normal or selected states |
| `format` | `distance` | `(meters: number) => string` | Formats distances |
| `format` | `area` | `(squareMeters: number) => string` | Formats areas |

### DrawConstraintOptions

| Field | Type/default | Description |
| --- | --- | --- |
| `allowSelfIntersection` | `boolean`, default `true` | Set to `false` to reject self-intersecting lines/polygons |
| `minLength`, `maxLength` | `number` | Total LineString/MultiLineString length limits in meters |
| `minArea`, `maxArea` | `number` | Total Polygon/MultiPolygon area limits in square meters, subtracting holes |
| `minRadius`, `maxRadius` | `number` | Circle radius limits in meters |
| `containWithin` | `Feature` | Requires coordinates and segments to stay inside a Polygon/MultiPolygon and outside its holes |
| `preventIntersectionWith` | `FeatureCollection \| Feature[]` | Rejects intersections, including touching and full containment |

Built-in constraints run before custom `validate` during provisional previews, drawn vertices, edit commits, and final creation. Failures emit `error` with a reason and the vertex is not added. If any feature fails validation during a batch move, the entire batch rolls back.

### DrawSnappingOptions

| Field | Type/default | Description |
| --- | --- | --- |
| `toCoordinate` | `boolean`, default `true` | Snaps to vertices |
| `toLine` | `boolean`, default `true` | Snaps to segments |
| `toMidpoint` | `boolean`, default `false` | Snaps to segment midpoints independently |
| `toDegree` | `{ degree: number; backTracking?: boolean }` | Angle snapping for new vertices; backtracking defaults to `false` |
| `toCustom` | `(position) => Position \| null` | Custom snapping; returning `null` continues built-in snapping |
| `showGuides` | `boolean`, default `false` | Shows snap guides and reference lines |
| `coordinateTolerance`, `lineTolerance` | `number` | Vertex/segment tolerances, defaults `12` and `10` CSS pixels |
| `filter` | `(feature: Feature) => boolean` | Filters features that can participate in snapping |
| `data` | `'draw' \| FeatureCollection \| Feature[] \| function` | Snapping data, default `'draw'`; a function receives the current position and returns data |

Order is custom, vertices/segments/midpoints, then angle snapping when nothing else matches. Use `styles.snapColor` for guide styling and `snap`/`unsnap` for state notifications.

### DrawHelperOptions

Set `helper: false` to disable the helper, or pass an object to replace its default messages.

| Field | Description |
| --- | --- |
| `draw` | Before drawing starts |
| `drawContinue` | While adding vertices |
| `drawFinish` | When the drawing can be finished |
| `edit` | When an editable feature is selected |

### DrawStyleOptions

Colors use `ColorValue`: a hexadecimal string or an RGBA tuple with channels from 0 to 1. Without an explicit fallback color, drafts use the active color and hover states use the normal color.

| Field | Default | Description |
| --- | --- | --- |
| `normalColor` | `'#1677ff'` | Normal geometry stroke and point color |
| `activeColor` | `'#d97706'` | Selected geometry stroke and point color |
| `hoverColor` | `normalColor` | Hovered geometry stroke and point color |
| `draftColor` | `activeColor` | Draft geometry stroke and point color |
| `normalFill` | `'#1677ff44'` | Normal polygon fill |
| `activeFill` | `'#f59e0b55'` | Selected polygon fill |
| `hoverFill` | `normalFill` | Hovered polygon fill |
| `draftFill` | `activeFill` | Draft polygon fill |
| `lineWidth` | `2` | Line width in CSS pixels |
| `pointRadius` | `5` | Point radius in CSS pixels |
| `vertexColor` | `'#f59e0b'` | Vertex color |
| `midpointColor` | `'#ffffff'` | Midpoint color |
| `handleStrokeColor` | `'#d97706'` | Vertex and midpoint stroke |
| `handleRadius`, `midpointRadius` | `5`, `4` | Vertex and midpoint radii in CSS pixels |
| `measurementColor` | `'#1f2937'` | Measurement text color |
| `measurementHaloColor` | `'#ffffff'` | Measurement halo color |
| `measurementFontSize` | `12` | Measurement font size |
| `snapColor` | `'#06b6d4'` | Snap guide and reference line color |

## Inherited members

Draw extends `BaseComponent`, which provides these public members in addition to its own methods:

| Member | Description |
| --- | --- |
| `draw.id: string` | Readonly component ID |
| `draw.type: 'draw'` | Readonly component type |
| `draw.options: Readonly<DrawConfig>` | Current complete configuration |
| `draw.update(patch: DrawUpdate): void` | Synchronously performs a shallow configuration merge; applications typically use `map.updateComponent()` |
| `draw.destroy(): void` | Destroys the instance; applications typically use `map.removeComponent()` to also unregister it from the Map |

`DrawUpdate` is `Partial<Omit<DrawConfig, 'id' | 'type'>>`, so update patches cannot change `id` or `type`. Direct `update()` calls also merge shallowly, requiring complete replacement values for nested configuration.

## Methods

### Modes and the current draft

| Method signature | Description |
| --- | --- |
| `draw.setMode(mode: DrawMode, options?: DrawModeOptions): void` | Switches mode with temporary per-mode options; discards an unfinished draft before switching |
| `draw.getMode(): DrawMode` | Returns the current mode |
| `draw.getModeState(): DrawModeState` | Returns `'ready' \| 'drawing'` |
| `draw.finishDrawing(): Feature \| undefined` | Commits a valid feature; returns `undefined` without a draft or when validation fails |
| `draw.abortDrawing(): void` | Discards the draft |
| `draw.removeLastPoint(): void` | Removes the last draft vertex |
| `draw.appendCoordinates(coordinates: Position[]): void` | Appends coordinates; points commit immediately, other modes can call `finishDrawing()` |

```typescript
draw.setMode('line');
draw.appendCoordinates([[120.14, 30.25], [120.16, 30.26]]);
const feature = draw.finishDrawing();
```

### Data

`FeatureId` is the feature `id`. Missing IDs are generated on import, and duplicate IDs throw an error. Read methods return copies, so modifying a returned object does not directly change component data.

| Method signature | Description |
| --- | --- |
| `draw.add(input: Feature \| FeatureCollection): FeatureId[]` | Adds data and returns the new feature IDs |
| `draw.get(id: FeatureId): Feature \| undefined` | Returns a feature copy by ID |
| `draw.getAll(): FeatureCollection` | Returns a copy of the complete collection |
| `draw.set(data: FeatureCollection): void` | Replaces all data |
| `draw.delete(ids: FeatureId \| readonly FeatureId[]): void` | Deletes matching features |
| `draw.deleteAll(): void` | Clears all data |
| `draw.deleteSelected(): void` | Deletes all selected features |
| `draw.setFeatureProperty(id: FeatureId, property: string, value: unknown): void` | Updates one business property |

Rectangles and circles are exported as polygons with `properties.drawType`. Circles also retain `properties.center` and `properties.radius` in meters. Set `bbox: true` to include bounding boxes in read results.

### Selection

| Method signature | Description |
| --- | --- |
| `draw.selectFeature(id: FeatureId): void` | Replaces the selection with one feature for editing |
| `draw.selectFeatures(ids: readonly FeatureId[]): void` | Replaces the selection; the last valid ID becomes primary |
| `draw.deselectFeature(): void` | Clears the entire selection |
| `draw.getSelected(): Feature \| undefined` | Returns the primary selected feature |
| `draw.getSelectedIds(): FeatureId[]` | Returns all selected IDs |
| `draw.getSelectedFeatures(): Feature[]` | Returns all selected features |

Vertex editing affects only the primary feature, while whole-feature dragging and deletion affect the full selection.

### History

| Method signature | Description |
| --- | --- |
| `draw.canUndo(): boolean` | Whether history can be undone |
| `draw.canRedo(): boolean` | Whether history can be redone |
| `draw.undo(): boolean` | Restores the previous snapshot and returns whether anything changed |
| `draw.redo(): boolean` | Restores the next snapshot and returns whether anything changed |

History covers creation, editing, deletion, clearing, data replacement, and property updates. With `history: false`, all four methods return `false`.

### Events and helper

| Method signature | Description |
| --- | --- |
| `draw.on(event: DrawEventName, handler: DrawEventHandler): void` | Registers an event listener |
| `draw.off(event: DrawEventName, handler: DrawEventHandler): void` | Removes a listener; pass the same function reference |
| `draw.setHelper(content: string \| HTMLElement): void` | Overrides the current helper content until called again |

## Events

| Category | Events |
| --- | --- |
| Lifecycle | `ready`, `destroy`, `modechange` |
| Drawing | `drawstart`, `drawend`, `drawabort` |
| Data | `create`, `update`, `delete`, `clear`, `change` |
| Selection | `select`, `deselect`, `selectionchange` |
| Snapping | `snap`, `unsnap` |
| Editing | `dragstart`, `dragging`, `dragend`, `vertexadd`, `vertexremove` |
| Errors | `error` |

Every handler receives a `DrawEventPayload` with these fields:

| Field | Type | Description |
| --- | --- | --- |
| `mode` | `DrawMode` | Mode when the event was emitted |
| `data` | `FeatureCollection` | Current public data |
| `action` | `string` | Specific `change` or `update` action; see the values below |
| `feature` | `Feature` | Related feature; the primary feature for `selectionchange` |
| `features` | `Feature[]` | Related features; the full selection for `selectionchange` |
| `vertex` | `Position` | Related vertex coordinates |
| `position` | `Position` | Current pointer or snapped position |
| `error` | `Error` | Error details |
| `phase` | `DrawValidationPhase` | Validation phase |

`action` values:

- `change`: `create`, `add`, `set`, `delete`, `deleteAll`, `propertychange`, `undo`, `redo`, `move`, `changeCoordinates`, `addVertex`, `removeVertex`
- `update`: `move` (committed move), `changeCoordinates` (committed vertex edit)

Finishing a valid feature emits `drawend` followed by `create`, and aborting emits `drawabort`; `vertexadd` and `vertexremove` fire after committed midpoint insertion and vertex deletion. User interactions emit a specific event followed by `change`. Data APIs such as `add`, `set`, `delete`, and `deleteAll` emit only `change` by default to avoid duplicate notifications.

```typescript
const onChange = ({ action, data }) => console.log(action, data);
const onError = ({ error, feature, phase }) => console.error(error, feature, phase);

draw.on('change', onChange);
draw.on('error', onError);

// Remove listeners when they are no longer needed.
draw.off('change', onChange);
draw.off('error', onError);
```

## Update and destroy

`map.updateComponent(id, patch)` shallowly merges configuration and returns a Promise for the same instance. Pass complete replacement values for nested configuration such as `snapping` or `styles`. Updating `data` at runtime replaces all features, and updating `mode` switches the drawing mode.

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

Removal destroys drawing layers, the toolbar, helper, listeners, and map focus state. See the [drawing example](/examples/draw-basic/) for complete runnable code.

## Internal framework lifecycle

> These public methods are called by the Map and rendering pipeline. They are not application interaction APIs and should not be called manually.

| Method signature | Description |
| --- | --- |
| `draw.initialize(): Promise<void>` | Called by Map while adding the component to create Draw's internal layers |
| `draw.refresh(viewport: Viewport): void` | `BaseComponent` rendering hook; Draw's implementation is empty because internal layer updates drive rendering |
