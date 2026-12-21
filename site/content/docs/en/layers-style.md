# Data-driven styling

Use constants for uniform styling, field mappings to map attributes through a scale, and JavaScript functions for conditional logic. The examples use `map` from the [quick start](/documentation/quickstart/) and `points` from [converting rows to points](/documentation/data/geojson/).

## Find available fields by layer

| Layer | Per-feature fields | Use |
| --- | --- | --- |
| [`point`](/documentation/layers/configuration/#point), [`cluster`](/documentation/layers/configuration/#cluster) | `radius`, `fill` | Point size and fill |
| [`line`](/documentation/layers/configuration/#line), [`arc`](/documentation/layers/configuration/#arc) | `strokeWidth`, `stroke` | Stroke width and color |
| [`polygon`](/documentation/layers/configuration/#polygon) | `fill`, `elevation` | Polygon fill and top elevation |
| [`column`](/documentation/layers/configuration/#column) | `radius`, `elevation`, `fill` | Column center-to-edge radius and top elevation in meters, and fill |
| [`icon`](/documentation/layers/configuration/#icon) | `iconKey`, `height`, `tint` | Icon key, size, and tint |
| [`text`](/documentation/layers/configuration/#text) | `text`, `fontSize`, `fill` | Text, font size, and color |
| [`heatmap`](/documentation/layers/configuration/#heatmap) | `weight` | Point contribution to density |
| [`grid`](/documentation/layers/configuration/#grid), [`hexagon`](/documentation/layers/configuration/#hexagon) | `weight`, `fill` | Input point weights and cell fill |
| [`mvt`](/documentation/layers/configuration/#mvt) | `point`, `line`, `polygon` (nested groups with `radius`, `fill`, `stroke`, `strokeWidth`) | Styles by tile geometry |
| [`trips`](/documentation/layers/configuration/#trips) | `timestamps`, `strokeWidth`, `stroke` | Path timestamps, width, and color |
| [`wind`](/documentation/layers/configuration/#wind) | `u`, `v`, `strokeWidth`, `stroke` | Wind components, particle width, and color |

## Read a property

In the [table-to-GeoJSON example](/documentation/data/geojson/), `properties.visits` holds the visit count. Map counts from 0 to 100 to point radii from 4 to 16 pixels.

```javascript
await map.addLayer({
  id: 'visits',
  type: 'point',
  data: points,
  fill: '#1677ff',
  radius: {
    field: 'visits',
    scale: { type: 'linear', domain: [0, 100], range: [4, 16], clamp: true },
    fallback: 4,
  },
});
```

`field` reads from `properties` and accepts dot paths. For example, `field: 'stats.visits'` reads a nested property. If the field already contains the target value, use just `field`, as in `text: { field: 'name' }`. See [`ColorValue`](/documentation/layers/configuration/#colorvalue) for the supported color formats.

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `field` | `string` | - | Required path relative to `feature.properties`, such as `visits` or `stats.count`. |
| `scale.type` | `ScaleType` | `identity` | Selects the mapping mode. |
| `scale.domain` | `number[] \| (string \| number \| boolean)[]` | - | Input bounds, breakpoints, or categories depending on the scale; required for `threshold`. |
| `scale.range` | `T[]` | - | Output values for the channel. Not supported by `identity`; required for other scale types. |
| `scale.clamp` | `boolean` | `false` | Clamps values to the domain in continuous scales. |
| `fallback`, `scale.unknown` | `T` | - | Value for missing or unmapped input. `fallback` takes precedence. |

## Choose a scale

| `scale.type` | Use |
| --- | --- |
| `identity` (default) | Use the property value directly. |
| `linear`, `sqrt`, `log` | Map numbers to continuous sizes or colors. Omit `domain` to infer it from the data. A `log` domain must be positive. Use `clamp: true` to clamp values to the domain. |
| `quantize` | Divide the numeric span into `range.length` equal intervals and assign one value to each interval. |
| `threshold` | Set your own breakpoints. `domain` must strictly increase and `range` must contain one more value than `domain`. A value equal to a breakpoint goes in the interval to its right. |
| `ordinal` | Map string, finite number, or boolean categories to `range` in order. Omit `domain` to use the categories in first-seen order. |

For a missing or unmapped value, L7 uses the channel’s `fallback`, then `scale.unknown`. If neither is set, it throws. Inferring a numeric domain requires at least one usable numeric value.

For example, group visits into three bands. Values equal to 60 or 80 go into the interval on the right.

```javascript
await map.updateLayer('visits', {
  fill: {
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

L7 calls the function for each style input. `properties` comes from the GeoJSON feature, and `index` is its zero-based position in the current input. Return a radius in CSS pixels for `radius` and a color for `fill`. For grid and hexagon fills, the function reads [cell statistics](/documentation/layers/configuration/#grid) such as `count` and `weightSum`.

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
  fill: colorByVisits(60),
  radius: ({ properties }) => {
    const visits = visitCount(properties) ?? 0;
    return 4 + Math.max(0, Math.min(100, visits)) * 0.12;
  },
});
```

With the sample data, West Lake has 82 visits and displays in blue with a radius of about 13.8 px. Hubin has 56 visits and displays in pale blue-gray with a radius of about 10.7 px.

If a filter control supplies the threshold, call [`updateLayer`](/documentation/map/#updatelayer) when it changes to recompute the colors. The radius rule stays in effect.

```javascript
await map.updateLayer('visits', { fill: colorByVisits(90) });
```

Use constants or field mappings when saving a layer as JSON. See [serializable layer configurations](/documentation/advanced/layer-spec/) for the full options.
