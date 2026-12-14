# Layer catalog

A layer draws one representation of a dataset. You can plot the same stops as individual dots in one layer and as a heatmap in another.

## Choose a layer

| What to draw | `type` | Guide |
| --- | --- | --- |
| Places, roads, routes, and regions | `point`, `line`, `arc`, `polygon` | [Vector layers and labels](/documentation/layers/vector/) |
| Icons, text, and area masks | `icon`, `text`, `mask` | [Vector layers and labels](/documentation/layers/vector/) |
| Density, cell statistics, and zoom-based clusters | `heatmap`, `grid`, `hexagon`, `cluster` | [Spatial aggregation](/documentation/layers/aggregation/) |
| Images, raster and vector tiles, and satellite imagery | `bitmap`, `raster-tile`, `mvt`, `cog` | [Imagery and tiles](/documentation/layers/imagery/) |
| Columns, terrain, models, and point clouds | `column`, `terrain`, `terrain-tile`, `model`, `point-cloud` | [3D layers](/documentation/layers/3d/) |
| Timed paths and wind fields | `trips`, `wind` | [Trips and wind](/documentation/layers/animation/) |

## Add, update, and remove layers

In the [quick start](/documentation/quickstart/), `map.addLayer(config)` takes a configuration with a unique `id` and a `type`. Each type has its own input and styling options, such as `radius` for points and `image` for bitmaps. Layers are built in add order. Higher `zIndex` values draw on top, and ties place the later layer on top. See the [layer order and zoom example](/examples/layer-order-zoom/).

```javascript
await map.updateLayer('places', { radius: 12, opacity: 0.75 });
await map.updateLayer('places', { visible: false });
await map.updateLayer('places', { visible: true });
```

`visible` defaults to `true` and `opacity` to `1`. Hidden layers are skipped for rendering and picking. To replace data, use `await map.setData('places', nextData)`. For configuration with an `image` option, use `updateLayer` to change that option. An update rebuilds the layer and replaces it in place after a successful build. Use the instance returned by the update. Call `map.removeLayer('places')` to remove it altogether.

You can also add a layer instance directly. See the [layer API](/api/layers/) for both forms, or read [data-driven styling](/documentation/layers/style/) to style each feature by its properties.
