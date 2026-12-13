# Map components

Use `map.addComponent(config)` to add controls, popups, and scale bars. Components are DOM elements above the map. Each has an `id` you can use to update or remove it.

## Zoom and reset buttons

```javascript
await map.addComponent({
  id: 'navigation',
  type: 'control',
  position: 'right-top',
  offsetX: -12,
  offsetY: 12,
  buttons: [['zoom-in', 'zoom-out'], ['reset-view']],
});
```

`buttons` can be one group or several. By default, it shows zoom-in and zoom-out, which change zoom by one level. `reset-view` restores the camera from the time L7 finished initializing. For a custom button use `{ id, label, icon, onClick }`. The `icon` is text or a DOM element, and the handler receives `{ map, event }`.

The default position is `top-right`. Positions starting with `left` or `right` stack buttons vertically. Those starting with `top` or `bottom` lay them out horizontally. Offsets use CSS pixels, positive to the right and downward. See the [component API](/api/components/) for all positions.

## Show a popup

```javascript
await map.addComponent({
  id: 'place-popup',
  type: 'popup',
  coordinates: [120.148, 30.249],
  content: 'West Lake',
  offsetY: -12,
  closeButton: true,
});
```

The popup follows its map `coordinates`. The close button hides it and keeps its ID and configuration. Show it again with `await map.updateComponent('place-popup', { visible: true })`. Strings display as plain text. Pass an `HTMLElement` for images, links, or buttons. See [picking](/documentation/advanced/picking/) to open a popup on layer clicks.

## Add a scale bar

```javascript
await map.addComponent({
  id: 'distance',
  type: 'scale',
  position: 'bottom-left',
  offsetX: 12,
  offsetY: -12,
  unit: 'metric',
  maxWidth: 100,
});
```

`metric` displays meters or kilometers. `imperial` displays feet or miles. The scale bar updates with the camera. In a `cartesian` view, the scale bar appears when `metersPerUnit` is configured. Legacy `simple` treats each coordinate unit as one meter. `maxWidth` is the maximum length in CSS pixels, including when the scale bar is vertical.

## Update and remove components

`addComponent` waits for map readiness. Find a component with `getComponent(id)`, change its options with `updateComponent(id, patch)`, or remove it with `removeComponent(id)`. `map.destroy()` removes all components.

```javascript
await map.updateComponent('place-popup', { visible: true });
map.removeComponent('place-popup');
```
