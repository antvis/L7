# Layer configuration

Look up `map.addLayer` inputs, style options, defaults, and examples for points, lines, polygons, labels, tiles, terrain, and other L7 layers.

Use the [layer overview](https://l7.antv.vision/documentation/layers/index.md#choose-a-layer) to choose a layer. The examples use `map` from the [quick start](https://l7.antv.vision/documentation/quickstart/index.md).

<span id="accessorvalue"></span> A field typed as `AccessorValue<T>` accepts a plain constant `T`, a constant channel `{ value: T }`, a function `({ properties, index }) => value`, or a field channel `{ field, scale?, fallback? }`. A channel cannot contain both `value` and `field`. Constants and field channels can be serialized when their values are valid JSON. See [data-driven styling](https://l7.antv.vision/documentation/layers/style/index.md) for scale choices.

<span id="colorvalue"></span> `ColorValue` accepts a hex string (`#rgb`, `#rrggbb`, or `#rrggbbaa`, such as `'#1890ff80'` with alpha in the last two digits) or an `[r, g, b, a]` tuple with each channel from `0` to `1`, such as `[0, 0.5, 1, 0.5]`. Named colors and `rgb()` or `rgba()` strings are not supported and throw an error; use `'#00000000'` or `[0, 0, 0, 0]` for transparent.

## `point`

Render locations as screen-sized circles, squares, or diamonds.

**Minimal example**

```typescript
await map.addLayer({
  id: 'point-example',
  type: 'point',
  data: {
    type: 'FeatureCollection',
    features: [{ type: 'Feature', geometry: { type: 'Point', coordinates: [120.151, 30.248] } }],
  },
});
```

**Configuration** · `PointLayerConfig`

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `id` | `string` | - | Required and unique among layers on the map. |
| `type` | `'point'` | - | Required. Selects the layer type. |
| `data` | `DataInput` | - | Required. Point coordinates accept an optional third value for elevation, in meters in geographic views. Elevation defaults to `0`. |
| `shape` | `'circle' \| 'square' \| 'diamond'` | `circle` | Marker shape. |
| `radius` | `AccessorValue<number>` | `5` | Radius in CSS pixels. |
| `fill` | `AccessorValue<ColorValue>` | `#1890ff` | Fill color. |
| `strokeWidth` | `AccessorValue<number>` | `0` | Stroke width in CSS pixels. Half is drawn inside the point boundary and half outside. |
| `stroke` | `AccessorValue<ColorValue>` | `#000000` | Stroke color. |
| `glow` | `GlowStyle` | Disabled | Optional outer glow. See [Outer glow](#outer-glow). |
| `pulse` | `{ duration: number; radiusScale?: number }` | - | Optional `{ duration: number, radiusScale?: number }`. The point expands and fades each cycle. `duration` is the cycle length in milliseconds and the maximum radius is `radius × radiusScale` (defaults to twice the radius). |
| `visible` | `boolean` | `true` | Hidden layers do not render or participate in picking. |
| `opacity` | `number` | `1` | Opacity from `0` to `1`. |
| `zIndex` | `number` | `0` | Higher values draw above lower values. Later additions win ties. |
| `minVisibleZoom` | `number` | No lower limit | Inclusive minimum visible zoom. |
| `maxVisibleZoom` | `number` | No upper limit | Inclusive maximum visible zoom. |
| `pickable` | `boolean` | `true` with a layer callback, otherwise `false` | Whether features can be picked. |
| `onClick` | `(info: PickInfo) => void` | - | Invoked when a feature is clicked. |
| `onHover` | `(info: PickInfo \| null) => void` | - | Receives the hit, or `null` when the pointer leaves. |
| `featureId` | `AccessorValue<FeatureId>` | `feature.id`, then row index | Stable ID used for interactions and feature state. Features with the same ID share their state. |
| `hover` | `FeatureHighlight` | - | Temporary highlight on hover. Supports `fill` / `stroke`; requires picking. |
| `selection` | `FeatureHighlight` | - | Click to select one feature. Uses the same channels as `hover` and takes precedence on a selected feature. |

For example, use `radius: { field: 'size', fallback: 5 }` to set point radius in CSS pixels.

[Open the point layer example](https://l7.antv.vision/examples/point-major-airports/index.md).

### Outer glow

Point, line, and arc layers support `glow: { radius: 6, color: '#ffb45a', opacity: 0.6 }` in 2D and Globe. The radius is the distance beyond the point or stroke edge in CSS pixels and accepts a constant, field, or accessor. A radius of 0 disables glow for that feature. The color defaults to the point fill or line stroke. The opacity starts at 0.5 by default and fades to zero at the outer edge. Picking uses the original point or stroke geometry.

## `line`

Draw roads, boundaries, and paths with solid or dashed strokes.

**Minimal example**

```typescript
await map.addLayer({
  id: 'line-example',
  type: 'line',
  data: 'https://cdn.jsdelivr.net/gh/nvkelso/natural-earth-vector@v5.1.2/geojson/ne_10m_rivers_lake_centerlines.geojson',
  strokeWidth: 2,
  strokeDasharray: [5, 5],
});
```

**Configuration** · `LineLayerConfig`

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `id` | `string` | - | Required and unique among layers on the map. |
| `type` | `'line'` | - | Required. Selects the layer type. |
| `data` | `DataInput` | - | Required. `LineString` or `MultiLineString`. GeoJSON vertices accept an optional third coordinate for elevation, in meters in geographic views. Defaults to 0. |
| `strokeWidth` | `AccessorValue<number>` | `1` | Line width in CSS pixels. |
| `stroke` | `AccessorValue<ColorValue>` | `#1890ff` | Line color. |
| `strokeEnd` | `AccessorValue<ColorValue>` | - | Optional end color. The stroke and its inherited glow interpolate by cumulative 3D distance in each path. Accepts a constant, field, or accessor. |
| `strokeAnimation` | `{ duration: number; delay?: number }` | - | Optional `{ duration: number, delay?: number }`. A highlight loops along the path. The cycle length and initial delay are in milliseconds. |
| `glow` | `GlowStyle` | Disabled | Optional outer glow. See [Outer glow](#outer-glow). |
| `elevationScale` | `number` | `1` | The multiplier applies to path vertex elevations. |
| `transitions.elevationScale` | `{ duration: number; from?: number }` | - | See [column](#column). |
| `strokeDasharray` | `AccessorValue<[number, number] \| null>` | Solid | Constant or per-feature `[dash length, gap length]` in CSS pixels. Both lengths must be finite and positive. Use `null` for a solid feature. |
| `strokeLinecap` | `'butt' \| 'square' \| 'round'` | `butt` | Shape of a path endpoint. |
| `strokeLinejoin` | `'miter' \| 'bevel' \| 'round'` | `miter` | Shape of a path corner. Miter length is bounded. |
| `visible` | `boolean` | `true` | Hidden layers do not render or participate in picking. |
| `opacity` | `number` | `1` | Opacity from `0` to `1`. |
| `zIndex` | `number` | `0` | Higher values draw above lower values. Later additions win ties. |
| `minVisibleZoom` | `number` | No lower limit | Inclusive minimum visible zoom. |
| `maxVisibleZoom` | `number` | No upper limit | Inclusive maximum visible zoom. |
| `pickable` | `boolean` | `true` with a layer callback, otherwise `false` | Whether features can be picked. |
| `onClick` | `(info: PickInfo) => void` | - | Invoked when a feature is clicked. |
| `onHover` | `(info: PickInfo \| null) => void` | - | Receives the hit, or `null` when the pointer leaves. |
| `featureId` | `AccessorValue<FeatureId>` | `feature.id`, then row index | Stable ID used for interactions and feature state. Features with the same ID share their state. |
| `hover` | `FeatureHighlight` | - | Temporary highlight on hover. Supports `stroke`; requires picking. |
| `selection` | `FeatureHighlight` | - | Click to select one feature. Uses the same channels as `hover` and takes precedence on a selected feature. |

For example, use `strokeWidth: { field: 'width', fallback: 1 }` to set path width in CSS pixels.

The dash pattern continues across bends and restarts at the start of each path in a `MultiLineString`. Caps apply to path endpoints. Picking a dashed line hits only the drawn parts.

[Open the line layer example](https://l7.antv.vision/examples/line-beijing-subway-dash/index.md).

## `arc`

Connect geographic waypoints along great circles, with optional height.

**Minimal example**

```typescript
await map.addLayer({
  id: 'arc-example',
  type: 'arc',
  arcHeight: 0.5,
  data: { type: 'FeatureCollection', features: [{ geometry: { type: 'LineString', coordinates: [[120.15, 30.25], [139.69, 35.69]] } }] },
});
```

**Configuration** · `ArcLayerConfig`

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `id` | `string` | - | Required and unique among layers on the map. |
| `type` | `'arc'` | - | Required. Selects the layer type. |
| `data` | `DataInput` | - | Required. `LineString` or `MultiLineString`. Consecutive points are joined along great circles. A third coordinate sets waypoint elevation in meters and defaults to 0. |
| `arcHeight` | `AccessorValue<number>` | `0` | Arc lift multiplier: lift = great-circle distance × arcHeight (deck.gl `getHeight` semantics). Accepts a nonnegative number, field, or function. Zero draws a flat arc interpolating endpoint elevations linearly. |
| `strokeWidth` | `AccessorValue<number>` | `1` | Line width in CSS pixels. |
| `stroke` | `AccessorValue<ColorValue>` | `#1890ff` | Line color. |
| `strokeEnd` | `AccessorValue<ColorValue>` | - | Same as [`line`](#line). |
| `strokeAnimation` | `{ duration: number; delay?: number }` | - | Same as [`line`](#line). |
| `glow` | `GlowStyle` | Disabled | Optional outer glow. See [Outer glow](#outer-glow). |
| `elevationScale` | `number` | `1` | The multiplier applies to waypoint and arc elevations. |
| `transitions.elevationScale` | `{ duration: number; from?: number }` | - | See [column](#column). |
| `strokeDasharray` | `AccessorValue<[number, number] \| null>` | Solid | Constant or per-feature `[dash length, gap length]` in CSS pixels. Both lengths must be finite and positive. Use `null` for a solid feature. |
| `strokeLinecap` | `'butt' \| 'square' \| 'round'` | `butt` | Shape of a path endpoint. |
| `strokeLinejoin` | `'miter' \| 'bevel' \| 'round'` | `miter` | Shape of a path corner. Miter length is bounded. |
| `visible` | `boolean` | `true` | Hidden layers do not render or participate in picking. |
| `opacity` | `number` | `1` | Opacity from `0` to `1`. |
| `zIndex` | `number` | `0` | Higher values draw above lower values. Later additions win ties. |
| `minVisibleZoom` | `number` | No lower limit | Inclusive minimum visible zoom. |
| `maxVisibleZoom` | `number` | No upper limit | Inclusive maximum visible zoom. |
| `pickable` | `boolean` | `true` with a layer callback, otherwise `false` | Whether features can be picked. |
| `onClick` | `(info: PickInfo) => void` | - | Invoked when a feature is clicked. |
| `onHover` | `(info: PickInfo \| null) => void` | - | Receives the hit, or `null` when the pointer leaves. |
| `featureId` | `AccessorValue<FeatureId>` | `feature.id`, then row index | Stable ID used for interactions and feature state. Features with the same ID share their state. |
| `hover` | `FeatureHighlight` | - | Temporary highlight on hover. Supports `stroke`; requires picking. |
| `selection` | `FeatureHighlight` | - | Click to select one feature. Uses the same channels as `hover` and takes precedence on a selected feature. |

For example, use `arcHeight: { field: 'flowRatio', fallback: 0.5 }` to map route intensity to arc height.

Tilt the camera in Mercator to see the height. On the globe, the arc rises radially from the surface.

With equal endpoint elevations, `arcHeight: 1` lifts the midpoint by half the great-circle distance.

[Open the arc layer example](https://l7.antv.vision/examples/arc-pacific/index.md).

## `polygon`

Fill regions with optional outlines, patterns, or extruded walls.

**Minimal example**

```typescript
await map.addLayer({
  id: 'polygon-example',
  type: 'polygon',
  data: 'https://mdn.alipayobjects.com/afts/file/y0GdSrsXC9sAAAAAUAAAAAgAetugAQFr',
  fill: '#65a98d',
});
```

**Configuration** · `PolygonLayerConfig`

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `id` | `string` | - | Required and unique among layers on the map. |
| `type` | `'polygon'` | - | Required. Selects the layer type. |
| `data` | `DataInput` | - | Required. `Polygon` or `MultiPolygon`. |
| `fill` | `AccessorValue<ColorValue>` | `#1890ff`; `#ffffff` with a fill pattern | Sets the fill color or tints the pattern. |
| `strokeWidth`, `stroke` | `AccessorValue<number>`, `AccessorValue<ColorValue>` | `0`, `#000000` | Outline width in CSS pixels and color for flat polygons, including holes. |
| `fillPatternUrl`, `fillPatternSize` | `string`, `[number, number]` | Unset; image size | Image URL and optional repeat size `[width, height]` in CSS pixels for flat polygons. The pattern repeats in screen space and uses `fill` as a tint when supplied. |
| `elevation` | `AccessorValue<number>` | `0` | Top elevation in meters. The base is fixed at `Z=0`. |
| `extruded` | `boolean` | Enabled when `elevation` is set | Draw roofs and walls instead of a flat area. |
| `visible` | `boolean` | `true` | Hidden layers do not render or participate in picking. |
| `opacity` | `number` | `1` | Opacity from `0` to `1`. |
| `zIndex` | `number` | `0` | Higher values draw above lower values. Later additions win ties. |
| `minVisibleZoom` | `number` | No lower limit | Inclusive minimum visible zoom. |
| `maxVisibleZoom` | `number` | No upper limit | Inclusive maximum visible zoom. |
| `pickable` | `boolean` | `true` with a layer callback, otherwise `false` | Whether features can be picked. |
| `onClick` | `(info: PickInfo) => void` | - | Invoked when a feature is clicked. |
| `onHover` | `(info: PickInfo \| null) => void` | - | Receives the hit, or `null` when the pointer leaves. |
| `featureId` | `AccessorValue<FeatureId>` | `feature.id`, then row index | Stable ID used for interactions and feature state. Features with the same ID share their state. |
| `hover` | `FeatureHighlight` | - | Temporary highlight on hover. Supports `fill` / `stroke`; requires picking. |
| `selection` | `FeatureHighlight` | - | Click to select one feature. Uses the same channels as `hover` and takes precedence on a selected feature. |

For example, use `elevation: { field: 'heightMeters', fallback: 0 }` to set top elevation in meters in an extruded view.

Picking uses the roofs and walls of extruded polygons. In Globe, edges crossing the antimeridian follow the shorter longitude span, and holes are unwrapped together with the outer ring.

[Open the polygon layer example](https://l7.antv.vision/examples/polygon-extrusion-toggle/index.md).

## `s2`

Draw precomputed S2 cells directly from tabular data. Each row supplies one cell ID; this layer does not aggregate points or compute a region covering.

```typescript
await map.addLayer({
  id: 's2-coverage',
  type: 's2',
  data: [{ cell: '80858004', visits: 8 }, { cell: '8085800c', visits: 24 }],
  field: 'cell',
  fill: { field: 'visits', scale: { type: 'linear', range: ['#deebf7', '#08519c'] } },
  pickable: true,
});
```

`field` is a column name or a runtime callback `(row, index) => cellId`. JSON `S2LayerSpec` uses a column name. Strings are hexadecimal S2 tokens by default; set `idFormat: 'uint64'` for decimal strings. Runtime `bigint` and safe integer values are accepted in either mode. Use strings or `bigint` for IDs above `Number.MAX_SAFE_INTEGER`.

Style and pick cells like a [`polygon`](#polygon) layer. Unless overridden with `featureId`, picked cells use the canonical S2 token as their feature ID.

[Open the San Francisco S2 extrusion example](https://l7.antv.vision/examples/s2-san-francisco/index.md) · [Open the earthquake globe example](https://l7.antv.vision/examples/s2-earthquakes/index.md).

## `icon`

Place image icons at points using one image or a sprite atlas.

**Minimal example**

```typescript
await map.addLayer({
  id: 'icon-example',
  type: 'icon',
  data: 'https://mdn.alipayobjects.com/afts/file/Bf0PTbEDb7EAAAAAgBAAAAgAetugAQFr',
  iconUrl: 'https://mdn.alipayobjects.com/afts/file/851KRKe-GSkAAAAAGWAAAAgAetugAQFr',
});
```

**Configuration** · `IconLayerConfig`

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `id` | `string` | - | Required and unique among layers on the map. |
| `type` | `'icon'` | - | Required. Selects the layer type. |
| `data` | `DataInput` | - | Required. `Point`. |
| `iconUrl` | `string` | - | Required URL of a single icon or sprite atlas. |
| `iconMapping` | `Record<string, IconMapping>` | - | Omit to use the whole image as one icon. For an atlas, provide a non-empty mapping with pixel values `x`, `y`, `width`, `height`, and optional `anchorX` and `anchorY`. |
| `iconKey` | `AccessorValue<string>` | First mapping key | Selects a mapping key. |
| `height` | `AccessorValue<number>` | `16` | Icon height in CSS pixels. Width scales to preserve the aspect ratio. |
| `tint` | `AccessorValue<ColorValue>` | `#ffffff` | Multiplies the original image colors. White leaves them unchanged. |
| `anchor` | `AccessorValue<[number, number]>` | Atlas anchor or image center | Normalized `[x, y]` anchor from `[0, 0]` at the top left to `[1, 1]` at the bottom right. |
| `offset` | `AccessorValue<[number, number]>` | `[0, 0]` | `[x, y]` offset in CSS pixels. Positive values move right and down. |
| `rotation` | `AccessorValue<number>` | `0` | Clockwise rotation in degrees about the anchor. |
| `collision` | `boolean` | `false` | Hide overlapping icons in this layer. |
| `collisionGroup` | `string` | - | Share collision placement with icon and text layers using the same name. Enables collision. |
| `collisionPriority` | `AccessorValue<number>` | `0` | Higher values place first. Ties follow layer and feature order. |
| `visible` | `boolean` | `true` | Hidden layers do not render or participate in picking. |
| `opacity` | `number` | `1` | Opacity from `0` to `1`. |
| `zIndex` | `number` | `0` | Higher values draw above lower values. Later additions win ties. |
| `minVisibleZoom` | `number` | No lower limit | Inclusive minimum visible zoom. |
| `maxVisibleZoom` | `number` | No upper limit | Inclusive maximum visible zoom. |
| `pickable` | `boolean` | `true` with a layer callback, otherwise `false` | Whether features can be picked. |
| `onClick` | `(info: PickInfo) => void` | - | Invoked when a feature is clicked. |
| `onHover` | `(info: PickInfo \| null) => void` | - | Receives the hit, or `null` when the pointer leaves. |

For example, use `height: { field: 'size', fallback: 16 }` to set icon height in CSS pixels.

[Open the icon layer example](https://l7.antv.vision/examples/icon-airport-atlas/index.md).

## `text`

Place labels at points or along lines, with optional collision handling.

**Minimal example**

```typescript
await map.addLayer({
  id: 'text-example',
  type: 'text',
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  text: { field: 'name' },
});
```

**Configuration** · `TextLayerConfig`

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `id` | `string` | - | Required and unique among layers on the map. |
| `type` | `'text'` | - | Required. Selects the layer type. |
| `data` | `DataInput` | - | Required. `Point` or `MultiPoint` for point placement. `LineString` or `MultiLineString` for line placement. |
| `placement` | `'point' \| 'line'` | `point` | Place labels at points or along the longest visible path section. Labels that do not fit are hidden. |
| `text` | `AccessorValue<string>` | - | Required. Supplies the label string. |
| `fontSize` | `AccessorValue<number>` | `14` | Font size in CSS pixels. |
| `fontFamily` | `string` | `sans-serif` | Font family. |
| `fontWeight` | `string` | `normal` | Font weight. |
| `fill` | `AccessorValue<ColorValue>` | `#333333` | Text color. |
| `haloColor` | `ColorValue` | Transparent | Outline color. |
| `background` | `TextBackgroundStyle` | - | Optional point label background. Set `color`, `padding` ([horizontal, vertical]), `borderRadius`, `borderColor`, and `borderWidth`. Padding, radius, and width use CSS pixels. The padded bounds participate in collision and picking. |
| `anchor` | `AccessorValue<[number, number]>` | `[0.5, 0.5]` | Normalized `[x, y]` anchor. `[0, 0]` places the top-left corner at the point. |
| `offset` | `AccessorValue<[number, number]>` | `[0, 0]` | `[x, y]` offset in CSS pixels. Positive values move right and down. |
| `collision` | `boolean` | `false` | Hides overlapping labels within the layer. |
| `wrapWidth`, `lineHeight` | `number` | No wrapping; `1.2 × fontSize` baseline spacing | Width in CSS pixels for wrapping point labels, and spacing between baselines, also in CSS pixels. Point labels preserve newlines. |
| `anchorCandidates` | `readonly [number, number][]` | - | Extra normalized anchors for point labels, tried in order after the primary anchor collides. Enables collision. |
| `collisionGroup` | `string` | - | Share placement with icon and text layers using the same name. Enables collision. |
| `collisionPriority` | `AccessorValue<number>` | `0` | Higher values place first when collision is enabled. Ties follow data order. |
| `visible` | `boolean` | `true` | Hidden layers do not render or participate in picking. |
| `opacity` | `number` | `1` | Opacity from `0` to `1`. |
| `zIndex` | `number` | `0` | Higher values draw above lower values. Later additions win ties. |
| `minVisibleZoom` | `number` | No lower limit | Inclusive minimum visible zoom. |
| `maxVisibleZoom` | `number` | No upper limit | Inclusive maximum visible zoom. |
| `pickable` | `boolean` | `true` with a layer callback, otherwise `false` | Whether features can be picked. |
| `onClick` | `(info: PickInfo) => void` | - | Invoked when a feature is clicked. |
| `onHover` | `(info: PickInfo \| null) => void` | - | Receives the hit, or `null` when the pointer leaves. |

For example, use `text: { field: 'name', fallback: '' }` to label each feature with its name.

Symbols in the same collision group with the same GeoJSON feature ID and point coordinates are placed as a unit. The pair uses the highest priority among its symbols. See [Airport icons and codes](https://l7.antv.vision/examples/icon-text-airports/index.md).

Line placement centers one line of text along the path. The vertical anchor sets its baseline relative to the path. Offsets follow the local path direction.

[Open the point label example](https://l7.antv.vision/examples/text-capital-labels/index.md) · [Open the line label example](https://l7.antv.vision/examples/text-river-labels/index.md).

## `mask`

Clip selected L7 layers to a region or darken the area outside it.

**Minimal example**

```typescript
await map.addLayer({
  id: 'mask-example',
  type: 'mask',
  data: 'https://mdn.alipayobjects.com/afts/file/y0GdSrsXC9sAAAAAUAAAAAgAetugAQFr',
});
```

**Configuration** · `MaskLayerConfig`

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `id` | `string` | - | Required and unique among layers on the map. |
| `type` | `'mask'` | - | Required. Selects the layer type. |
| `data` | `DataInput` | - | Required. `Polygon` or `MultiPolygon`. |
| `targetLayerIds` | `string[]` | - | IDs of layers to clip. Omit to shade the area outside the mask. If multiple visible masks match the same layer, only the one with the lowest `zIndex` applies. Ties go to the mask added first. Masks do not combine. |
| `clipMode` | `'inside' \| 'outside'` | `inside` | Which side of the mask to keep. |
| `overlayColor` | `ColorValue` | `#00000080` | Veil color. |
| `visible` | `boolean` | `true` | Hidden layers do not render or participate in picking. |
| `opacity` | `number` | `1` | Opacity from `0` to `1`. |
| `zIndex` | `number` | `0` | Higher values draw above lower values. Later additions win ties. |
| `minVisibleZoom` | `number` | No lower limit | Inclusive minimum visible zoom. |
| `maxVisibleZoom` | `number` | No upper limit | Inclusive maximum visible zoom. |

[Open the mask layer example](https://l7.antv.vision/examples/mask-california/index.md).

## `heatmap`

Show relative point density as a smooth color field.

**Minimal example**

```typescript
await map.addLayer({
  id: 'heatmap-example',
  type: 'heatmap',
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  radius: 25,
});
```

**Configuration** · `HeatmapLayerConfig`

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `id` | `string` | - | Required and unique among layers on the map. |
| `type` | `'heatmap'` | - | Required. Selects the layer type. |
| `data` | `DataInput` | - | Required. `Point`. |
| `radius` | `number` | `30` | Heat point spread radius in CSS pixels. |
| `intensity` | `number` | `0.05` | Density multiplier. Lower it if dense areas reach the brightest color too quickly. |
| `weight` | `AccessorValue<number>` | `1` | Point weight. |
| `colorRamp` | `ColorValue[]` or `HeatmapColorStop[]` | Transparent → blue → cyan → green → yellow → red | Pass at least two evenly spaced colors or two `{ position, color }` stops. Do not mix the two forms. |
| `visible` | `boolean` | `true` | Hidden layers do not render or participate in picking. |
| `opacity` | `number` | `1` | Opacity from `0` to `1`. |
| `zIndex` | `number` | `0` | Higher values draw above lower values. Later additions win ties. |
| `minVisibleZoom` | `number` | No lower limit | Inclusive minimum visible zoom. |
| `maxVisibleZoom` | `number` | No upper limit | Inclusive maximum visible zoom. |

For example, use `weight: { field: 'visits', fallback: 1 }` to make popular locations contribute more to the heatmap.

`position` is accumulated density multiplied by `intensity` and clamped to `0–1`, not raw density. Positions must increase strictly within `0–1`. Colors interpolate linearly between stops and stay at the nearest color outside the first and last stops. Zero density remains transparent.

```typescript
await map.updateLayer('heatmap-example', {
  colorRamp: [
    { position: 0, color: '#0b1e5400' },
    { position: 0.3, color: '#2a9d8f' },
    { position: 1, color: '#e76f51' },
  ],
});
```

[Open the color stop example](https://l7.antv.vision/examples/heatmap-basic/index.md) · [Open the evenly spaced ramp example](https://l7.antv.vision/examples/heatmap-quake-frequency/index.md).

## `grid`

Aggregate points into square cells and color them by count or weight.

**Minimal example**

```typescript
await map.addLayer({
  id: 'grid-example',
  type: 'grid',
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  cellSizeMeters: 100000,
});
```

**Configuration** · `GridLayerConfig`

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `id` | `string` | - | Required and unique among layers on the map. |
| `type` | `'grid'` | - | Required. Selects the layer type. |
| `data` | `DataInput` | - | Required. `Point`. |
| `cellSizeMeters` | `number` | `50000` | Cell side in Mercator meters. Try `1000` for city-scale data. |
| `weight` | `AccessorValue<number>` | `1` | Input point weight. |
| `fill` | `AccessorValue<ColorValue>` | `#1890ff` | Colors cells by `count` or `weightSum`. |
| `stroke` | `AccessorValue<ColorValue>` | `#000000` | Cell outline color. |
| `strokeWidth` | `AccessorValue<number>` | `0` | Cell outline width in CSS pixels. |
| `visible` | `boolean` | `true` | Hidden layers do not render or participate in picking. |
| `opacity` | `number` | `1` | Opacity from `0` to `1`. |
| `zIndex` | `number` | `0` | Higher values draw above lower values. Later additions win ties. |
| `minVisibleZoom` | `number` | No lower limit | Inclusive minimum visible zoom. |
| `maxVisibleZoom` | `number` | No upper limit | Inclusive maximum visible zoom. |
| `pickable` | `boolean` | `true` with a layer callback, otherwise `false` | Whether features can be picked. |
| `onClick` | `(info: PickInfo) => void` | - | Invoked when a feature is clicked. |
| `onHover` | `(info: PickInfo \| null) => void` | - | Receives the hit, or `null` when the pointer leaves. |

`weight` reads the original point. The `fill`, `stroke`, and `strokeWidth` accessors and picking use the cell's `count` and `weightSum`. For example, shade each cell by its total city population:

```typescript
await map.updateLayer('grid-example', {
  weight: { field: 'population', fallback: 0 },
  fill: {
    field: 'weightSum',
    scale: { type: 'threshold', domain: [100000, 1000000], range: ['#deebf7', '#6baed6', '#08519c'] },
  },
});
```

[Open the grid layer example](https://l7.antv.vision/examples/grid-ports/index.md).

## `hexagon`

Aggregate points into fixed-size hexagons and style the resulting cells.

**Minimal example**

```typescript
await map.addLayer({
  id: 'hexagon-example',
  type: 'hexagon',
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  radius: 100000,
});
```

**Configuration** · `HexagonLayerConfig`

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `id` | `string` | - | Required and unique among layers on the map. |
| `type` | `'hexagon'` | - | Required. Selects the layer type. |
| `data` | `DataInput` | - | Required. `Point`. |
| `radius` | `number` | `50000` | Hexagon circumradius in projected Mercator meters, not ground distance. |
| `weight` | `AccessorValue<number>` | `1` | Input point weight. |
| `fill` | `AccessorValue<ColorValue>` | `#1890ff` | Colors cells by `count` or `weightSum`. |
| `stroke` | `AccessorValue<ColorValue>` | `#000000` | Cell outline color. |
| `strokeWidth` | `AccessorValue<number>` | `0` | Cell outline width in CSS pixels. |
| `visible` | `boolean` | `true` | Hidden layers do not render or participate in picking. |
| `opacity` | `number` | `1` | Opacity from `0` to `1`. |
| `zIndex` | `number` | `0` | Higher values draw above lower values. Later additions win ties. |
| `minVisibleZoom` | `number` | No lower limit | Inclusive minimum visible zoom. |
| `maxVisibleZoom` | `number` | No upper limit | Inclusive maximum visible zoom. |
| `pickable` | `boolean` | `true` with a layer callback, otherwise `false` | Whether features can be picked. |
| `onClick` | `(info: PickInfo) => void` | - | Invoked when a feature is clicked. |
| `onHover` | `(info: PickInfo \| null) => void` | - | Receives the hit, or `null` when the pointer leaves. |

The `fill`, `stroke`, and `strokeWidth` accessors use the hexagon’s `count` and `weightSum`. For example, use `weight: { field: 'visits', fallback: 1 }` to use visit counts when aggregating input points.

[Open the hexagon layer example](https://l7.antv.vision/examples/hexbin-earthquakes/index.md).

## `cluster`

Group nearby points at lower zooms and reveal individual points as you zoom in.

**Minimal example**

```typescript
await map.addLayer({
  id: 'cluster-example',
  type: 'cluster',
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  radius: 6,
  clusterRadius: 50,
});
```

**Configuration** · `ClusterLayerConfig`

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `id` | `string` | - | Required and unique among layers on the map. |
| `type` | `'cluster'` | - | Required. Selects the layer type. |
| `data` | `DataInput` | - | Required. `Point`. |
| `radius` | `AccessorValue<number>` | `5` | Drawn point radius in CSS pixels. Can read `isCluster` or `pointCount`. |
| `clusterRadius` | `number` | `40` | Clustering distance on a 512-pixel tile grid. |
| `minPoints` | `number` | `2` | Minimum points per cluster. |
| `maxClusterZoom` | `number` | `16` | Highest zoom for clustering. Zooming in further reuses the result from that level. |
| `fill` | `AccessorValue<ColorValue>` | `#1890ff` | Fill color. Can read `isCluster` or `pointCount`. |
| `stroke` | `AccessorValue<ColorValue>` | `#000000` | Outline color for clusters and unclustered points. Uses the same properties as `fill`. |
| `strokeWidth` | `AccessorValue<number>` | `0` | Outline width in CSS pixels. |
| `visible` | `boolean` | `true` | Hidden layers do not render or participate in picking. |
| `opacity` | `number` | `1` | Opacity from `0` to `1`. |
| `zIndex` | `number` | `0` | Higher values draw above lower values. Later additions win ties. |
| `minVisibleZoom` | `number` | No lower limit | Inclusive minimum visible zoom. |
| `maxVisibleZoom` | `number` | No upper limit | Inclusive maximum visible zoom. |
| `pickable` | `boolean` | `true` with a layer callback, otherwise `false` | Whether features can be picked. |
| `onClick` | `(info: PickInfo) => void` | - | Invoked when a feature is clicked. |
| `onHover` | `(info: PickInfo \| null) => void` | - | Receives the hit, or `null` when the pointer leaves. |

Clusters have `isCluster: true` and a `pointCount`. Unclustered points retain their original properties. For example, use `radius: { field: 'pointCount', fallback: 5 }` to size a cluster by its point count.

Note: `pointCount` is only defined on clusters and is `undefined` on unclustered points. Always set a `fallback` when mapping it, otherwise a page-level error `Cannot map field "pointCount"; set fallback or scale.unknown` is thrown.

To place count labels over clusters, use `cluster.getClusters(zoom)` as the data for a `text` layer. The result contains only cluster centers, with `pointCount` on each feature.

[Open the cluster layer example](https://l7.antv.vision/examples/cluster-airports/index.md).

## `bitmap`

Place a single image within map bounds or at four explicit corners.

**Minimal example**

```typescript
await map.addLayer({
  id: 'bitmap-example',
  type: 'bitmap',
  image: 'https://mdn.alipayobjects.com/afts/file/LVABTphrpZAAAAAAR5AAAAgAetugAQFr',
  bounds: [6.6796875, 45.583289756, 7.03125, 46.073230625],
});
```

**Configuration** · `BitmapLayerConfig`

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `id` | `string` | - | Required and unique among layers on the map. |
| `type` | `'bitmap'` | - | Required. Selects the layer type. |
| `image` | `string` | - | Required. Image URL or data URL. |
| `bounds` | `BitmapBounds` | - | Required. `[west, south, east, north]` or named corners `topLeft`, `topRight`, `bottomRight`, and `bottomLeft`. |
| `visible` | `boolean` | `true` | Hidden layers do not render or participate in picking. |
| `opacity` | `number` | `1` | Opacity from `0` to `1`. |
| `zIndex` | `number` | `0` | Higher values draw above lower values. Later additions win ties. |
| `minVisibleZoom` | `number` | No lower limit | Inclusive minimum visible zoom. |
| `maxVisibleZoom` | `number` | No upper limit | Inclusive maximum visible zoom. |

[Open the bitmap layer example](https://l7.antv.vision/examples/bitmap-georeference/index.md).

## `raster-tile`

Load georeferenced XYZ image tiles as an L7 overlay.

**Minimal example**

```typescript
await map.addLayer({
  id: 'raster-tile-example',
  type: 'raster-tile',
  data: '/tiles/{z}/{x}/{y}.png',
});
```

**Configuration** · `RasterTileLayerConfig`

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `id` | `string` | - | Required and unique among layers on the map. |
| `type` | `'raster-tile'` | - | Required. Selects the layer type. |
| `data` | `string \| string[] \| TileLoader<RasterTileImage>` | - | Required. An XYZ URL template with `{z}`, `{x}`, and `{y}`, or an array of templates. Also accepts a loader returning `HTMLImageElement \| ImageBitmap \| null`. |
| `minTileZoom` | `number` | `0` | Minimum tile level. Tiles are skipped below this level. |
| `maxTileZoom` | `number` | `20` | Maximum tile level. Its tiles can stay visible as the map zooms further in. |
| `maxCacheSize` | `number` | `128` | Tile cache size. |
| `tileScheme` | `'mercator' \| 'geodetic'` | `'mercator'` | Source tile grid. `geodetic` uses a 2 × 1 root grid and linear longitude and latitude, with `{x}` increasing east and `{y}` increasing south. It covers both poles in `globe` and `cartesian` views. In `cartesian`, longitude and latitude are used directly as X and Y, without wrapping. |
| `visible` | `boolean` | `true` | Hidden layers do not render or participate in picking. |
| `opacity` | `number` | `1` | Opacity from `0` to `1`. |
| `zIndex` | `number` | `0` | Higher values draw above lower values. Later additions win ties. |
| `minVisibleZoom` | `number` | No lower limit | Inclusive minimum visible zoom. |
| `maxVisibleZoom` | `number` | No upper limit | Inclusive maximum visible zoom. |

Use a custom loader to fetch and decode raster tiles. Forward the signal to `fetch()` and return `null` for missing tiles so L7 can use loaded parent tiles when available.

```typescript
await map.addLayer({
  id: 'custom-raster',
  type: 'raster-tile',
  async data({ z, x, y }, signal) {
    const response = await fetch(`/tiles/${z}/${x}/${y}.png`, { signal });
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(response.statusText);
    return createImageBitmap(await response.blob());
  },
});
```

For a WMTS matrix set that uses the same grid and zoom levels as XYZ, set `TILEMATRIX={z}`, `TILECOL={x}`, and `TILEROW={y}` in the URL template. See [WMTS raster tiles](https://l7.antv.vision/examples/raster-tile-wmts/index.md) and [raster tile overzoom](https://l7.antv.vision/examples/raster-tile-overzoom/index.md).

The [Moon example](https://l7.antv.vision/examples/scene-moon/index.md) shows the same geodetic tiles in globe and Cartesian views.

## `mvt`

Render and pick tiled vector points, lines, and polygons from a PBF source.

**Minimal example**

```typescript
await map.addLayer({
  id: 'mvt-example',
  type: 'mvt',
  data: { tiles: '/tiles/{z}/{x}/{y}.pbf' },
  sourceLayer: 'roads',
  line: { stroke: '#45748b' },
});
```

**Configuration** · `MvtLayerConfig`

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `id` | `string` | - | Required and unique among layers on the map. |
| `type` | `'mvt'` | - | Required. Selects the layer type. |
| `data` | `MvtSourceOptions` | - | Required. Pass the same options object to multiple layers to share tiles. |
| `data.tiles` | `string \| TileLoader<ArrayBuffer \| Uint8Array>` | - | XYZ PBF URL template or a tile loader. |
| `sourceLayer` | `string \| string[]` | All source layers | One or more source-layer names to render. |
| `filter` | `(properties: Readonly<Record<string, unknown>>, sourceLayer: string) => boolean` | All features | Filter this drawing layer by original tile properties without changing shared data. Runtime only. |
| `data.promoteId` | `string \| Record<string, string>` | Tile-local feature ID | Stable ID property across tiles, optionally specified per source layer. |
| `data.minTileZoom` | `number` | `0` | Minimum tile level. |
| `data.maxTileZoom` | `number` | `20` | Maximum tile level. |
| `data.maxCacheSize` | `number` | `64` | Number of tile entries in the source cache. |
| `point` | `{ radius?: AccessorValue<number>; fill?: AccessorValue<ColorValue>; stroke?: AccessorValue<ColorValue>; strokeWidth?: AccessorValue<number> }` | `radius: 3`, `fill: #1890ff` | Point feature styles with the same field semantics as the `point` layer. `radius` is in CSS pixels. Set `strokeWidth` to draw a boundary-centered stroke. |
| `line` | `{ stroke?: AccessorValue<ColorValue>; strokeWidth?: AccessorValue<number> }` | `strokeWidth: 1`, `stroke: #1890ff` | Line feature styles with the same field semantics as the `line` layer. `strokeWidth` is in CSS pixels. |
| `polygon` | `{ fill?: AccessorValue<ColorValue>; stroke?: AccessorValue<ColorValue>; strokeWidth?: AccessorValue<number> }` | `fill: #1890ff` | Polygon feature styles with the same field semantics as the `polygon` layer. Set `strokeWidth` to enable outlines. |
| `visible` | `boolean` | `true` | Hidden layers do not render or participate in picking. |
| `opacity` | `number` | `1` | Opacity from `0` to `1`. |
| `zIndex` | `number` | `0` | Higher values draw above lower values. Later additions win ties. |
| `minVisibleZoom` | `number` | No lower limit | Inclusive minimum visible zoom. |
| `maxVisibleZoom` | `number` | No upper limit | Inclusive maximum visible zoom. |
| `pickable` | `boolean` | `true` with a layer callback, otherwise `false` | Whether features can be picked. |
| `onClick` | `(info: PickInfo) => void` | - | Invoked when a feature is clicked. |
| `onHover` | `(info: PickInfo \| null) => void` | - | Receives the hit, or `null` when the pointer leaves. |
| `hover` | `FeatureHighlight` | - | Temporary highlight on hover. Supports `fill` / `stroke`; requires picking. |
| `selection` | `FeatureHighlight` | - | Click to select one feature. Uses the same channels as `hover` and takes precedence on a selected feature. |

For example, use `point: { radius: { field: 'radius', fallback: 3 } }` to size point symbols using a tile feature property.

Use `PickInfo.featureId` to update MVT feature state rather than constructing an ID yourself. Raw IDs are scoped to one tile. Only a stable ID explicitly configured with `promoteId` matches across tiles.

### Share a tile source

Pass the same `data` object to multiple layers. For example, a road casing and inner stroke share the request and decode cache while each layer keeps its own `sourceLayer`, `filter`, style, and draw order. Separate objects with identical options do not share a cache.

```typescript
import type { MvtSourceOptions } from '@antv/l7';

const data: MvtSourceOptions = {
  async tiles({ z, x, y }, signal) {
    const response = await fetch(`/tiles?z=${z}&x=${x}&y=${y}`, { signal });
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(response.statusText);
    return response.arrayBuffer();
  },
};

await map.addLayer({ id: 'casing', type: 'mvt', data, sourceLayer: 'roads', line: { stroke: '#384046', strokeWidth: 7 } });
await map.addLayer({ id: 'roads', type: 'mvt', data, sourceLayer: 'roads', line: { stroke: '#ffffff', strokeWidth: 3 } });
```

A custom loader receives canonical XYZ coordinates and an `AbortSignal`. Return `null` for a missing tile; L7 caches that result. JSON `LayerSpec` accepts inline `data` options with a URL template in `data.tiles`.

[Open the mvt layer example](https://l7.antv.vision/examples/mvt-source-layers/index.md).

## `cog`

Draw a Cloud Optimized GeoTIFF or in-memory raster, with optional band analysis and pixel queries.

**Minimal example**

Serve the example TIFF at the URL below. The optional COG loader is required for URL input, but not for in-memory data.

```typescript
import '@antv/l7/loaders/cog';

await map.addLayer({
  id: 'cog-example',
  type: 'cog',
  data: 'https://mdn.alipayobjects.com/afts/file/6mT-SaNkjVcAAAAAT3AAAAgAetugAQFr',
});
map.fitBounds([[6.68, 45.58], [7.04, 46.08]], { padding: 20 });
```

**Configuration** · `CogLayerConfig`

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `id` | `string` | - | Required and unique among layers on the map. |
| `type` | `'cog'` | - | Required. Selects the layer type. |
| `data` | `string \| CogImageData \| CogRasterData` | - | Required. A COG URL in the basemap coordinate system, `CogImageData`, or `CogRasterData`. Both in-memory formats include `bounds`, `width`, and `height`, plus RGBA byte `pixels` or `bands`, respectively. |
| `maxSize` | `number` | `2048` | Maximum decoded side length, in pixels, for COG URLs. |
| `blockSize` | `number` | `65536` | Cache block size in bytes for range reads from COG URLs. |
| `bounds` | `CogImageData['bounds']` | Data bounds | Overrides the display extent in `[west, south, east, north]` order. |
| `analysis` | `RasterAnalysis` | First band for in-memory band data | Apply band operations to a COG URL or raw bands. RGBA images do not support band operations. |
| `visible` | `boolean` | `true` | Hidden layers do not render or participate in picking. |
| `opacity` | `number` | `1` | Opacity from `0` to `1`. |
| `zIndex` | `number` | `0` | Higher values draw above lower values. Later additions win ties. |
| `minVisibleZoom` | `number` | No lower limit | Inclusive minimum visible zoom. |
| `maxVisibleZoom` | `number` | No upper limit | Inclusive maximum visible zoom. |

Set `operation` to `band` with one zero-based band index, or to `add`, `subtract`, `multiply`, `divide`, or `normalizedDifference` with two indices in operand order. `domain: [min, max]` controls grayscale mapping, with `min < max`; it defaults to `[-1, 1]` for normalized difference and `[0, 255]` otherwise. Invalid cells are transparent.

### `queryPixel`

`layer.queryPixel(coordinates: [number, number]): CogPixel | null`

Queries a decoded pixel using map coordinates. Returns zero-based `column` and `row`, plus byte `rgba`. Analysis also returns raw `bands` and the computed `value`. Outside the extent it returns `null`. Invalid cells have a `null` value.

```typescript
const raster = await map.addLayer({
  id: 'ndvi',
  type: 'cog',
  data: 'https://mdn.alipayobjects.com/afts/file/nxYfSZmAcsEAAAAAVIAAAAgAetugAQFr',
  analysis: { operation: 'normalizedDifference', bands: [2, 1] },
});
console.log(raster.queryPixel([130.565, 47.004])?.value);
```

[Open the cog layer example](https://l7.antv.vision/examples/raster-ndvi/index.md).

## `column`

Draw square or cylindrical 3D columns at point locations.

**Minimal example**

```typescript
await map.addLayer({
  id: 'column-example',
  type: 'column',
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
  elevation: 5000,
  transitions: { elevationScale: { from: 0, duration: 1200 } },
  radius: 2500,
});
```

**Configuration** · `ColumnLayerConfig`

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `id` | `string` | - | Required and unique among layers on the map. |
| `type` | `'column'` | - | Required. Selects the layer type. |
| `data` | `DataInput` | - | Required. `Point`. |
| `shape` | `'square' \| 'cylinder'` | `square` | `square` (default) or `cylinder`. |
| `elevation` | `AccessorValue<number>` | `100` | Column top elevation in meters. The base is fixed at `Z=0`. |
| `elevationScale` | `number` | `1` | Layer-wide elevation multiplier. Defaults to 1. |
| `transitions.elevationScale` | `{ duration: number; from?: number }` | - | Optional `{ duration: number, from?: number }`. Set `from` to animate from that multiplier on first draw. Updates via `map.updateLayer` transition from the last drawn multiplier. Duration is in milliseconds. |
| `radius` | `AccessorValue<number>` | `50` | Distance from the center of a square base to an edge, or radius of a circular base, in meters. |
| `fill` | `AccessorValue<ColorValue>` | `#1890ff` | Fill color. |
| `stroke` | `AccessorValue<ColorValue>` | `#000000` | Color of the visible edges. Square columns draw rim and corner edges; cylinders draw the top and base rims. |
| `strokeWidth` | `AccessorValue<number>` | `0` | Edge width in CSS pixels. |
| `visible` | `boolean` | `true` | Hidden layers do not render or participate in picking. |
| `opacity` | `number` | `1` | Opacity from `0` to `1`. |
| `zIndex` | `number` | `0` | Higher values draw above lower values. Later additions win ties. |
| `minVisibleZoom` | `number` | No lower limit | Inclusive minimum visible zoom. |
| `maxVisibleZoom` | `number` | No upper limit | Inclusive maximum visible zoom. |
| `pickable` | `boolean` | `true` with a layer callback, otherwise `false` | Whether features can be picked. |
| `onClick` | `(info: PickInfo) => void` | - | Invoked when a feature is clicked. |
| `onHover` | `(info: PickInfo \| null) => void` | - | Receives the hit, or `null` when the pointer leaves. |

For example, use `elevation: { field: 'heightMeters', fallback: 100 }` to set column height in meters.

[Open the column layer example](https://l7.antv.vision/examples/column-earthquake-depth/index.md).

## `terrain`

Turn one elevation grid or DEM file into a textured or solid-color terrain surface.

**Minimal example**

Install `geotiff` to load the sample [DEM](https://mdn.alipayobjects.com/afts/file/JaG-Qavs7MkAAAAAS0AAAAgAetugAQFr) and its [hillshade image](https://mdn.alipayobjects.com/afts/file/LVABTphrpZAAAAAAR5AAAAgAetugAQFr). `fitBounds` moves the West Lake view from the quick start to the Alps.

```typescript
import '@antv/l7/loaders/cog';

await map.addLayer({
  id: 'terrain-example',
  type: 'terrain',
  data: 'https://mdn.alipayobjects.com/afts/file/JaG-Qavs7MkAAAAAS0AAAAgAetugAQFr',
  image: 'https://mdn.alipayobjects.com/afts/file/LVABTphrpZAAAAAAR5AAAAgAetugAQFr',
});
map.fitBounds([[6.68, 45.58], [7.04, 46.08]], { padding: 20 });
```

**Configuration** · `TerrainLayerConfig`

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `id` | `string` | - | Required and unique among layers on the map. |
| `type` | `'terrain'` | - | Required. Selects the layer type. |
| `data` | `string \| TerrainData` | - | Required. A WGS84 DEM COG URL or `TerrainData` containing `bounds`, `width`, `height`, and `elevations` in meters. |
| `elevationScale` | `number` | `1` | Elevation multiplier. |
| `maxSize` | `number` | `128` | Long-side COG sampling limit in pixels. |
| `image` | `string \| TerrainImageData` | - | Texture URL or `TerrainImageData` with `width`, `height`, and RGBA `pixels`. |
| `fill` | `ColorValue` | `#6c9f5d` | Color without a texture. |
| `visible` | `boolean` | `true` | Hidden layers do not render or participate in picking. |
| `opacity` | `number` | `1` | Opacity from `0` to `1`. |
| `zIndex` | `number` | `0` | Higher values draw above lower values. Later additions win ties. |
| `minVisibleZoom` | `number` | No lower limit | Inclusive minimum visible zoom. |
| `maxVisibleZoom` | `number` | No upper limit | Inclusive maximum visible zoom. |

[Open the terrain layer example](https://l7.antv.vision/examples/terrain-elevation-scale/index.md).

## `terrain-tile`

Stream Terrarium XYZ elevation tiles as terrain meshes in the built-in Mercator or Globe view.

**Minimal example**

Replace the URL with a Terrarium tile source that the browser can access. Tilt the camera to see the relief.

```typescript
const terrain = await map.addLayer({
  id: 'terrain-example',
  type: 'terrain-tile',
  data: '/tiles/terrarium/{z}/{x}/{y}.png',
});
map.setPitch(45);
```

**Configuration** · `TerrainTileLayerConfig`

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `id` | `string` | - | Required and unique among layers on the map. |
| `type` | `'terrain-tile'` | - | Required. Selects the layer type. |
| `data` | `string` | - | Required. Terrarium PNG URL template with `{z}`, `{x}`, and `{y}`. |
| `image` | `string` | - | Optional imagery URL template in the same XYZ grid. |
| `maxTileZoom` | `number` | `15` | Highest tile level supported by both sources. |
| `elevationScale` | `number` | `1` | Elevation multiplier. |
| `fill` | `ColorValue` | `#6c9f5d` | Color without imagery. |
| `depthWrite` | `boolean` | `true` | Set to `false` to draw later layers over the terrain. |
| `centerOnTerrain` | `boolean` | `false` | Use the elevation of the rendered terrain at the camera center as the vertical reference. |
| `visible` | `boolean` | `true` | Hidden layers do not render or participate in picking. |
| `opacity` | `number` | `1` | Opacity from `0` to `1`. |
| `zIndex` | `number` | `0` | Higher values draw above lower values. Later additions win ties. |
| `minVisibleZoom` | `number` | No lower limit | Inclusive minimum visible zoom. |
| `maxVisibleZoom` | `number` | No upper limit | Inclusive maximum visible zoom. |

### `setElevationScale`

`terrain.setElevationScale(scale: number): void` changes the elevation multiplier in place. Set it to `0` for flat imagery.

### `queryElevation`

`terrain.queryElevation(coordinates: [number, number]): number | null` takes `[longitude, latitude]` and returns the raw elevation in meters from the currently rendered mesh. It returns `null` when no rendered tile covers the position. It does not apply the multiplier or vertical reference or request tiles.

### `projectOnTerrain`

`terrain.projectOnTerrain(coordinates: [number, number], offset?: number): [number, number] | null` projects an anchor on the rendered surface to CSS pixels relative to the map container. The optional height offset is in meters and defaults to `0`. It uses the displayed elevation scale and returns `null` when a rendered tile is not available.

[Open the terrain tile layer example](https://l7.antv.vision/examples/terrain-relief-texture/index.md).

## `model`

Anchor a glTF, GLB, or in-memory 3D model at a map location. Import `@antv/l7/loaders/model` before adding the layer, including for in-memory meshes.

**Minimal example**

```typescript
import '@antv/l7/loaders/model';

await map.addLayer({
  id: 'model-example',
  type: 'model',
  data: 'https://mdn.alipayobjects.com/afts/file/_0KlToIkzzIAAAAAgBAAAAgAetugAQFr',
  coordinates: [120.148, 30.249],
});
```

**Configuration** · `ModelLayerConfig`

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `id` | `string` | - | Required and unique among layers on the map. |
| `type` | `'model'` | - | Required. Selects the layer type. |
| `data` | `string \| ModelData` | - | Required. A glTF or GLB URL, or `ModelData` with `primitives` containing `positions` and optional `indices` and `color`. |
| `coordinates` | `[number, number] \| [number, number, number]` | - | Required. `[longitude, latitude, altitude?]` with altitude in meters. |
| `scale` | `number \| [number, number, number]` | `1` | Meters per model unit. Pass a single scale or one value per axis. |
| `rotation` | `[number, number, number]` | `[0, 0, 0]` | Rotation in degrees on the model’s XYZ axes. |
| `tint` | `ColorValue` | `#ffffff` | Multiplicative tint. |
| `animation` | `string` | - | Loops a named glTF animation. |
| `visible` | `boolean` | `true` | Hidden layers do not render or participate in picking. |
| `opacity` | `number` | `1` | Opacity from `0` to `1`. |
| `zIndex` | `number` | `0` | Higher values draw above lower values. Later additions win ties. |
| `minVisibleZoom` | `number` | No lower limit | Inclusive minimum visible zoom. |
| `maxVisibleZoom` | `number` | No upper limit | Inclusive maximum visible zoom. |
| `pickable` | `boolean` | `true` with a layer callback, otherwise `false` | Whether features can be picked. |
| `onClick` | `(info: PickInfo) => void` | - | Invoked when a feature is clicked. |
| `onHover` | `(info: PickInfo \| null) => void` | - | Receives the hit, or `null` when the pointer leaves. |

[Open the model layer example](https://l7.antv.vision/examples/model-animated-ant/index.md).

## `point-cloud`

Plot local XYZ samples at a map origin, with per-point colors and optional level of detail.

**Minimal example**

```typescript
import '@antv/l7/loaders/point-cloud';

await map.addLayer({
  id: 'point-cloud-example',
  type: 'point-cloud',
  data: 'https://mdn.alipayobjects.com/afts/file/jdYHRrJadRIAAAAARTAAAAgAetugAQFr',
  coordinates: [6.855, 45.828],
});
```

**Configuration** · `PointCloudLayerConfig`

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `id` | `string` | - | Required and unique among layers on the map. |
| `type` | `'point-cloud'` | - | Required. Selects the layer type. |
| `data` | `PointCloudData \| string` | - | Required. A PLY, LAS, or LAZ URL, or `PointCloudData`. In-memory `positions` are east, north, and up coordinates in meters. Optional `colors` are RGB or RGBA bytes per point. |
| `coordinates` | `[number, number] \| [number, number, number]` | - | Required. Map position of the local origin as `[longitude, latitude, altitude?]`. For a file URL, the origin uses the bounding box center for XY and the lowest Z. L7 does not recalculate the origin for in-memory points. |
| `radius` | `number` | `1` | Point radius in CSS pixels. The displayed diameter is twice the radius. |
| `fill` | `ColorValue` | `#61dafb` | Fallback when per-point colors are absent. |
| `lod` | `boolean` | `false` | Draws fewer points at a distance. |
| `visible` | `boolean` | `true` | Hidden layers do not render or participate in picking. |
| `opacity` | `number` | `1` | Opacity from `0` to `1`. |
| `zIndex` | `number` | `0` | Higher values draw above lower values. Later additions win ties. |
| `minVisibleZoom` | `number` | No lower limit | Inclusive minimum visible zoom. |
| `maxVisibleZoom` | `number` | No upper limit | Inclusive maximum visible zoom. |
| `pickable` | `boolean` | `true` with a layer callback, otherwise `false` | Whether features can be picked. |
| `onClick` | `(info: PickInfo) => void` | - | Invoked when a feature is clicked. |
| `onHover` | `(info: PickInfo \| null) => void` | - | Receives the hit, or `null` when the pointer leaves. |

[Open the point cloud layer example](https://l7.antv.vision/examples/point-cloud-ply/index.md).

## `trips`

Animate a trail along timestamped paths or render a specific point in time.

**Minimal example**

```typescript
await map.addLayer({
  id: 'trips-example',
  type: 'trips',
  data: {
    type: 'FeatureCollection',
    features: [{
      type: 'Feature',
      geometry: { type: 'LineString', coordinates: [[120.12, 30.24], [120.15, 30.25], [120.17, 30.26]] },
      properties: { timestamps: [0, 10, 25] },
    }],
  },
  trailDuration: 8,
  speed: 2,
});
```

**Configuration** · `TripsLayerConfig`

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `id` | `string` | - | Required and unique among layers on the map. |
| `type` | `'trips'` | - | Required. Selects the layer type. |
| `data` | `DataInput` | - | Required. `LineString`. |
| `timestamps` | `AccessorValue<number[]>` | `properties.timestamps` | Increasing timestamp values, one per coordinate. For synchronized playback, subtract the same start time from all timestamps. |
| `strokeWidth` | `AccessorValue<number>` | `2` | Trail width in CSS pixels. |
| `stroke` | `AccessorValue<ColorValue>` | `#1890ff` | Line color. |
| `trailDuration` | `number` | 20% of total duration | Time covered by the trail, in the same units as `timestamps`. |
| `speed` | `number` | `1` | Timestamp units advanced per second. |
| `currentTime` | `number` | Loop playback | Freezes at the specified time. Omit to loop playback. |
| `visible` | `boolean` | `true` | Hidden layers do not render or participate in picking. |
| `opacity` | `number` | `1` | Opacity from `0` to `1`. |
| `zIndex` | `number` | `0` | Higher values draw above lower values. Later additions win ties. |
| `minVisibleZoom` | `number` | No lower limit | Inclusive minimum visible zoom. |
| `maxVisibleZoom` | `number` | No upper limit | Inclusive maximum visible zoom. |
| `pickable` | `boolean` | `true` with a layer callback, otherwise `false` | Whether features can be picked. |
| `onClick` | `(info: PickInfo) => void` | - | Invoked when a feature is clicked. |
| `onHover` | `(info: PickInfo \| null) => void` | - | Receives the hit, or `null` when the pointer leaves. |

The example advances 2 seconds per second and keeps an 8-second trail. Jump to a timestamp with `await map.updateLayer('trips-example', { currentTime: 10 })`. Clear it with `{ currentTime: undefined }` to resume looping. Use a [line layer](#line) for the full route without animation.

[Open the trips layer example](https://l7.antv.vision/examples/trips-scrubber/index.md).

## `wind`

Advect animated particles through a gridded wind field.

**Minimal example**

```typescript
await map.addLayer({
  id: 'wind-example',
  type: 'wind',
  data: 'https://mdn.alipayobjects.com/afts/file/1g7TTJPf7ZcAAAAAgBAAAAgAetugAQFr',
  particleCount: 800,
});
```

**Configuration** · `WindLayerConfig`

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `id` | `string` | - | Required and unique among layers on the map. |
| `type` | `'wind'` | - | Required. Selects the layer type. |
| `data` | `DataInput` | - | Required. `Point` samples on a longitude/latitude grid. |
| `u` | `AccessorValue<number>` | `properties.u` | Eastward wind in m/s. |
| `v` | `AccessorValue<number>` | `properties.v` | Northward wind in m/s. |
| `strokeWidth` | `AccessorValue<number>` | `2` | Particle width in CSS pixels. |
| `stroke` | `AccessorValue<ColorValue>` | `#1890ff` | Particle color. |
| `speedFactor` | `number` | `10000` | Simulation time multiplier. It changes how fast particles move; input wind speeds still use m/s. |
| `trailLengthPixels` | `number` | `12` | Trail persistence at a reference screen speed. Set to `0` to show particles only. |
| `particleCount` | `number` | `1200` | Particle count. |
| `visible` | `boolean` | `true` | Hidden layers do not render or participate in picking. |
| `opacity` | `number` | `1` | Opacity from `0` to `1`. |
| `zIndex` | `number` | `0` | Higher values draw above lower values. Later additions win ties. |
| `minVisibleZoom` | `number` | No lower limit | Inclusive minimum visible zoom. |
| `maxVisibleZoom` | `number` | No upper limit | Inclusive maximum visible zoom. |

For example, use `u: { field: 'eastward', fallback: 0 }` to read eastward wind speed in meters per second from a different field.

The grid needs at least two distinct longitudes, two distinct latitudes, and one cell with samples at all four corners. Start with fewer particles on lower-powered devices.

[Open the wind layer example](https://l7.antv.vision/examples/wind-global/index.md).
