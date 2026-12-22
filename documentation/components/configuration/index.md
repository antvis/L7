# Component configuration

Configure controls, popups, markers, scale bars, and drawing in L7 with `map.addComponent`.

The examples use `map` from the [quick start](https://l7.antv.vision/documentation/quickstart/index.md). See the [component overview](https://l7.antv.vision/documentation/components/index.md) to choose a component.

## `control`

Place zoom, reset, and custom buttons above the map.

**Minimal example**

```typescript
await map.addComponent({ id: 'zoom-buttons', type: 'control', buttons: ['zoom-in', 'zoom-out'] });
```

**Configuration** · `ControlConfig`

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `id` | `string` | - | Required and unique among components on the map. |
| `type` | `'control'` | - | Required. Selects map controls. |
| `position` | `ControlPosition` | `top-right` | Dock at `top-left`, `top`, `top-right`, `bottom-left`, `bottom`, `bottom-right`, `left-top`, `left`, `left-bottom`, `right-top`, `right`, `right-bottom`. Positions starting with `left` or `right` are vertical; the others are horizontal. |
| `buttons` | `ControlButtonGroup \| readonly ControlButtonGroup[]` | `['zoom-in', 'zoom-out']` | Pass a single button array or nested arrays for groups. Accepts `zoom-in`, `zoom-out`, `reset-view`, and custom buttons. Zoom buttons change zoom by one level. `reset-view` restores the initial camera. Built-ins are disabled when the camera is read-only. |
| `visible` | `boolean` | `true` | Whether to display the component. |
| `offsetX` | `number` | `0` | Horizontal offset in CSS pixels from the docked position, positive to the right. |
| `offsetY` | `number` | `0` | Vertical offset in CSS pixels from the docked position, positive downward. |

A custom button object (`CustomControlButton`) takes an `id`, accessible `label`, `icon`, and `onClick({ map, event })`. The `icon` can be text or an `HTMLElement`.

```typescript
await map.addComponent({
  id: 'custom-control',
  type: 'control',
  buttons: [{ id: 'home', label: 'West Lake', icon: '⌂', onClick: ({ map }) => map.setCenter([120.148, 30.249]) }],
});
```

[Open the example](https://l7.antv.vision/examples/control-reset/index.md).

## `popup`

Anchor plain text or a DOM element to a map coordinate.

**Minimal example**

```typescript
await map.addComponent({
  id: 'place-popup',
  type: 'popup',
  coordinates: [120.148, 30.249],
  content: 'West Lake',
});
```

**Configuration** · `PopupConfig`

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `id` | `string` | - | Required and unique among components on the map. |
| `type` | `'popup'` | - | Required. Selects a popup. |
| `coordinates` | `[number, number]` | - | Required. `[longitude, latitude]` or `[x, y]` in a planar view. |
| `content` | `string \| HTMLElement` | - | Required. Plain text or an existing DOM element. |
| `closeButton` | `boolean` | `true` | Show a close button. Clicking it sets `visible` to `false`. |
| `interactive` | `boolean` | `true` | Whether the popup receives pointer events. |
| `visible` | `boolean` | `true` | Whether to display the component. |
| `offsetX` | `number` | `0` | Horizontal offset in CSS pixels from the popup anchor, positive to the right. |
| `offsetY` | `number` | `0` | Vertical offset in CSS pixels from the popup anchor, positive downward. |

The popup follows its map `coordinates`. The close button hides it and keeps its ID and configuration. Show it again with `await map.updateComponent('place-popup', { visible: true })`. Strings display as plain text. Pass an `HTMLElement` for images, links, or buttons. See [picking](https://l7.antv.vision/documentation/advanced/picking/index.md) to open a popup on layer clicks.

[Open the example](https://l7.antv.vision/examples/popup-landmark/index.md).

## `marker`

Place a pin or custom DOM at a map coordinate. Use Marker for a few interactive locations, such as a pickup point. Use an `icon` or `point` layer for many features and a `popup` for details.

```typescript
await map.addComponent({
  id: 'pickup', type: 'marker', coordinates: [4.9, 52.37], draggable: true,
  icon: 'car', color: '#157a50', size: 32,
  onDragEnd({ coordinates, cancelled }) {
    if (!cancelled) console.log(coordinates);
  },
});
```

**Configuration** · `MarkerConfig`

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `id` | `string` | - | Required and unique among components on the map. |
| `type` | `'marker'` | - | Required. Selects a marker. |
| `coordinates` | `[number, number]` | - | Required. Use `[longitude, latitude]` in the current map datum, or `[x, y]` in a Cartesian view. |
| `element` | `HTMLElement` | Built-in pin | Use a native button or link for custom interactive content. |
| `icon` | `MarkerIcon` | `'pin'` | Symbol inside the pin: `pin` (dot), `flag`, `car`, `parking` (P), or `restaurant` (cutlery). |
| `color` | `string` | `'#1764d5'` | CSS color of the built-in pin. The symbol stays white. |
| `size` | `number` | `24` | Built-in pin width in CSS pixels. Height scales proportionally. |
| `anchor` | `MarkerAnchor` | `'bottom'` | The part of the marker aligned with the coordinate: `center`, `top`, `bottom`, `left`, `right`, `top-left`, `top-right`, `bottom-left`, or `bottom-right`. |
| `offsetX` / `offsetY` | `number` | `0` | Offset in CSS pixels; positive values move right / down. |
| `visible` | `boolean` | `true` | Globe markers behind the surface are hidden without changing this option. |
| `draggable` | `boolean` | `false` | Mouse or touch drag in standalone views, including Globe. External basemaps may handle gestures differently. |
| `onClick` | `(event: MarkerClickEvent) => void` | - | Fires on click, not after a drag. |
| `onDragStart` / `onDrag` | `(event: MarkerDragEvent) => void` | - | Fires when the pointer crosses the drag threshold / when the coordinate changes during a drag. |
| `onDragEnd` | `(event: MarkerDragEndEvent) => void` | - | Fires once when a drag finishes or the browser cancels the pointer gesture. |

`element` replaces the built-in pin entirely; `icon`, `color`, and `size` do not affect custom DOM.

Callbacks receive `coordinates` and `originalEvent`. The component updates its coordinates while dragging. Releasing outside the globe keeps the last valid coordinate. If the browser cancels the gesture, the marker returns to its starting coordinate and `onDragEnd` reports `cancelled: true`. Use `map.updateComponent` to move the marker in code or `onClick` to update a separate Popup. Markers are DOM overlays and are not included in `map.exportImage()`.

[Draggable pickup point](https://l7.antv.vision/examples/marker-pickup/index.md) · [Globe markers](https://l7.antv.vision/examples/marker-globe/index.md)

## `scale`

Show the distance represented by a segment at the current camera position.

**Minimal example**

```typescript
await map.addComponent({ id: 'distance', type: 'scale', unit: 'metric' });
```

**Configuration** · `ScaleConfig`

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `id` | `string` | - | Required and unique among components on the map. |
| `type` | `'scale'` | - | Required. Selects a scale bar. |
| `position` | `ControlPosition` | `bottom-left` | Dock at `top-left`, `top`, `top-right`, `bottom-left`, `bottom`, `bottom-right`, `left-top`, `left`, `left-bottom`, `right-top`, `right`, `right-bottom`. Positions starting with `left` or `right` are vertical; the others are horizontal. |
| `unit` | `ScaleUnit` | `metric` | `metric` shows meters or kilometers; `imperial` shows feet or miles. |
| `maxWidth` | `number` | `100` | Maximum length in CSS pixels. Limits height in a vertical layout. |
| `visible` | `boolean` | `true` | Whether to display the component. |
| `offsetX` | `number` | `0` | Horizontal offset in CSS pixels from the docked position, positive to the right. |
| `offsetY` | `number` | `0` | Vertical offset in CSS pixels from the docked position, positive downward. |

The scale bar updates with the camera. In a [Cartesian view](https://l7.antv.vision/documentation/basemaps/configuration/index.md#cartesian-view), set `metersPerUnit` to show it.

[Open the example](https://l7.antv.vision/examples/scale-metric/index.md).

## `draw`

Draw and edit points, lines, polygons, rectangles, and circles on the map, and import or export GeoJSON.

**Minimal example**

```typescript
await map.addComponent({ id: 'editor', type: 'draw' });
```

See [DrawConfig](https://l7.antv.vision/documentation/component/draw/index.md#drawconfig) for toolbar, editing, measurement, and snapping options.
