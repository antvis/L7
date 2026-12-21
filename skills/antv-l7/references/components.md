# Components

Use `await map.addComponent({ id, type, ...options })` with one of `control`, `marker`, `popup`, or `scale`. Use `getComponent(id)` to look it up, `await map.updateComponent(id, patch)` to update the same instance, and `map.removeComponent(id)` to remove it.

- A `control` accepts a flat button array or nested groups, for example `buttons: ['zoom-in', 'zoom-out', 'reset-view']`. A custom button uses `{ id, label, icon, onClick }`.
- A `scale` can use `unit: 'metric'` or `'imperial'`. In a `cartesian` view, set `metersPerUnit` on the view to show real distances.
- A `popup` requires `coordinates` and `content`. A string is plain text; use an `HTMLElement` for DOM content. Closing a popup hides it; set `visible: true` to reopen it.
- A `marker` requires `coordinates`. Use it for a few interactive locations, not a dataset of points (use an `icon` or `point` layer). It defaults to a pin anchored at its tip. Use `icon` (`pin`, `flag`, `car`, `parking`, `restaurant`), `color`, or `size` (CSS pixel width) for built-in variations. `element` replaces the pin entirely; use `anchor: 'center'` for centered custom DOM.
- Render a legend as application HTML, not an L7 component. Reuse the categories or breaks and colors from the layer's style mapping.

## Open a popup on click

With `map`, `center`, and the `places` layer from [Map](map.md) and [Layers](layers.md), create one hidden popup and update it at the clicked map coordinate.

```typescript
await map.addComponent({
  id: 'details', type: 'popup', coordinates: center, content: '', visible: false,
});

await map.updateLayer('places', {
  onClick({ coordinate, properties }) {
    if (!coordinate) return;
    void map.updateComponent('details', {
      coordinates: coordinate,
      content: String(properties?.name ?? ''),
      visible: true,
    }).catch(console.error);
  },
});
```

## Select a coordinate by dragging

```typescript
await map.addComponent({
  id: 'pickup', type: 'marker', coordinates: center, draggable: true,
  onDragEnd({ coordinates, cancelled }) {
    if (!cancelled) console.log(coordinates);
  },
});
```

Drag updates `coordinates` automatically in standalone views, including Globe. Use `onDragEnd` for committing changes; a cancelled drag restores the starting coordinate. To show details, update a separate Popup from `onClick` rather than trying to bind one to the marker.

Sources: [Component configuration](https://l7.antv.vision/documentation/components/configuration/index.md), [Map API](https://l7.antv.vision/documentation/map/index.md#map-methods-for-components).
