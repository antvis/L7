# Map drawing

Use the `draw` component to create and edit points, lines, polygons, rectangles, and circles, with GeoJSON as the public data format. Try the [interactive drawing and editing example](/examples/draw-basic/), or see the [Draw API](/documentation/draw/configuration/) for all options.

## Quick start

The `map` below comes from [Quick start](/documentation/quickstart/). The built-in toolbar is ready after the component is added.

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

The default toolbar contains selection, five drawing tools, undo, redo, delete, and clear. Set `controls: false` to hide the toolbar and use the API exclusively, as shown in [programmatic drawing and export](/examples/draw-programmatic/).

> A map supports one active Draw instance. Call `map.removeComponent(id)` to remove the existing instance before adding another.

## Choose a drawing mode

Use `setMode(mode, options?)` to switch modes. The second argument applies only to the current mode session; use `modeOptions` for persistent per-mode configuration.

| Mode | Purpose |
| --- | --- |
| `select` | Select, move, and edit existing features; the default mode |
| `point` | Click to add points; continuous drawing is enabled by default |
| `line` | Add vertices and finish with a double-click, a click on the first vertex, or Enter |
| `polygon` | Add vertices and finish with a double-click, a click on the first vertex, or Enter |
| `rectangle` | Create a rectangle from two corners |
| `circle` | Create a circle from its center and radius |
| `static` | Display data without selection or editing |

Rectangles and circles support `click-move`, `click-drag`, and `click-move-or-drag`. Lines and polygons also support drag sampling with `dragSample`, which configures sampling distance and time interval.

```javascript
draw.setMode('circle', {
  interaction: 'click-move-or-drag',
  steps: 64,
});
```

Set `editable: false` to allow selection without editing. With `multiple: false`, no more features can be drawn once one exists; `maxCount` limits how many features can be created by drawing. Neither option limits imports through data APIs. Use `modeOptions` to configure minimum and maximum vertex counts and continuous drawing for each geometry mode.

## Draw and edit

### Mouse and keyboard

| Action | Interaction |
| --- | --- |
| Add a point or vertex | Click the map |
| Preview geometry | Move the pointer |
| Finish a line or polygon | Double-click, click the first vertex, or press Enter |
| Cancel the draft | Escape or `abortDrawing()` |
| Remove the last draft vertex | `removeLastPoint()` |
| Select a feature | Click it in `select` mode |
| Add to or remove from selection | Shift + click a feature |
| Append features with box selection | Shift + drag from an empty area |
| Move the selection | Drag any selected feature |
| Move a feature or vertex | Drag after selection; vertex editing only affects the primary feature |
| Insert a vertex | Drag a segment midpoint |
| Delete a vertex | Right-click it, subject to minimum vertex counts |
| Delete selected features | Delete, Backspace, the toolbar, or `deleteSelected()` |
| Undo/redo | Ctrl/Cmd + Z, Ctrl/Cmd + Shift + Z |

Shortcuts work while the map container has focus. Click the map or a draw tool to focus it. Set `keyboard: false` to disable all shortcuts.

### Editing and multi-selection

Rectangles support corner editing, while circles support center and radius editing. Use `edit` to independently disable feature dragging, vertex dragging, midpoint insertion, and vertex deletion. See [feature and vertex editing](/examples/draw-editing/) and [rectangles and circles](/examples/draw-shapes/).

For multi-selection, `getSelected()` still returns the primary feature, while `getSelectedIds()` and `getSelectedFeatures()` return the full selection. Use `selectFeatures(ids)` to replace the selection programmatically; the last valid ID becomes primary.

A batch move is one history transaction and rolls back entirely if any feature fails validation. Delete and `deleteSelected()` remove all selected features. Set `boxSelect: false` to disable box selection.

### Touch interaction

Touch is enabled by default for one-finger taps, double-tap completion, and feature/vertex dragging. `touchBuffer` defaults to 25 CSS pixels, and a second finger cannot take over the active interaction.

Set `touchEnabled: false` at runtime to disable touch interaction. Destroying the component restores the map's previous `touch-action`.

## GeoJSON data

Use the data APIs to import, read, replace, or delete features:

```javascript
const ids = draw.add(featureOrCollection);
const feature = draw.get(ids[0]);
const all = draw.getAll();

draw.set(savedFeatureCollection);
draw.delete(ids[0]);
draw.deleteAll();
draw.setFeatureProperty(ids[0], 'name', 'Protected area');
```

Creation and editing support `Point`, `MultiPoint`, `LineString`, `MultiLineString`, `Polygon`, and `MultiPolygon`. Multi features can be dragged as a whole or edited at any part/ring vertex or midpoint, and exports retain the original Multi geometry type. The [Multi import and editing example](/examples/draw-multi/) covers all three Multi geometries.

Public data excludes temporary vertices, midpoints, guides, and selection state. `get()` and `getAll()` return copies. Set `bbox: true` to include a bounding box on exported features.

Rectangles and circles are exported as polygons with `properties.drawType`. Circles also retain `properties.center` and `properties.radius` in meters.

## History

History is enabled by default. Use `history: false` to disable it or `history.maxSize` to change the default capacity of 100 snapshots. Creation, editing, deletion, clearing, data replacement, and property updates are recorded.

```javascript
draw.undo();
draw.redo();
console.log(draw.canUndo(), draw.canRedo());
```

`undo()` and `redo()` return whether history was restored. See [undo, redo, and shortcuts](/examples/draw-history/) for toolbar and keyboard interactions.

## Geometry constraints

Use `constraints` to restrict geometry creation and editing:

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

Lengths use meters and areas use square meters. Built-in constraints apply to creation and editing before custom `validate`. Invalid edits are not committed and emit `error` with a reason.

- `allowSelfIntersection: false` checks intersections across the whole Feature, including parts and rings.
- `containWithin` permits boundary contact but rejects holes and exterior crossings.
- `preventIntersectionWith` includes touching and full containment.
- If any feature violates a constraint during a batch move, the entire batch is rejected.

See [polygons, area, and validation](/examples/draw-polygon/) for custom validation and area measurements.

## Snapping

Configure `snapping` to snap new or dragged positions to vertices, segments, midpoints, or angle increments:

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

The editor snaps to its own features by default. `snapping.data` also accepts a `FeatureCollection`, a `Feature[]`, or a function returning either. Coordinate snapping takes priority over segment snapping, and tolerances use CSS pixels.

`toMidpoint` works independently. `toDegree` constrains new vertices when no other snap matches, with `backTracking` controlling reverse directions. `toCustom` runs before built-in snapping.

Set `showGuides: true` to display guides and reference lines, use `styles.snapColor` for their color, and listen to `snap`/`unsnap` for state changes. See the [advanced snapping example](/examples/draw-snapping/).

## Helper and styles

The helper is enabled by default. Customize its messages or disable it:

```javascript
await map.updateComponent('editor', {
  helper: {
    draw: 'Click to start',
    drawContinue: 'Add another vertex',
    drawFinish: 'Double-click or press Enter to finish',
  },
});

draw.setHelper('Custom helper');
```

Use `styles` for normal, hover, selected, draft, handle, and measurement styles. Use `iconColor` and `activeIconColor` for the SVG toolbar icons:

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

See [custom drawing theme](/examples/draw-style/) for runtime updates and [lines and distance](/examples/draw-line/) for measurements. See the [Draw API](/documentation/draw/configuration/) for all configuration, methods, and events.
