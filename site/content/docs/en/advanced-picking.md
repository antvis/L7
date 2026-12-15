# Picking and layer interaction

Picking finds the feature under a position on the screen. Pickable layers can pass hit information to your app through `onClick` and `onHover`.

## Enable hover tooltips and selection

Set `pickable: true` on the layer before adding it. Bind a tooltip field and a selection style. Moving off the layer hides the tooltip. Clicking the selection again or clicking empty space clears it.

```javascript
map.addFeatureInteraction('districts', {
  tooltip: 'name',
  hover: { fill: '#f6d5a5' },
  selection: { fill: '#ffb347', stroke: '#994a12' },
});
```

`setData()` and `updateLayer()` keep the interaction binding. Point, line, arc and polygon layers keep the selection when the selected feature has the same explicit ID before and after the update, from GeoJSON `id` or the `featureId` option. Hover is recalculated when the camera or projection changes, even when the mouse stays still.

## Show a place name on click

This example reuses `points` from [converting rows to GeoJSON](/documentation/data/). Add a hidden popup first, then update that same popup on each hit.

```javascript
await map.addComponent({
  id: 'details',
  type: 'popup',
  coordinates: [0, 0],
  content: '',
  visible: false,
  offsetY: -10,
});

await map.addLayer({
  id: 'clickable-places',
  type: 'point',
  data: points,
  radius: 9,
  fill: '#1677ff',
  onClick: ({ featureIndex, properties }) => {
    const coordinates = points.features[featureIndex].geometry.coordinates;
    void map.updateComponent('details', {
      coordinates,
      content: String(properties?.name ?? 'Unnamed place'),
      visible: true,
    }).catch(console.error);
  },
});
```

On layers that support picking, supplying `onClick` or `onHover` enables picking by default. Use `pickable: false` to disable it explicitly. `onHover` gets a `PickInfo` when a new feature is entered and `null` when the previous feature is left. Use it to update a tooltip or a selected row.

## Read the hit

`PickInfo` includes `layer`, `featureIndex`, physical pixel coordinates `x` and `y`, CSS-pixel coordinates `pixel`, map coordinates `coordinate`, and nullable `properties`. A pointer outside the globe has a null `coordinate`. For the point layer above, `featureIndex` identifies the original point. Clusters, grids, hexagons, and MVT use indexes in their own rendered data. Read their application attributes from `properties`.

L7 searches from the top of the stack down. Higher `zIndex` values come first. Ties favor the layer added later. The search skips invisible, non-pickable, or masked features. The map-level `onClick` callback receives `pickInfo: null` on empty space. For a tooltip that follows the pointer, supply `onPointerMove` in `MapOptions` to receive updates within the same feature. Try [clicking an airport to inspect its attributes](/examples/pick-airport-click/).

The trips layer picks the most recently rendered trail. When picking is enabled for `model`, a hit tests the mesh bounds and returns `featureIndex: 0`. For `point-cloud`, picking returns the original input index of a rendered point.

## Pick manually

Set `pickable: true` when adding the layer to pick without callbacks. `map.project()` returns CSS pixels, so multiply by the device pixel ratio before passing the coordinates to `map.pick()`.

```javascript
await map.ready;
const pixel = map.project([120.148, 30.249]);

if (pixel) {
  const dpr = window.devicePixelRatio || 1;
  const info = map.pick([pixel[0] * dpr, pixel[1] * dpr]);
  console.log(info?.properties);
}
```

See [coordinate conversion](/documentation/basemaps/camera/) for pixel conventions and [components](/documentation/components/) for popup updates.
