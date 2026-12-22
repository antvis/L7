# Map drawing

Use the `draw` component to create and edit points, lines, polygons, rectangles, and circles on a map. It provides a toolbar, measurement labels, and GeoJSON import and export. All Draw types can be imported from `@antv/l7`.

## Quick start

Use `map` from [Quick start](/documentation/quickstart/). The default toolbar is ready when `addComponent` resolves. Click **Draw point**, then click the map to place a point.

```typescript
const draw = await map.addComponent({ id: 'editor', type: 'draw' });
draw.on('change', ({ data }) => console.log(data));
```

> A map supports one active Draw instance. Call `map.removeComponent(draw.id)` before adding another.

Draw uses layer IDs formed from the component ID plus `-polygon`, `-line`, `-point`, `-handles`, and `-measurements`. Keep these IDs free when adding your own layers.

[Draw and measure](/examples/draw-basic/) · [Edit existing features](/examples/draw-editing/) · [Draw and export with code](/examples/draw-programmatic/)

## Draw and edit

Use the toolbar or `draw.setMode()` to choose a mode. Use `select` to resume editing and `static` to show the data without interaction.

| Mode | Interaction |
| --- | --- |
| `select` | Select, move, and edit features; the default mode |
| `point` | Click to add a point; stays in point mode by default |
| `line` | Click to add vertices; double-click, click the first vertex, or press Enter to finish |
| `polygon` | Click to add vertices; double-click, click the first vertex, or press Enter to finish |
| `rectangle` | Draw a rectangle from two opposite corners |
| `circle` | Draw a circle from its center and a point on the edge |
| `static` | Display features without selection or editing |

### Mouse, keyboard, and touch

| Action | Interaction |
| --- | --- |
| Preview or cancel a draft | Move the pointer to preview; press Escape to cancel |
| Add to or remove from selection | Shift + click a feature |
| Add several features to the selection | Shift + drag from an empty area |
| Move the selection | Drag any selected feature |
| Edit the primary feature | Drag a vertex or midpoint; right-click a vertex to delete it, subject to the minimum vertex count |
| Delete the selection | Delete, Backspace, or the toolbar delete button |
| Undo or redo | Ctrl/Cmd + Z or Ctrl/Cmd + Shift + Z |

Click the map or a draw tool to focus the map before using keyboard shortcuts. Touch supports one-finger taps, double-tap completion, and dragging features and vertices. A second finger cannot take over an active interaction. Removing Draw restores the map's previous `touch-action`.

In a multi-selection, only the primary feature's vertices are editable. Moving or deleting works on the full selection; a batch move is recorded as one history entry. Rectangles have corner handles, and circles have center and radius handles.

### Programmatic drawing

Set `controls: false` to hide the toolbar when the application supplies its own controls. Points commit as soon as they are appended; call `finishDrawing()` to commit a line or polygon.

```typescript
await map.updateComponent('editor', { controls: false });
draw.setMode('line');
draw.appendCoordinates([[120.14, 30.25], [120.16, 30.26]]);
const feature = draw.finishDrawing();
```

## GeoJSON data

Pass a `FeatureCollection` as `data` to load existing geometry. The following example replaces the current data and enables bounding boxes on export.

```typescript
await map.updateComponent('editor', {
  data: {
    type: 'FeatureCollection',
    features: [{
      type: 'Feature', id: 'lake', properties: { name: 'West Lake' },
      geometry: { type: 'Point', coordinates: [120.148, 30.249] },
    }],
  },
  bbox: true,
});

draw.selectFeature('lake');
draw.setFeatureProperty('lake', 'name', 'Protected area');
const saved = draw.getAll();
```

Supported geometry types are `Point`, `MultiPoint`, `LineString`, `MultiLineString`, `Polygon`, and `MultiPolygon`. Multi geometries retain their original type and can be edited by part or ring. Rectangles and circles export as polygons with `properties.drawType`; circles also retain `properties.center` and `properties.radius` in meters. Exports omit temporary vertices, guides, and selection state.

## Configuration

The examples below configure the `editor` created above. Each update is independent. `map.updateComponent()` shallow-merges the patch, so supply all values you want to keep when replacing a nested option such as `snapping` or `styles`.

### DrawConfig

