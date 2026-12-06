# Data-driven styling

Use constants for uniform styling, field mappings to map attributes through a scale, and JavaScript functions for conditional logic. The examples use `map` from the [quick start](/documentation/quickstart/) and `points` from [converting rows to points](/documentation/data/).

## Find available fields by layer

| Layer | Per-feature fields | Use |
| --- | --- | --- |
| [`point`](/api/layer-types/#point), [`cluster`](/api/layer-types/#cluster) | `getRadius`, `getFillColor` | Point size and fill |
| [`line`](/api/layer-types/#line), [`arc`](/api/layer-types/#arc) | `getWidth`, `getColor` | Stroke width and color |
| [`polygon`](/api/layer-types/#polygon) | `getFillColor`, `getElevation` | Polygon fill and extrusion height |
| [`column`](/api/layer-types/#column) | `getRadius`, `getElevation`, `getFillColor` | Column half-width, height, and fill |
| [`icon`](/api/layer-types/#icon) | `getIcon`, `getSize`, `getColor` | Icon key, size, and tint |
| [`text`](/api/layer-types/#text) | `getText`, `getSize`, `getColor` | Text, font size, and color |
| [`heatmap`](/api/layer-types/#heatmap) | `getWeight` | Point contribution to density |
| [`grid`](/api/layer-types/#grid), [`hexagon`](/api/layer-types/#hexagon) | `getWeight`, `getFillColor` | Input point weights and cell fill |
| [`mvt`](/api/layer-types/#mvt) | `getPointRadius`, `getPointColor`, `getLineWidth`, `getLineColor`, `getFillColor` | Styles by tile geometry |
| [`trips`](/api/layer-types/#trips) | `getTimestamps`, `getWidth`, `getColor` | Path timestamps, width, and color |
| [`wind`](/api/layer-types/#wind) | `getU`, `getV`, `getSize`, `getColor` | Wind components, particle width, and color |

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

| Field | Usage |
| --- | --- |
| `field` | Required property path. |
| `scale.type` | Mapping mode. Defaults to `identity`. |
| `scale.domain` | Input bounds, breakpoints, or categories, depending on the scale. |
| `scale.range` | Output values. Required except for `identity`. |
| `scale.clamp` | Clamps continuous scales to the input domain. Defaults to `false`. |
| `fallback` / `scale.unknown` | Value for missing or unmapped input. `fallback` takes precedence. |

## Choose a scale

| `scale.type` | Use |
| --- | --- |
| `identity` (default) | Use the property value directly. |
| `linear`, `sqrt`, `log` | Map numbers to continuous sizes or colors. Omit `domain` to infer it from the data. A `log` domain must be positive. Use `clamp: true` to clamp values to the domain. |
| `quantize` | Divide the numeric span into `range.length` equal intervals and assign one value to each interval. |
| `threshold` | Set your own breakpoints. `domain` must strictly increase and `range` must contain one more value than `domain`. A value equal to a breakpoint goes in the interval to its right. |
| `ordinal` | Map string or number categories to `range` in order. Omit `domain` to use the categories in first-seen order. |

For a missing or unmapped value, L7 uses the channel’s `fallback`, then `scale.unknown`. If neither is set, it throws. Inferring a numeric domain requires at least one usable numeric value.

For example, group visits into three bands. Values equal to 60 or 80 go into the interval on the right.

```javascript
await map.updateLayer('visits', {
  getFillColor: {
    field: 'visits',
    scale: {
      type: 'threshold',
      domain: [60, 80],
      range: ['#dbeafe', '#60a5fa', '#1d4ed8'],
    },
    fallback: '#94a3b8',
  },
});
```

## Use a JavaScript function

L7 calls the function for each style input. `properties` comes from the GeoJSON feature, and `index` is its zero-based position in the current input. Return a radius in CSS pixels for `getRadius` and a color for `getFillColor`. For grid and hexagon fills, the function reads [cell statistics](/documentation/layers/aggregation/) such as `count` and `weightSum`.

Update the `visits` layer created above. Points with at least 60 visits are blue. Missing or invalid counts get a gray point with a 4 px radius.

```javascript
const visitCount = ({ visits }) => (
  typeof visits === 'number' && Number.isFinite(visits) ? visits : undefined
);

const colorByVisits = (threshold) => ({ properties }) => {
  const visits = visitCount(properties);
  if (visits === undefined) return '#94a3b8';
  return visits >= threshold ? '#1677ff' : '#b7c9d8';
};

await map.updateLayer('visits', {
  getFillColor: colorByVisits(60),
  getRadius: ({ properties }) => {
    const visits = visitCount(properties) ?? 0;
    return 4 + Math.max(0, Math.min(100, visits)) * 0.12;
  },
});
```

With the sample data, West Lake has 82 visits and displays in blue with a radius of about 13.8 px. Hubin has 56 visits and displays in pale blue-gray with a radius of about 10.7 px.

If a filter control supplies the threshold, call [`updateLayer`](/api/layers/#updatelayer) when it changes to recompute the colors. The radius rule stays in effect.

```javascript
await map.updateLayer('visits', { getFillColor: colorByVisits(90) });
```

Use constants or field mappings when saving a layer as JSON. See the [layer API](/api/layers/#accessorvalue) and [serializable layer configurations](/documentation/advanced/layer-spec/) for the full options.
