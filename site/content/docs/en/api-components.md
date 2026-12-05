# Component API

`Map` manages three component types. `type` identifies the configuration and `id` identifies the instance.

## Map methods for components

| Method | Behavior |
| --- | --- |
| `addComponent(config)` | Waits for the map and returns a promise of the component instance. The ID must be unique. |
| `getComponent(id)` | Returns the instance or `undefined`. |
| `updateComponent(id, patch)` | Shallow-merges the options and returns a promise of the same instance. Rejects if the ID does not exist. |
| `removeComponent(id)` | Removes the component and returns `true`, or returns `false` if the ID does not exist. |

An instance’s `options` exposes its current configuration. `ControlUpdate`, `PopupUpdate`, and `ScaleUpdate` describe the mutable fields and preserve `id` and `type`. See [map components](/documentation/components/) for examples.

## Shared options

| Field | Type | Default / description |
| --- | --- | --- |
| `id` | `string` | Required and unique among components on the map. |
| `visible` | `boolean` | Defaults to `true`. |
| `offsetX`, `offsetY` | `number` | Default to `0` CSS pixels. Positive values go right or down. |

`control` and `scale` also have `position: ControlPosition`. The positions are `top-left`, `top`, `top-right`, `bottom-left`, `bottom`, `bottom-right`, `left-top`, `left`, `left-bottom`, `right-top`, `right`, and `right-bottom`.

## ControlConfig

`type: 'control'`. `position` defaults to `top-right`. `buttons` takes one `ControlButtonGroup` or an array of groups and defaults to `['zoom-in', 'zoom-out']`. The third built-in option, `reset-view`, restores the initial camera. A `CustomControlButton` requires `id`, `label`, `icon`, and `onClick({ map, event })`.

## PopupConfig

`type: 'popup'`. Supply a coordinate pair as `coordinates` and a string or `HTMLElement` as `content`. `closeButton` defaults to `true`. Clicking it sets `visible` to `false`.

## ScaleConfig

`type: 'scale'`. `position` defaults to `bottom-left`. `unit` is `metric` by default and also accepts `imperial`. `maxWidth` defaults to 100 CSS pixels and limits the bar’s width or height depending on its orientation. In a planar view, coordinate distances are treated as meters.
