# Styling and interaction

## Style and update an existing layer

Set data-driven `get*` properties directly on the layer configuration. Use a constant for uniform styling, `{ field, scale, fallback }` for field-driven styling, or a function receiving `{ properties, index }` for custom runtime logic. Fields can be nested dot paths. Colors accept hex strings or normalized `[r, g, b, a]` tuples.

Using the `places` layer from the skill's example, map visit counts to a bounded radius and keep a fallback for missing values.

```javascript
await map.updateLayer('places', {
  getRadius: {
    field: 'visits',
    scale: { type: 'linear', domain: [0, 100], range: [4, 16], clamp: true },
    fallback: 4,
  },
});
```

Choose `ordinal` for named categories, `quantize` for equal numeric intervals, and `threshold` for explicit breaks. A threshold range needs one more item than its strictly increasing domain. A `log` domain must be positive. Missing and unmapped values use `fallback` then `scale.unknown`, and can throw if neither is supplied. [Data-driven styling](https://l7.antv.vision/documentation/layers/style/)

Use stable IDs with `map.setData(id, data)`, `map.updateLayer(id, patch)`, and `map.removeLayer(id)`. Higher `zIndex` values draw above lower values, and equal values follow add order. A config update can rebuild and replace the runtime layer, so use the returned instance or look it up again by ID. [Layer API](https://l7.antv.vision/api/layers/)

## Style points, icons, and labels

- `point`: `getRadius` is in CSS pixels. Set `getStrokeWidth` to draw a stroke inside that radius without increasing the point size. The width defaults to `0` CSS pixels and `getStrokeColor` defaults to `'#000000'`.
- `icon` and `text`: `getAnchor` is a normalized `[x, y]` pair, from `[0, 0]` (top left) to `[1, 1]` (bottom right). The default is `[0.5, 0.5]` unless the icon's atlas mapping sets an anchor. `getOffset` is `[x, y]` in CSS pixels, positive right and down, defaulting to `[0, 0]`.
- `icon` only: `getRotation` rotates clockwise around the anchor in degrees and defaults to `0`.

These properties accept constants or per-feature accessors. Keep constants and field mappings in `LayerSpec` for JSON round trips; use `LayerConfig` for function accessors.

Place labels to the right of the point markers from the quick start:

```javascript
await map.addLayer({
  id: 'place-labels', type: 'text', data: places,
  getText: { field: 'name' },
  getAnchor: [0, 0.5], getOffset: [12, 0],
});
```

## Style dashed lines

For `line` and `arc`, set `getDashArray: [8, 4]` to draw 8 CSS pixels and leave a 4 CSS pixel gap. Both lengths must be positive and finite. Omit it for a solid line. Despite the `get` prefix, this option accepts only a layer-wide tuple, not a field mapping or a function. Use separate layers for solid and dashed features.

## Save layers as JSON

Use `LayerSpec` for JSON-safe inputs, constants, and field mappings. Use `LayerConfig` for runtime callbacks, function accessors, `DataTable`, and typed arrays. When loading external JSON, validate `id`, `type`, and required type-specific fields, then add it with `map.addLayer(spec)`. Attach callbacks after loading and save the map's camera state separately if the view must be restored. [Serializable layer configurations](https://l7.antv.vision/documentation/advanced/layer-spec/)

This example saves and restores a point layer. Serve your app's point data with a `category` property at `/places.geojson`.

```typescript
import type { LayerSpec } from '@antv/l7';

const spec: LayerSpec = {
  id: 'saved-places',
  type: 'point',
  data: '/places.geojson',
  getRadius: 8,
  getFillColor: {
    field: 'category',
    scale: { type: 'ordinal', domain: ['park', 'station'], range: ['#298d68', '#1677ff'] },
    fallback: '#778899',
  },
};

const saved = JSON.stringify(spec);
const restored: LayerSpec = JSON.parse(saved);
await map.addLayer(restored);
```

## Pick features

On a pickable layer, `onClick` and `onHover` enable picking by default unless `pickable: false` is set. Hover receives `null` when leaving a feature. `PickInfo.properties` can be null. For aggregated or tiled layers, `featureIndex` refers to the rendered data, so use `properties` for business attributes. For manual picking, set `pickable: true` and pass physical canvas pixels to `map.pick`. Multiply container-relative CSS pixels by `window.devicePixelRatio || 1` before picking, and divide `PickInfo.x` and `y` by it before calling `map.unproject`. [Picking](https://l7.antv.vision/documentation/advanced/picking/)

With custom icon or text layout, pick within the positioned symbol bounds rather than at the original feature coordinate. Icon picking also accounts for rotation.

To show the picked feature's attributes on the map, update a popup on click. [Popup example](components.md#show-a-popup-for-a-picked-point)
