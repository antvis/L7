# Map components

Use a unique component `id` and `await map.addComponent` with `type: 'control'`, `'scale'`, or `'popup'`. Look up the instance with `map.getComponent(id)`. Call `await map.updateComponent(id, patch)` to change its options in place, or `map.removeComponent(id)` to remove it. [Map methods for components](https://l7.antv.vision/documentation/map/#map-methods-for-components) · [Component configuration](https://l7.antv.vision/documentation/components/configuration/)

## Add controls and a scale bar

The control `buttons` can be a flat array or nested arrays of button groups. A custom button takes `id`, `label`, `icon`, and `onClick({ map, event })`. The scale `unit` supports `metric` and `imperial`, and `maxWidth` limits its length in CSS pixels.

```javascript
await map.addComponent({
  id: 'navigation',
  type: 'control',
  position: 'top-right',
  buttons: [['zoom-in', 'zoom-out'], ['reset-view']],
});

await map.addComponent({
  id: 'distance',
  type: 'scale',
  position: 'bottom-left',
  unit: 'metric',
});
```

Use `offsetX` and `offsetY` to move a component right or down in CSS pixels. Positions like `left-top` and `right-top` arrange controls or scales vertically. In a `cartesian` view, set `metersPerUnit` to display a scale bar.

## Show a popup for a picked point

Create one hidden popup and update it as selections change. Use the quick start's `map`, `coordinates`, and inline `places` collection to find the original point by `featureIndex`.

```javascript
await map.addComponent({
  id: 'details', type: 'popup', coordinates, content: '', visible: false,
});

await map.updateLayer('places', {
  onClick({ featureIndex, properties }) {
    void map.updateComponent('details', {
      coordinates: places.features[featureIndex].geometry.coordinates,
      content: String(properties?.name ?? 'Unnamed place'),
      visible: true,
    }).catch(console.error);
  },
});
```

Popup coordinates use `[longitude, latitude]` or planar `[x, y]`. Pass plain text or an `HTMLElement` as `content`. The close button hides the popup, so pass `visible: true` to reopen it. [Picking and feature indexes](styling-and-interaction.md#pick-features)
