# Layer API

Use `Map` to add, update, remove, and pick layers. The examples use `map` and the point collection from the [quick start](/documentation/quickstart/), called `points` below.

## Map methods for layers

| Method | Purpose |
| --- | --- |
| [`addLayer`](#addlayer) | Builds and adds a layer |
| [`getLayer`](#getlayer) | Looks up a layer by ID |
| [`updateLayer`](#updatelayer) | Updates layer configuration |
| [`setData`](#setdata) | Replaces layer data |
| [`addFeatureInteraction`](#addfeatureinteraction) | Bind a hover tooltip or single selection |
| [`setFeatureStates`](#setfeaturestates) | Overrides feature color or visibility in a batch |
| [`removeLayer`](#removelayer) | Removes a layer |
| [`pick`](#pick) | Picks a feature at a canvas pixel |

### `addLayer`

`map.addLayer(configOrLayer: LayerConfig | Layer, display?: LayerDisplayOptions): Promise<Layer>`

Waits for map initialization and builds layers in call order. IDs must be unique. The optional display argument overrides matching config fields. The Promise rejects if the layer fails to build. Passing `CogLayerConfig` returns a layer typed with [`queryPixel`](/api/layer-types/#querypixel).

```typescript
await map.addLayer({ id: 'places', type: 'point', data: points }, { zIndex: 10 });
```

### `getLayer`

`map.getLayer(id: string): Layer | undefined`

Returns the current layer instance by ID. Returns `undefined` before the layer is added or after it is removed.

```typescript
const visible = map.getLayer('places')?.visible;
```

### `updateLayer`

`map.updateLayer(id: string, patch: LayerUpdate): Promise<Layer>`

Shallow-merges config while retaining `id` and `type`. Supply complete replacement values for nested fields. It generally builds a new layer, then replaces the old instance in place after success. Display-only updates to `zIndex`, `minVisibleZoom`, and `maxVisibleZoom` update in place for both config-based and custom layers. The Promise rejects if the ID is missing or the update fails.

```typescript
const layer = await map.updateLayer('places', { radius: 12 });
```

### `setData`

`map.setData(id: string, data: LayerDataInput): Promise<Layer>`

Replaces `data` on a configuration-based layer and returns the updated layer. The input depends on the layer type. For example, point layers accept `DataInput` and vector tiles use a URL template. Use `updateLayer(id, { image })` to replace bitmap imagery.

```typescript
await map.setData('places', '/example-data/cities.geojson');
```

### `addFeatureInteraction`

`map.addFeatureInteraction(id: string, options: FeatureInteractionOptions): () => void`

Bind any combination of hover tooltips, hover styling, and single selection to an existing pickable layer. `tooltip` accepts a property name or a callback returning plain text. `hover` and `selection` accept `fill` and `stroke` and require layer highlight support and a picked feature ID. Selection styling takes precedence on the same feature. Leaving a feature clears hover styling while preserving styles and visibility set through `setFeatureStates()`. Call the returned function to clear highlights and remove the tooltip. Replacing or removing the layer disposes of the binding.

### `setFeatureStates`

`map.setFeatureStates(layerId: string, updates: ReadonlyMap<FeatureId, FeatureState | null>): void`

Applies to `point`, `polygon`, `line`, `arc`, and `mvt`. Ordinary layers resolve IDs from `featureId`, the GeoJSON `feature.id`, or the row index, in that order. Points and polygons support `fill` overrides and `stroke` overrides when an outline is configured. Lines and arcs support `stroke`. Each entry replaces the override for its ID. Pass `null` to restore the base style. `visible: false` also excludes the feature from picking.

MVT uses the field configured by [`promoteId`](/api/layer-types/#mvt) or the tile feature ID. Use the hit’s `featureId` to update state. Fragments with the same ID in a source layer share state, which is reapplied as tiles reload. Overrides belong to the current layer instance.

```typescript
map.setFeatureStates('areas', new Map([
  ['selected', { fill: '#00aaff' }],
  ['excluded', { visible: false }],
]));
```

### `removeLayer`

`map.removeLayer(id: string): boolean`

Removes and destroys the layer by ID. Returns `true` when it was present and `false` when the ID is absent.

```typescript
const removed = map.removeLayer('places');
```

### `pick`

`map.pick(pixel: [number, number]): PickInfo | null`

Uses physical pixels relative to the top-left of the canvas. Searches the stack from top to bottom for the first visible, pickable hit allowed by the mask. `PickInfo` contains `layer`, `featureIndex`, `x`, `y`, CSS coordinates `pixel`, nullable map coordinates `coordinate`, and nullable `properties`. Returns `null` if nothing is hit.

```typescript
await map.addLayer({ id: 'pickable-places', type: 'point', data: points, pickable: true });
const pixel = map.project([120.148, 30.249]);
if (pixel) {
  const dpr = window.devicePixelRatio || 1;
  console.log(map.pick([pixel[0] * dpr, pixel[1] * dpr])?.properties);
}
```

## Find options by type

`LayerConfig` is the union of layer configurations. Each config needs a unique `id` and a `type`. See [layer configurations](/api/layer-types/) for data types, styling options, and examples.

### `LayerDisplayOptions`

| Field | Behavior |
| --- | --- |
| `zIndex` | Defaults to 0. Higher values draw above lower values. Later additions win ties. |
| `minVisibleZoom` | Inclusive minimum zoom. Omit for no lower limit. |
| `maxVisibleZoom` | Inclusive maximum zoom. Omit for no upper limit. |

Rendering, masks, and picking use the same visible range. Tile options `minTileZoom` and `maxTileZoom` control tile selection.

```typescript
await map.updateLayer('places', { zIndex: 10, minVisibleZoom: 6, maxVisibleZoom: 18 });
```

### `AccessorValue`

Fields such as `radius` and `fill` accept constants, a `({ properties, index }) => value` function, or a `ChannelSpec` with `field`, `scale`, and `fallback`. Colors are hex strings or RGBA tuples with channels from 0 to 1. Scales include `identity`, `linear`, `sqrt`, `log`, `quantize`, `threshold`, and `ordinal`. See [data-driven styling](/documentation/layers/style/).

```typescript
await map.updateLayer('places', { radius: { field: 'radius', fallback: 5 } });
```

### `LayerSpec`

`LayerSpec` describes JSON configuration with constants and field mappings. Runtime functions, callbacks, and `DataTable` use `LayerConfig`. Validate external JSON in your application before passing it to `addLayer`. See [serializable layers](/documentation/advanced/layer-spec/).

```typescript
import type { LayerSpec } from '@antv/l7';

const spec: LayerSpec = { id: 'saved-places', type: 'point', data: '/places.geojson' };
const json = JSON.stringify(spec);
```

## Custom layers

The `Layer` interface requires `id`, `visible`, `pickable`, and the methods below. Register the instance with `map.addLayer(layer)` so the map can call its lifecycle methods.

| Member | Usage |
| --- | --- |
| `build(context, signal?)` | Allocates GPU resources with `context.device` and `context.viewport`. May return a Promise. Use `signal` to cancel pending resource loads. |
| `draw(renderPass, viewport)` | Submits drawing commands on each redraw. |
| `pick(pixel, viewport)` | Returns a hit index or `null`. |
| `destroy()` | Releases layer resources. |
| `getFeatureProperties?(index)` | Supplies derived attributes for a picked feature. |
| `context.invalidate()` | Requests a frame after animation, data, or asynchronous resources change. |

```typescript
import type { Layer } from '@antv/l7';

const layer: Layer = {
  id: 'custom',
  visible: true,
  pickable: false,
  build() {},
  draw() {},
  pick: () => null,
  destroy() {},
};
await map.addLayer(layer);
```
