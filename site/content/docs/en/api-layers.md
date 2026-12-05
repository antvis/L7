# Layer API

`Map` accepts a `LayerConfig` or an instance that implements `Layer`.

## Map methods for layers

| Method | Returns | Behavior |
| --- | --- | --- |
| `addLayer(configOrLayer)` | `Promise<Layer>` | Waits for the map and builds the layer. Rejects for a duplicate ID or build failure. |
| `getLayer(id)` | `Layer` or `undefined` | Finds the current layer instance. |
| `updateLayer(id, patch: LayerUpdate)` | `Promise<Layer>` | Shallow-merges configuration, rebuilds, and replaces the layer in place. Keeps `id` and `type`. |
| `setData(id, data: LayerDataInput)` | `Promise<Layer>` | Replaces the configured `data`. Supply the data type required by the layer. |
| `removeLayer(id)` | `boolean` | Removes and destroys the layer. Returns `false` if the ID is absent. |
| `pick(pixel)` | `PickInfo` or `null` | Uses physical pixels to return the first hit on a visible, pickable layer. |

`updateLayer` and `setData` apply to configuration-based layers. To change a layer added as an instance, remove it and add a replacement. Add and update requests run in call order.

## Find options by type

Every `type` has a corresponding `*LayerConfig` type. Class constructors use their corresponding `*Options` types.

| `type` | Class / constructor options | Configuration guide |
| --- | --- | --- |
| `point`, `line`, `arc`, `polygon` | `PointLayer` / `PointOptions`, `LineLayer` / `LineOptions`, `ArcLayer` / `ArcOptions`, `PolygonLayer` / `PolygonOptions` | [Vector layers](/documentation/layers/vector/) |
| `icon`, `text`, `mask` | `IconLayer` / `IconOptions`, `TextLayer` / `TextOptions`, `MaskLayer` / `MaskOptions` | [Labels and masks](/documentation/layers/vector/) |
| `heatmap`, `grid`, `hexagon`, `cluster` | `HeatmapLayer` / `HeatmapOptions`, `GridLayer` / `GridOptions`, `HexagonLayer` / `HexagonOptions`, `ClusterLayer` / `ClusterOptions` | [Spatial aggregation](/documentation/layers/aggregation/) |
| `bitmap`, `raster-tile`, `mvt`, `cog` | `BitmapLayer` / `BitmapOptions`, `RasterTileLayer` / `RasterTileOptions`, `MvtLayer` / `MvtOptions`, `CogLayer` / `CogOptions` | [Imagery and tiles](/documentation/layers/imagery/) |
| `column`, `terrain`, `model`, `point-cloud` | `ColumnLayer` / `ColumnOptions`, `TerrainLayer` / `TerrainOptions`, `ModelLayer` / `ModelOptions`, `PointCloudLayer` / `PointCloudOptions` | [3D layers](/documentation/layers/3d/) |
| `trips`, `wind` | `TripsLayer` / `TripsOptions`, `WindLayer` / `WindOptions` | [Trips and wind](/documentation/layers/animation/) |

`BaseLayerOptions` includes `id`, `opacity`, and `visible`. `PickableLayerOptions` adds `pickable`, `onHover`, and `onClick`. Mappable attributes use `AccessorValue<T>`, a constant, function, or `ChannelSpec<T>`. To store configurations in JSON, use [`LayerSpec`](/documentation/advanced/layer-spec/).

## Class-based and custom layers

```typescript
import { PointLayer, tableFromGeoJSON } from '@antv/l7';

const layer = new PointLayer(tableFromGeoJSON(points), {
  id: 'point-instance',
  getFillColor: '#1677ff',
  getRadius: 8,
});
await map.addLayer(layer);
```

Here `points` is a [point collection](/documentation/data/). A custom `Layer` supplies `id`, `visible`, `pickable`, and these methods:

| Method | When it runs |
| --- | --- |
| `build(device, signal?, viewport?)` | Allocates GPU resources when the layer is added. It can be asynchronous. Use `signal` to cancel pending resource loads. |
| `draw(renderPass, viewport)` | Submits drawing when the map renders. |
| `pick(pixel, viewport)` | Returns a hit index or `null`. Return `null` if the layer does not support picking. |
| `destroy()` | Releases resources when the layer is removed or the map is destroyed. |

Set `needsRedraw` to `true` when an asynchronous resource finishes loading. Implement `getFeatureProperties(index)` to provide derived attributes such as aggregation statistics. See the [Layer interface](https://github.com/antvis/L7/blob/v3/src/layer/layer.ts).
