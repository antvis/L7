# Styling and interaction

## Style and update an existing layer

Set data-driven properties directly on the layer configuration. Use a constant for uniform styling, `{ field, scale, fallback }` for field-driven styling, or a function receiving `{ properties, index }` for custom runtime logic. Fields can be nested dot paths. Colors accept hex strings or normalized `[r, g, b, a]` tuples.

Using the `places` layer from the skill's example, map visit counts to a bounded radius and keep a fallback for missing values.

```javascript
await map.updateLayer('places', {
  radius: {
    field: 'visits',
    scale: { type: 'linear', domain: [0, 100], range: [4, 16], clamp: true },
    fallback: 4,
  },
});
```

Choose `ordinal` for string, finite number, or boolean categories, `quantize` for equal numeric intervals, and `threshold` for explicit breaks. A threshold range needs one more item than its strictly increasing domain. A `log` domain must be positive. Missing and unmapped values use `fallback` then `scale.unknown`, and can throw if neither is supplied. [Data-driven styling](https://l7.antv.vision/documentation/layers/style/)

Use stable IDs with `map.setData(id, data)`, `map.updateLayer(id, patch)`, and `map.removeLayer(id)`. Higher `zIndex` values draw above lower values, and equal values follow add order. A config update can rebuild and replace the runtime layer, so use the returned instance or look it up again by ID. [Map methods for layers](https://l7.antv.vision/documentation/map/#map-methods-for-layers)

## Style points, icons, and labels

- `point`: `radius` is in CSS pixels. Set `strokeWidth` to draw a stroke inside that radius without increasing the point size. The width defaults to `0` CSS pixels and `stroke` defaults to `'#000000'`.
- `icon` and `text`: `anchor` is a normalized `[x, y]` pair, from `[0, 0]` (top left) to `[1, 1]` (bottom right). The default is `[0.5, 0.5]` unless the icon's atlas mapping sets an anchor. `offset` is `[x, y]` in CSS pixels, positive right and down, defaulting to `[0, 0]`.
- `icon` only: `rotation` rotates clockwise around the anchor in degrees and defaults to `0`.

These properties accept constants or per-feature accessors. Keep constants and field mappings in `LayerSpec` for JSON round trips; use `LayerConfig` for function accessors.

Place labels to the right of the point markers from the quick start:

```javascript
await map.addLayer({
  id: 'place-labels', type: 'text', data: places,
  text: { field: 'name' },
  anchor: [0, 0.5], offset: [12, 0],
});
```

## Style dashed lines

For `line` and `arc`, set `strokeDasharray: [8, 4]` to draw 8 CSS pixels and leave a 4 CSS pixel gap. Both lengths must be positive and finite. Omit it for a solid line, or use a field mapping or function that returns `null` for individual solid features.

## Save layers as JSON

Use `LayerSpec` for JSON-safe inputs, constants, and field mappings. Use `LayerConfig` for runtime callbacks, function accessors, `DataTable`, and typed arrays. When loading external JSON, validate `id`, `type`, and required type-specific fields, then add it with `map.addLayer(spec)`. Attach callbacks after loading and save the map's camera state separately if the view must be restored. [Serializable layer configurations](https://l7.antv.vision/documentation/advanced/layer-spec/)

This example saves and restores a point layer. Serve your app's point data with a `category` property at `/places.geojson`.

```typescript
import type { LayerSpec } from '@antv/l7';

const spec: LayerSpec = {
  id: 'saved-places',
  type: 'point',
  data: '/places.geojson',
  radius: 8,
  fill: {
    field: 'category',
    scale: { type: 'ordinal', domain: ['park', 'station'], range: ['#298d68', '#1677ff'] },
    fallback: '#778899',
  },
};

const saved = JSON.stringify(spec);
const restored: LayerSpec = JSON.parse(saved);
await map.addLayer(restored);
```

## Show hover tooltips and highlight features

Pass `tooltip(info)` to `new Map()` for plain-text hover hints. Filter by `info.layer.id` to limit hints to one layer, and return `null` or an empty string to hide the hint. Configure `hover` and `selection` on the layer itself; neither needs a separate interaction binding. Set `pickable: true` on the layer for both hints and highlights.

With `coordinates` and `places` from the quick start, replace the map and layer setup with:

```javascript
const map = new Map({
  container: 'map',
  map: { type: 'none', center: coordinates, zoom: 12 },
  tooltip: ({ layer, properties }) => layer.id === 'places' ? String(properties?.name ?? '') : null,
});

await map.addLayer({
  id: 'places', type: 'point', data: places,
  radius: 8, fill: '#1677ff', pickable: true,
  hover: { fill: '#f6d5a5' },
  selection: { fill: '#ffb347' },
});
```

`hover` is temporary; `selection` persists when the pointer leaves. Clicking the same feature or empty space clears it. Selection styling takes precedence on the same feature. Use a [popup component](components.md#show-a-popup-for-a-picked-point) for details opened on click or custom DOM content.

## Pick features

On a pickable layer, `onClick` and `onHover` enable picking by default unless `pickable: false` is set. Hover receives `null` when leaving a feature. `PickInfo.properties` can be null. For aggregated or tiled layers, `featureIndex` refers to the rendered data, so use `properties` for business attributes. For manual picking, set `pickable: true` and pass physical canvas pixels to `map.pick`. Multiply container-relative CSS pixels by `window.devicePixelRatio || 1` before picking, and divide `PickInfo.x` and `y` by it before calling `map.unproject`. [Picking](https://l7.antv.vision/documentation/advanced/picking/)

With custom icon or text layout, pick within the positioned symbol bounds rather than at the original feature coordinate. Icon picking also accounts for rotation.

To show the picked feature's attributes on the map, update a popup on click. [Popup example](components.md#show-a-popup-for-a-picked-point)
