# Data-driven styling

Options such as `getRadius` and `getFillColor` accept constants, field mappings, or JavaScript functions. Use a field mapping to vary color and size across features in the same layer.

## Read a property

In the [table-to-GeoJSON example](/documentation/data/), `properties.visits` holds the visit count. Map counts from 0 to 100 to point radii from 4 to 16 pixels.

```javascript
await map.addLayer({
  id: 'visits',
  type: 'point',
  data: points,
  getFillColor: '#1677ff',
  getRadius: {
    field: 'visits',
    scale: { type: 'linear', domain: [0, 100], range: [4, 16], clamp: true },
    fallback: 4,
  },
});
```

`field` reads from `properties` and accepts dot paths. For example, `field: 'stats.visits'` reads a nested property. If the field already contains the target value, use just `field`, as in `getText: { field: 'name' }`. Colors accept `#rgb`, `#rrggbb`, `#rrggbbaa`, or an `[r, g, b, a]` tuple with values from 0 to 1.

## Choose a scale

| `scale.type` | Use |
| --- | --- |
| `identity` (default) | Use the property value directly. |
| `linear`, `sqrt`, `log` | Map numbers to continuous sizes or colors. Omit `domain` to infer it from the data. A `log` domain must be positive. Use `clamp: true` to clamp values to the domain. |
| `quantize` | Divide the numeric span into `range.length` equal intervals and assign one value to each interval. |
| `threshold` | Set your own breakpoints. `domain` must strictly increase and `range` must contain one more value than `domain`. A value equal to a breakpoint goes in the interval to its right. |
| `ordinal` | Map string or number categories to `range` in order. Omit `domain` to use the categories in first-seen order. |

For a missing or unmapped value, L7 uses the channel’s `fallback`, then `scale.unknown`. If neither is set, it throws. Inferring a numeric domain requires at least one usable numeric value.

## Use a JavaScript function

For a condition in application code, use `getFillColor: ({ properties }) => Number(properties.visits) >= 60 ? '#1677ff' : '#b7c9d8'`. The function receives `{ properties, index }`. For grid and hexagon fill colors, the input contains cell statistics. See [spatial aggregation](/documentation/layers/aggregation/).

To store a layer as JSON, use constants (which can also be written as `{ value: ... }`) or field channels. See [serializable layer configurations](/documentation/advanced/layer-spec/).
