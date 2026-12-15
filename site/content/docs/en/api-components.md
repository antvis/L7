# Component API

Use `Map` to add and manage controls, popups, and scale bars. The examples use `map` from the [quick start](/documentation/quickstart/).

## Map methods for components

| Method | Purpose |
| --- | --- |
| [`addComponent`](#addcomponent) | Adds a control, popup, or scale |
| [`getComponent`](#getcomponent) | Looks up a component by ID |
| [`updateComponent`](#updatecomponent) | Updates component configuration |
| [`removeComponent`](#removecomponent) | Removes a component |

### `addComponent`

`map.addComponent(config: ControlConfig | PopupConfig | ScaleConfig)`

Waits for initialization and returns `Promise<Control | Popup | Scale>`, narrowed by the config `type`. The Promise rejects for a duplicate ID.

The supported `type` values are `control`, `popup`, and `scale`.

```typescript
const control = await map.addComponent({ id: 'navigation', type: 'control' });
```

### `getComponent`

`map.getComponent(id: string): Control | Popup | Scale | undefined`

Looks up an instance by ID. Returns `undefined` before it is added or after it is removed. Read its configuration through `options`.

```typescript
console.log(map.getComponent('navigation')?.options.visible);
```

### `updateComponent`

`map.updateComponent(id: string, patch: ControlUpdate | PopupUpdate | ScaleUpdate)`

Shallow-merges the patch and resolves to the same instance. Each update type allows changes to its config fields except `id` and `type`. Match the patch to the target component type. The Promise rejects if the ID is missing.

```typescript
await map.updateComponent('navigation', { visible: false });
```

### `removeComponent`

`map.removeComponent(id: string): boolean`

Removes the component and cleans up its DOM and listeners. Returns `true` when the ID exists and `false` otherwise.

```typescript
const removed = map.removeComponent('navigation');
```

## Shared options

| Field | Usage |
| --- | --- |
| `id: string` | Required and unique among components on the map. |
| `visible?: boolean` | Defaults to `true`. |
| `offsetX?: number` | Defaults to 0, in CSS pixels to the right. |
| `offsetY?: number` | Defaults to 0, in CSS pixels down. |

For `control` and `scale`, `position` accepts `top-left`, `top`, `top-right`, `bottom-left`, `bottom`, `bottom-right`, `left-top`, `left`, `left-bottom`, `right-top`, `right`, or `right-bottom`. Positions starting with `left` or `right` use a vertical layout.

## ControlConfig

| Field | Usage |
| --- | --- |
| `type` | Required. `'control'`. |
| `position` | Defaults to `top-right`. |
| `buttons` | One button group or several. Defaults to `['zoom-in', 'zoom-out']`. Use `reset-view` to restore the initial camera. |

```typescript
await map.addComponent({ id: 'zoom-buttons', type: 'control', buttons: ['zoom-in', 'zoom-out'] });
```

A custom button takes an `id`, accessible `label`, `icon`, and `onClick({ map, event })`. The `icon` can be text or an `HTMLElement`.

```typescript
await map.addComponent({
  id: 'custom-control',
  type: 'control',
  buttons: [{ id: 'home', label: 'West Lake', icon: '⌂', onClick: ({ map }) => map.setCenter([120.148, 30.249]) }],
});
```

## PopupConfig

| Field | Usage |
| --- | --- |
| `type` | Required. `'popup'`. |
| `coordinates` | Required. `[longitude, latitude]` or `[x, y]` in a planar view. |
| `content` | Required. Plain text or an `HTMLElement`. |
| `closeButton` | Defaults to `true`. Clicking it sets `visible` to `false`. |
| `interactive` | Whether the popup receives pointer events. Defaults to `true`. |

```typescript
await map.addComponent({
  id: 'place-popup',
  type: 'popup',
  coordinates: [120.148, 30.249],
  content: 'West Lake',
});
```

## ScaleConfig

| Field | Usage |
| --- | --- |
| `type` | Required. `'scale'`. |
| `position` | Defaults to `bottom-left`. |
| `unit` | `metric` (default) or `imperial`. Planar coordinate distances are treated as meters. |
| `maxWidth` | Defaults to 100 CSS pixels. Limits height in a vertical layout. |

```typescript
await map.addComponent({ id: 'distance', type: 'scale', unit: 'metric' });
```

Use [`updateComponent`](#updatecomponent) to change an existing popup or control. See the [map components guide](/documentation/components/) for interaction examples.
