# Draw

Draw creates, edits, and measures shapes on a map and reads and writes GeoJSON. The examples use the `map` from the [quickstart](https://l7.antv.vision/documentation/quickstart/index.md).

## Quick start

```javascript
const draw = await map.addComponent({
  id: 'editor',
  type: 'draw',
});

draw.on('change', ({ data }) => {
  console.log(data);
});
```

## Configuration

### DrawConfig

Pass this configuration to `map.addComponent()`. Each map can have one Draw instance.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | Required | Component ID. |
| `type` | `'draw'` | Required | Must be `'draw'`. |
| `data` | `FeatureCollection` | Empty collection | Initial GeoJSON data. |
| [`mode`](#mode) | `DrawMode` | `'edit'` | Initial tool: `'edit'`, `'select'`, `'point'`, `'line'`, `'polygon'`, `'rectangle'`, `'circle'`, or `'static'`. |
| `visible` | `boolean` | `true` | Set to `false` to hide shapes and the toolbar and suspend Draw input without clearing data. |
| [`buttons`](#toolbar) | `readonly DrawControlItem[]` | Built-in buttons | Toolbar buttons and their order. An empty array `[]` hides the toolbar. |
| `position` | `ControlPosition` | `'top-left'` | `'top-left'`, `'top'`, `'top-right'`, `'bottom-left'`, `'bottom'`, `'bottom-right'`, `'left-top'`, `'left'`, `'left-bottom'`, `'right-top'`, `'right'`, `'right-bottom'`. |
| `offsetX` | `number` | `0` | Horizontal offset in CSS pixels, positive to the right. |
| `offsetY` | `number` | `0` | Vertical offset in CSS pixels, positive downward. |
| `iconColor` | `string` | `'#344252'` | Default icon color. |
| `activeIconColor` | `string` | `'#1764d5'` | Active tool icon color. |
| [`keyboard`](#keyboard) | `boolean` | `true` | Enable Draw keyboard shortcuts. |
| `autoSelect` | `boolean` | `true` | Select the new feature when drawing finishes and returns to `edit` or `select`. |
| `maxCount` | `number` | Unlimited | Total feature limit for drawing. Existing features count toward it, but imports are not limited. Use `1` to limit drawing to one feature. |
| [`modeOptions`](#modeoptions) | `DrawModes` | Tool defaults | Options for `point`, `line`, `polygon`, `rectangle`, and `circle`. |
| [`constraints`](#constraints) | `DrawConstraintOptions` | None | Length, area, radius, containment, and intersection rules. |
| [`measure`](#measure) | `DrawMeasureOptions` | Off | Line length and area labels. |
| [`history`](#history) | `number` | `100` | Number of history snapshots. `0` disables undo and redo. |
| [`snapping`](#snapping) | `false \| DrawSnappingOptions` | Off | Vertex, edge, midpoint, and angle snapping. |
| [`hints`](#hints) | `false \| DrawHintOptions` | Built-in hints | Drawing hint text. `false` hides hints. |
| [`styles`](#styles) | `DrawStyleOptions` | Built-in styles | Shape, handle, label, and snap guide styles. |

[`draw.update()`](#update) performs a **shallow merge**. A supplied nested object replaces the whole group. For example, include any snapping settings you want to keep when updating `snapping`.

### `mode`

`mode` determines whether user input selects, draws, or leaves shapes untouched. Call [`draw.setMode()`](#setmode) to switch tools at runtime.

| Value | Behavior |
| --- | --- |
| `'edit'` | Select, move, edit, or delete shapes. Clear, undo, and redo are enabled. This is the default mode. |
| `'select'` | Select shapes, including multiple shapes or a box selection. No editing handles or changes to existing shapes. |
| `'point'` | Click to place a point. Stays in point mode by default. |
| `'line'` | Add vertices to draw a line. |
| `'polygon'` | Add vertices to draw a polygon. |
| `'rectangle'` | Define a rectangle with two opposite corners. |
| `'circle'` | Define a circle with its center and a point on its edge. |
| `'static'` | Display shapes without a toolbar or Draw input. Data APIs remain available. |

Switching between `edit` and `select` preserves the selection. Finishing a non-repeating drawing returns to the most recently used `edit` or `select` tool, or to `edit` if neither has been used. When drawing from `select`, the built-in buttons and shortcuts for delete, clear, undo, and redo remain disabled. Data and history API calls are unaffected.

```javascript
draw.update({ mode: 'static' });
```

### Toolbar

The default buttons are `edit`, `select`, `point`, `line`, `polygon`, `rectangle`, `circle`, `undo`, `redo`, `delete`, and `clear`, in that order. Use the top-level `buttons` option to choose and order buttons. Custom buttons use the [Control button format](https://l7.antv.vision/documentation/components/configuration/index.md#control) `{ id, label, icon, onClick }` and can call the public Draw API.

```javascript
draw.update({
  buttons: ['edit', 'polygon', 'undo'],
  position: 'top-right',
  offsetX: -12,
  offsetY: 12,
});
```

### `keyboard`

`keyboard` controls Draw shortcuts only. It does not disable mouse or touch interaction, Shift-drag box selection, or basemap shortcuts. Focus the map before using a shortcut.

| Action | Mouse or keyboard |
| --- | --- |
| Add a point or vertex | Click the map. Move the pointer to preview the draft. |
| Finish a line or polygon | After adding enough vertices, double-click, click the first vertex, or press Enter. |
| Cancel drawing or clear selection | Escape cancels an active draft first. |
| Select a shape | In `edit` or `select` mode, click a shape. Click empty space to clear selection. |
| Toggle a shape in the selection | Shift-click a shape. |
| Add shapes in a box | Shift-drag from empty space. |
| Move shapes or vertices | Drag a selected shape or a vertex of the primary selection. |
| Insert or remove a vertex | Drag a midpoint to insert. Right-click a vertex to remove it. |
| Delete selected shapes | Delete or Backspace. |
| Undo or redo | Ctrl/Cmd + Z or Ctrl/Cmd + Shift + Z. |

```javascript
draw.update({ keyboard: false });
```

### `modeOptions`

`modeOptions` is an object keyed by drawing tool name. Each value is that tool's options object. Omit tools you want to leave at their defaults. `edit`, `select`, and `static` are not drawing tools and are not keys in `modeOptions`.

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

| Field | Type | Tools | Default and behavior |
| --- | --- | --- | --- |
| `continueDrawing` | `boolean` | All drawing tools | `true` for points, `false` otherwise. Keep the tool active after finishing unless `maxCount` is reached. |
| `interaction` | `DrawGesture` | Line, polygon, rectangle, circle | `'click'` by default. Use `'drag'` or `'click-or-drag'` to enable drag drawing. |
| `minPoints` | `number` | Line, polygon | Minimum vertex count. Defaults to `2` for lines and `3` for polygons. |
| `maxPoints` | `number` | Line, polygon | Maximum vertex count. Unlimited by default. Draw attempts to finish at the limit. |
| `dragSample.distance` | `number` | Drag-drawn lines and polygons | Minimum sample spacing. Defaults to `12` CSS pixels. |
| `dragSample.interval` | `number` | Drag-drawn lines and polygons | Minimum time between samples. Defaults to `40` milliseconds. |
| `steps` | `number` | Circle | `64` sides in the output polygon, with a minimum of 3. |
| `validate` | `(feature: Feature, context: DrawValidationContext) => DrawValidationResult` | All drawing tools | Optional `(feature, { mode, phase })` callback. Return a boolean or `{ valid, reason }`. |

The validation phase is `provisional` for draft vertices, `finish` for completing a drawing, and `commit` for edits. A rectangle or circle uses two positions and does not take vertex limits. Use `setMode(mode, options)` for a one-session override.

### `constraints`

Constraints apply to drawing and editing. They do not filter imports through `data`, `add()`, or `set()`.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `allowSelfIntersection` | `boolean` | `true` | Allow lines or polygons to intersect themselves. |
| `minLength` | `number` | Unlimited | Minimum total line length in meters. |
| `maxLength` | `number` | Unlimited | Maximum total line length in meters. |
| `minArea` | `number` | Unlimited | Minimum total polygon area in square meters, excluding holes. |
| `maxArea` | `number` | Unlimited | Maximum total polygon area in square meters, excluding holes. |
| `minRadius` | `number` | Unlimited | Minimum circle radius in meters. |
| `maxRadius` | `number` | Unlimited | Maximum circle radius in meters. |
| `containWithin` | `Extract<Geometry, { type: 'Polygon' \| 'MultiPolygon' }>` | None | A `Polygon` or `MultiPolygon` geometry. Shapes may touch its boundary but cannot leave it or enter its holes. |
| `preventIntersectionWith` | `FeatureCollection` | None | A `FeatureCollection` that shapes cannot intersect, touch, or contain. |

```javascript
draw.update({ constraints: { allowSelfIntersection: false, minArea: 1000 } });
```

### `measure`

Pass an object (even `{}`) to enable a measurement. Set it to `false` or omit it to disable it.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `distance` | `false \| DrawDistanceOptions` | Off | Line length labels. |
| `area` | `false \| DrawAreaOptions` | Off | Area labels for polygons, rectangles, and circles. |

```javascript
draw.update({
  measure: {
    distance: { showSegment: false, showTotal: true },
    area: { showWhen: ['selected'] },
  },
});
```

`update()` replaces the entire `measure` object. To turn off distance labels and keep area labels, pass `measure: { distance: false, area: {} }`.

#### `measure.distance`

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `showSegment` | `boolean` | `true` | Label each segment. |
| `showTotal` | `boolean` | `false` | Label the total length. |
| `showWhen` | `readonly DrawMeasureState[]` | `['unselected', 'selected', 'draft']` | States that show length labels. |
| `format` | `(meters: number) => string` | Metric format | Format length labels. |

#### `measure.area`

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `showWhen` | `readonly DrawMeasureState[]` | `['unselected', 'selected', 'draft']` | States that show area labels. |
| `format` | `(squareMeters: number) => string` | Metric format | Format area labels. |

### `history`

The default limit is 100 history snapshots. Set `history: 0` to clear the history and disable undo and redo.

```javascript
draw.update({ history: 30 });
```

### `snapping`

`snapping: {}` enables vertex and edge snapping. `snapping: false` disables it. Snap distances are independent of the selection hit tolerance.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `toCoordinate` | `boolean` | `true` | Snap to vertices. |
| `toLine` | `boolean` | `true` | Snap to edges. |
| `toMidpoint` | `boolean` | `false` | Snap to edge midpoints independently of `toLine`. |
| `coordinateTolerance` | `number` | `12` | Vertex and midpoint snap distance, in CSS pixels. |
| `lineTolerance` | `number` | `10` | Edge snap distance, in CSS pixels. |
| `toDegree` | `{ degree: number; backTracking?: boolean }` | Off | Pass an object to enable angle snapping. |
| `toDegree.degree` | `number` | Required when enabled | Screen angle increment in degrees. |
| `toDegree.backTracking` | `boolean` | `false` | Allow snapping back along the previous segment. |
| `showGuides` | `boolean` | `false` | Show the snap point and guide line. |
| `data` | `FeatureCollection \| ((position: Position) => FeatureCollection)` | Draw features | An external target collection or a function returning one. |
| `filter` | `(feature: Feature) => boolean` | No user filter | Return `true` to keep a candidate feature. |
| `toCustom` | `(position: Position) => Position \| null` | None | A custom result takes precedence. Return `null` to fall back to built-in snapping. |

```javascript
draw.update({ snapping: { toLine: false, toMidpoint: true, showGuides: true } });
```

### `hints`

Use `hints: false` to hide all hints. Pass an object to override the default text.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `draw` | `string` | `Click to start.` | Before drawing starts. |
| `drawContinue` | `string` | `Click to add a vertex.` | While adding vertices. |
| `drawFinish` | `string` | `Double-click or Enter to finish. Esc to cancel.` | When the draft can be finished. |
| `edit` | `string` | None | When an editable shape is selected. |

```javascript
draw.update({ hints: { draw: 'Click to start.', drawFinish: 'Double-click to finish.' } });
```

### `styles`

Shape `Color` fields control point fill, line color, or polygon outline. Shape `Fill` fields control polygon interiors. Sizes are in CSS pixels.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `normalColor` | `ColorValue` | `'#1677ff'` | Color of unselected shapes. |
| `normalFill` | `ColorValue` | `'#1677ff44'` | Fill of unselected polygons. |
| `activeColor` | `ColorValue` | `'#d97706'` | Color of selected shapes. |
| `activeFill` | `ColorValue` | `'#f59e0b55'` | Fill of selected polygons. |
| `hoverColor` | `ColorValue` | `normalColor` | Color of hovered shapes. |
| `hoverFill` | `ColorValue` | `normalFill` | Fill of hovered polygons. |
| `draftColor` | `ColorValue` | `activeColor` | Color of draft shapes. |
| `draftFill` | `ColorValue` | `activeFill` | Fill of draft polygons. |
| `lineWidth` | `number` | `2` | Line or polygon outline width. |
| `pointRadius` | `number` | `5` | Point radius. |
| `vertexColor` | `ColorValue` | `'#f59e0b'` | Fill of editing handles. |
| `handleStrokeColor` | `ColorValue` | `'#d97706'` | Outline color of editing handles. |
| `handleRadius` | `number` | `5` | Radius of editing handles. |
| `midpointColor` | `ColorValue` | `'#ffffff'` | Color of edge midpoint handles. |
| `midpointRadius` | `number` | `4` | Radius of edge midpoint handles. |
| `measurementColor` | `ColorValue` | `'#1f2937'` | Measurement text color. |
| `measurementHaloColor` | `ColorValue` | `'#ffffff'` | Measurement text halo color. |
| `measurementFontSize` | `number` | `12` | Measurement text size. |
| `snapColor` | `ColorValue` | `'#06b6d4'` | Snap point and guide line. |

```javascript
draw.update({ styles: { activeColor: '#dc2626', activeFill: '#dc262633', lineWidth: 3 } });
```

## API

`draw.id`, `draw.type`, and `draw.options` are read-only. Use `getMode()` for the active tool; `options.mode` is the configured value and does not follow toolbar changes. Examples with `'lake'` and `'park'` assume those feature IDs already exist.

| Method | Purpose |
| --- | --- |
| [`update()`](#update), [`destroy()`](#destroy) | Update the configuration or destroy the component. |
| [`setMode()`](#setmode), [`getMode()`](#getmode), [`getModeState()`](#getmodestate) | Switch tools or read the current tool or draft state. |
| [`appendCoordinates()`](#appendcoordinates), [`removeLastPoint()`](#removelastpoint), [`finishDrawing()`](#finishdrawing), [`abortDrawing()`](#abortdrawing) | Work with the active draft. |
| [`add()`](#add), [`get()`](#get), [`getAll()`](#getall), [`set()`](#set) | Add, read, export, or replace data. |
| [`delete()`](#delete), [`deleteSelected()`](#deleteselected), [`deleteAll()`](#deleteall), [`setFeatureProperty()`](#setfeatureproperty) | Remove features or update a property. |
| [`selectFeature()`](#selectfeature), [`selectFeatures()`](#selectfeatures), [`clearSelection()`](#clearselection) | Change the selection. |
| [`getPrimary()`](#getprimary), [`getSelectedIds()`](#getselectedids), [`getSelectedFeatures()`](#getselectedfeatures) | Read the selection. |
| [`canUndo()`](#canundo), [`canRedo()`](#canredo), [`undo()`](#undo), [`redo()`](#redo) | Check or use history. |
| [`on()`](#on), [`off()`](#off), [`setHint()`](#sethint) | Manage listeners or override hints. |

### `update()`

Shallow-merge configuration synchronously. `id` and `type` cannot change.

```javascript
draw.update({ visible: false });
```

### `destroy()`

Release Draw resources. For an instance created with `map.addComponent()`, prefer `map.removeComponent(draw.id)` to unregister it from the map as well.

```javascript
draw.destroy();
```

### `setMode()`

Set the active tool and cancel any unfinished drawing. An optional second argument overrides `modeOptions` for the current drawing session.

```javascript
draw.setMode('polygon', { maxPoints: 6 });
```

### `getMode()`

Return the active tool, such as `'select'` or `'polygon'`.

```javascript
const mode = draw.getMode();
```

### `getModeState()`

Return `'drawing'` while a draft exists, or `'ready'` otherwise.

```javascript
const drawing = draw.getModeState() === 'drawing';
```

### `appendCoordinates()`

Append `[longitude, latitude]` positions to the active drawing tool. Points commit immediately; use `finishDrawing()` to submit other shapes.

```javascript
draw.setMode('line');
draw.appendCoordinates([[120.14, 30.25], [120.16, 30.26]]);
```

### `removeLastPoint()`

Remove the last vertex from the draft without changing committed features.

```javascript
draw.removeLastPoint();
```

### `finishDrawing()`

Validate and commit the draft, returning the new feature. Return `undefined` if no draft exists or validation fails.

```javascript
const feature = draw.finishDrawing();
```

### `abortDrawing()`

Discard the current draft without changing committed data.

```javascript
draw.abortDrawing();
```

### `add()`

Add a GeoJSON `Feature` or `FeatureCollection` and return the new feature IDs.

```javascript
const [id] = draw.add({
  type: 'Feature', properties: {}, geometry: { type: 'Point', coordinates: [120.14, 30.25] },
});
```

### `get()`

Read a copy of a feature by ID, or return `undefined` if not found.

```javascript
const feature = draw.get('lake');
```

### `getAll()`

Return a copy of committed data as a `FeatureCollection`. Pass `bbox: true` to calculate each feature's bounding box for this export only.

```javascript
const data = draw.getAll({ bbox: true });
```

### `set()`

Replace all features with the supplied `FeatureCollection`.

```javascript
draw.set({ type: 'FeatureCollection', features: [] });
```

### `delete()`

Delete features by one ID or an array of IDs.

```javascript
draw.delete('lake');
```

### `deleteSelected()`

Delete all selected features.

```javascript
draw.deleteSelected();
```

### `deleteAll()`

Clear committed features and the selection.

```javascript
draw.deleteAll();
```

### `setFeatureProperty()`

Set one property without replacing the feature's other properties.

```javascript
draw.setFeatureProperty('lake', 'name', 'West Lake');
```

### `selectFeature()`

Replace the selection with one feature without switching tools. Has no effect in `static` mode.

```javascript
draw.selectFeature('lake');
```

### `selectFeatures()`

Replace the selection. The last valid ID becomes the primary selection. Has no effect in `static` mode.

```javascript
draw.selectFeatures(['lake', 'park']);
```

### `clearSelection()`

Clear the selection without deleting features.

```javascript
draw.clearSelection();
```

### `getPrimary()`

Return the primary selected feature, or `undefined` if nothing is selected.

```javascript
const primary = draw.getPrimary();
```

### `getSelectedIds()`

Return the IDs of all selected features.

```javascript
const ids = draw.getSelectedIds();
```

### `getSelectedFeatures()`

Return copies of all selected features.

```javascript
const selected = draw.getSelectedFeatures();
```

### `canUndo()`

Return whether an undo is available.

```javascript
const canUndo = draw.canUndo();
```

### `canRedo()`

Return whether a redo is available.

```javascript
const canRedo = draw.canRedo();
```

### `undo()`

Restore the previous history snapshot. Return `true` on success.

```javascript
draw.undo();
```

### `redo()`

Restore the last undone change. Return `true` on success.

```javascript
draw.redo();
```

### `on()`

Listen for a Draw event. Use `change` to save data or keep application state in sync.

```javascript
draw.on('change', ({ action, data }) => console.log(action, data));
```

#### Events

| Group | Events | When to use them |
| --- | --- | --- |
| Data | `change` | Committed data changed. Read `data`, or distinguish operations by `action`. |
| Data | `create`, `update`, `delete`, `clear` | Listen for completed drawings, interactive edits, deletion, and clearing. For `delete` and `clear`, `features` contains the removed features. |
| Drawing | `drawstart`, `drawend`, `drawabort` | Track when a draft starts, commits, or is canceled. `drawend` includes the new feature. |
| Selection | `select`, `deselect`, `selectionchange` | Track individual selection changes or read the full selection. |
| Editing | `dragstart`, `dragging`, `dragend`, `vertexadd`, `vertexremove` | Track dragging or vertex insertion and removal. |
| Snapping | `snap`, `unsnap` | Read the `position` when snapping starts or ends. |
| Mode | `modechange` | Read `mode` when the tool changes. |
| Lifecycle | `ready`, `destroy` | Track when Draw is ready or destroyed. |
| Errors | `error` | Read the error and, for a geometry validation error, the validation `phase`. |

Each event includes `mode` (the tool at dispatch) and `data` (the committed `FeatureCollection`). Depending on the event, it may also include `action`, `feature`, `features`, `vertex`, `position`, `error`, and `phase`. For `selectionchange`, `feature` is the primary selection and `features` is the entire selection.

Completing a drawing emits `drawend`, `create`, then `change`. Whether triggered through the toolbar, a shortcut, or the API, deletion emits `delete` then `change`, and clearing emits `clear` then `change`. If the selection changes, `selectionchange` comes first. Importing with `add()` or `set()` does not emit `create`.

- `change.action`: `create`, `add`, `set`, `delete`, `clear`, `propertychange`, `undo`, `redo`, `move`, `changeCoordinates`, `addVertex`, `removeVertex`.
- `update.action`: `move`, `changeCoordinates`.

### `off()`

Remove an event listener using the same function reference passed to `on()`.

```javascript
const log = ({ data }) => console.log(data);
draw.on('change', log);
draw.off('change', log);
```

### `setHint()`

Override the hint with text or an HTML element. This does not enable hints disabled by `hints: false`.

```javascript
draw.setHint('Click to add a vertex.');
```

## Common workflows

### Editing and multi-selection

In `edit` or `select`, Shift-click to toggle individual shapes, or Shift-drag from empty space to add shapes in a box. In `edit`, drag a selected shape to move the group. Only the primary selection shows vertex handles. For a selection-only UI, start in `select` and omit the `edit` button from the toolbar.

```javascript
draw.setMode('edit');
draw.selectFeatures(['lake', 'park']); // park is the primary selection
```

### Touch

Tap with one finger to add vertices or select a shape. Drag a handle to edit. When a line or polygon has enough vertices, tap the first vertex or tap the last vertex again to finish. No extra configuration is required.

### Programmatic drawing

Hide the built-in toolbar and call the drawing API from your own controls. Unlike importing with `add()`, `finishDrawing()` runs drawing validation.

```javascript
draw.update({ buttons: [] });
draw.setMode('line');
draw.appendCoordinates([[120.14, 30.25], [120.16, 30.26]]);
const feature = draw.finishDrawing();
```

### Importing and exporting GeoJSON

Draw supports `Point`, `MultiPoint`, `LineString`, `MultiLineString`, `Polygon`, and `MultiPolygon`. Rectangles and circles export as `Polygon` features and keep `properties.drawType`. Circles also keep `properties.center` and `properties.radius` in meters. Drafts, guides, and selection state are not exported.

```javascript
draw.set({
  type: 'FeatureCollection',
  features: [{
    type: 'Feature', id: 'lake', properties: { name: 'West Lake' },
    geometry: { type: 'Point', coordinates: [120.148, 30.249] },
  }],
});
const saved = draw.getAll();
```
