# Component configuration

Configure zoom and reset controls, popups, and scale bars in L7 with `map.addComponent`. Look up positions, offsets, button actions, and units.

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

[Open the example](https://l7.antv.vision/examples/control-reset/).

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

[Open the example](https://l7.antv.vision/examples/popup-landmark/).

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

[Open the example](https://l7.antv.vision/examples/scale-metric/).