| Field | Type/default | Description |
| --- | --- | --- |
| `id`, `type` | `string`, `'draw'` | Required; use an ID unique among the map's components |
| `data` | `FeatureCollection` | Initial features; see [GeoJSON data](#geojson-data) |
| `mode` | `DrawMode`, default `'select'` | Initial mode |
| `controls` | `DrawControlItem[] \| false` | Buttons and order; `false` hides the toolbar |
| `visible` | `boolean`, default `true` | Controls both toolbar and drawing layers |
| `position`, `offsetX`, `offsetY` | Same as [Control](/documentation/components/configuration/#control) | Toolbar dock and CSS-pixel offsets; defaults to `'top-left'`, `0`, `0` |
| `editable` | `boolean`, default `true` | Set to `false` to allow selection without editing |
| `autoActive` | `boolean`, default `true` | Selects new features after completion |
| `multiple` | `boolean`, default `true` | With `false`, no more features can be drawn once one exists; data API imports are not limited |
| `maxCount` | `number` | Maximum features created by drawing; data API imports are not limited |
| `pointerTolerance` | `number`, default `10` | Mouse hit tolerance in CSS pixels |
| `touchEnabled` | `boolean`, default `true` | Enables touch drawing and editing; can be updated at runtime |
| `touchBuffer` | `number`, default `25` | Touch hit tolerance in CSS pixels |
| `boxSelect` | `boolean`, default `true` | Enables Shift + empty-area drag box selection |
| `modeOptions` | [`DrawModeOptions`](#drawmodeoptions) by geometry mode | Persistent per-mode options |
| `edit` | [`DrawEditOptions`](#draweditoptions) | Feature drag, coordinate drag, midpoint, and deletion switches |
| `distance`, `area` | [`DrawDistanceOptions`, `DrawAreaOptions`](#measurement-options) | Measurement display and formatting |
| `constraints` | [`DrawConstraintOptions`](#drawconstraintoptions) | Geometry validation |
| `snapping` | `false` or [`DrawSnappingOptions`](#drawsnappingoptions) | Snapping, disabled by default |
| `history` | `false` or [`DrawHistoryOptions`](#drawhistoryoptions) | History, enabled with 100 snapshots by default |
| `keyboard` | `boolean`, default `true` | Keyboard shortcuts |
| `helper` | `boolean` or [`DrawHelperOptions`](#drawhelperoptions) | Drawing helper, enabled by default |
| `styles` | [`DrawStyleOptions`](#drawstyleoptions) | Geometry, handle, guide, and measurement styles |
| `iconColor`, `activeIconColor` | `string` | Normal and active SVG icon colors |
| `bbox` | `boolean`, default `false` | Adds bounding boxes to exported features |

### Toolbar and input

The default toolbar order is `select`, `point`, `line`, `polygon`, `rectangle`, `circle`, `undo`, `redo`, `delete`, `clear`. Add custom buttons using the [Control button format](/documentation/components/configuration/#control).

```typescript
await map.updateComponent('editor', {
  controls: ['select', 'polygon', 'undo', 'delete', {
    id: 'export', label: 'Log GeoJSON', icon: 'JSON',
    onClick: () => console.log(draw.getAll()),
  }],
  visible: true, position: 'top-right', offsetX: -12, offsetY: 12,
  mode: 'polygon', autoActive: true, multiple: true, maxCount: 5,
  keyboard: true, pointerTolerance: 10, touchEnabled: true, touchBuffer: 25,
});
```

### DrawModeOptions

`DrawGeometryMode` is the set of drawing modes, excluding `select` and `static`. Use `modeOptions` for persistent configuration or `setMode(mode, options)` for one mode session. Temporary options take precedence over persistent fields with the same name.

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
      ? { valid: false, reason: 'Draw at least four vertices' }
      : true;
  },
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

```typescript
await map.updateComponent('editor', {
  editable: true,
  boxSelect: false,
  edit: { draggable: false, coordinates: { draggable: true, midpoints: true, deletable: false } },
});
```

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

```typescript
await map.updateComponent('editor', {
  distance: {
    enabled: true, showSegment: true, showTotal: true, showWhen: ['normal', 'active'],
    format: (meters) => `${Math.round(meters)} m`,
  },
  area: {
    enabled: true, showWhen: ['active'],
    format: (squareMeters) => `${(squareMeters / 10_000).toFixed(2)} ha`,
  },
});
```

### DrawConstraintOptions

| Field | Type/default | Description |
| --- | --- | --- |
| `allowSelfIntersection` | `boolean`, default `true` | Set to `false` to reject self-intersecting lines/polygons |
| `minLength`, `maxLength` | `number` | Total LineString/MultiLineString length limits in meters |
| `minArea`, `maxArea` | `number` | Total Polygon/MultiPolygon area limits in square meters, subtracting holes |
| `minRadius`, `maxRadius` | `number` | Circle radius limits in meters |
| `containWithin` | `Feature` | Requires coordinates and segments to stay inside a Polygon/MultiPolygon and outside its holes |
| `preventIntersectionWith` | `FeatureCollection \| Feature[]` | Rejects intersections, including touching and full containment |

Built-in constraints run before custom `validate` during provisional previews, drawn vertices, edit commits, and final creation. Failures emit `error` and the invalid geometry is not committed. Boundary contact is allowed for `containWithin`; crossing outside or into a hole is not. If any feature fails validation during a batch move, the entire batch rolls back.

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

Custom snapping runs first. Vertex snapping takes priority over segment snapping, and midpoint snapping can be used independently. Angle snapping runs only when no other snap matches. Use `styles.snapColor` for guides and `snap`/`unsnap` for state notifications.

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

Set `history.maxSize` to change the default capacity of 100 snapshots. Set `history: false` to disable recording and undo/redo.

```typescript
await map.updateComponent('editor', { history: { maxSize: 30 } });
if (draw.canUndo()) draw.undo();
if (draw.canRedo()) draw.redo();
```

### DrawHelperOptions

Set `helper: false` to disable the helper, or pass an object to replace its default messages.

| Field | Description |
| --- | --- |
| `draw` | Before drawing starts |
| `drawContinue` | While adding vertices |
| `drawFinish` | When the drawing can be finished |
| `edit` | When an editable feature is selected |

```typescript
await map.updateComponent('editor', {
  helper: {
    draw: 'Click to start', drawContinue: 'Add another vertex',
    drawFinish: 'Double-click or press Enter to finish', edit: 'Drag a vertex to edit',
  },
});

draw.setHelper('Draw the boundary of the study area');
```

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

The built-in SVG icons inherit the toolbar text color and active color unless `iconColor` and `activeIconColor` are set.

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

## Methods

### Lifecycle

Draw extends `BaseComponent`, which provides these public members in addition to its own methods:

| Member | Description |
| --- | --- |
| `draw.id: string` | Readonly component ID |
| `draw.type: 'draw'` | Readonly component type |
| `draw.options: Readonly<DrawConfig>` | Current complete configuration |
| `draw.update(patch: DrawUpdate): void` | Synchronously performs a shallow configuration merge; applications typically use `map.updateComponent()` |
| `draw.destroy(): void` | Destroys the instance; applications typically use `map.removeComponent()` to also unregister it from the Map |

`DrawUpdate` is `Partial<Omit<DrawConfig, 'id' | 'type'>>`. `map.updateComponent()` returns a Promise for the same instance; changing `data` replaces the collection, and changing `mode` switches the mode.

```typescript
await map.updateComponent('editor', { visible: false });
map.removeComponent('editor');
```

`addComponent()` waits for the drawing layers to initialize. Removal destroys the layers, toolbar, helper, and listeners, and restores the map's focus state.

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

### Data

`FeatureId` is the feature `id`. Draw preserves supplied IDs and assigns sequential `draw-N` IDs to new features without an ID. Duplicate IDs in the collection throw an error. Read methods return copies, so modifying a returned object does not directly change component data.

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

### Selection

| Method signature | Description |
| --- | --- |
| `draw.selectFeature(id: FeatureId): void` | Replaces the selection with one feature for editing |
| `draw.selectFeatures(ids: readonly FeatureId[]): void` | Replaces the selection; the last valid ID becomes primary |
| `draw.deselectFeature(): void` | Clears the entire selection |
| `draw.getSelected(): Feature \| undefined` | Returns the primary selected feature |
| `draw.getSelectedIds(): FeatureId[]` | Returns all selected IDs |
| `draw.getSelectedFeatures(): Feature[]` | Returns all selected features |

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
import type { DrawEventHandler } from '@antv/l7';

const onChange: DrawEventHandler = ({ action, data }) => console.log(action, data);
const onError: DrawEventHandler = ({ error, feature, phase }) => console.error(error, feature, phase);

draw.on('change', onChange);
draw.on('error', onError);

// Remove listeners when they are no longer needed.
draw.off('change', onChange);
draw.off('error', onError);
```
