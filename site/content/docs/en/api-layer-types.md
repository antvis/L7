# Layer configurations

Each `type` corresponds to a `*LayerConfig`. Find its inputs, options, and minimal usage with [`map.addLayer`](/api/layers/#addlayer).

## Shared options

`id` and `type` are required. `opacity` ranges from 0 to 1 and defaults to 1. `visible` defaults to `true`. See [display options](/api/layers/#layerdisplayoptions) for `zIndex`, `minVisibleZoom`, and `maxVisibleZoom`. Pickable layers accept `pickable`, `onClick`, and `onHover`. See [data-driven options](/api/layers/#accessorvalue) for fields that support mappings.

The snippets use `map` from the [quick start](/documentation/quickstart/). For examples under `/example-data/`, put the [sample files](/examples/) in your app’s static asset directory and move the camera to the data. Replace tile URL templates with your own service.

| Category | `type` |
| --- | --- |
| Vectors and labels | [`point`](#point), [`line`](#line), [`arc`](#arc), [`polygon`](#polygon), [`icon`](#icon), [`text`](#text), [`mask`](#mask) |
| Spatial aggregation | [`heatmap`](#heatmap), [`grid`](#grid), [`hexagon`](#hexagon), [`cluster`](#cluster) |
| Imagery and tiles | [`bitmap`](#bitmap), [`raster-tile`](#raster-tile), [`mvt`](#mvt), [`cog`](#cog) |
| 3D layers | [`column`](#column), [`terrain`](#terrain), [`terrain-tile`](#terrain-tile), [`model`](#model), [`point-cloud`](#point-cloud) |
| Trips and wind | [`trips`](#trips), [`wind`](#wind) |

## Vectors and labels

See the [vectors and labels guide](/documentation/layers/vector/).

### `point`

`PointLayerConfig`

| Field | Constraints and default |
| --- | --- |
| `data` | Required. `DataInput` with points. GeoJSON points accept an optional third coordinate for elevation, in meters in geographic views. Defaults to 0. |
| `shape` | `circle`, `square`, or `diamond`. Defaults to `circle`. |
| `radius` | Radius in CSS pixels. Defaults to 5. |
| `fill` | Fill color. Defaults to `#3873d9`. |
| `strokeWidth` | Inset stroke width in CSS pixels. Defaults to 0. |
| `stroke` | Stroke color. Defaults to black. |
| `glow` | Optional outer glow. See [Outer glow](#outer-glow). |
| `pulse` | Optional `{ duration: number, radiusScale?: number }`. The point expands and fades each cycle. `duration` is the cycle length in milliseconds and the maximum radius is `radius × radiusScale` (defaults to twice the radius). |

```typescript
await map.addLayer({
  id: 'point-example',
  type: 'point',
  data: '/example-data/cities.geojson',
  radius: 6,
});
```

### `line`

`LineLayerConfig`

| Field | Constraints and default |
| --- | --- |
| `data` | Required. `LineString` or `MultiLineString`. GeoJSON vertices accept an optional third coordinate for elevation, in meters in geographic views. Defaults to 0. |
| `strokeWidth` | Line width in CSS pixels. Defaults to 1. |
| `stroke` | Line color. Defaults to `#1890ff`. |
| `strokeEnd` | Optional end color. The stroke and its inherited glow interpolate by cumulative 3D distance in each path. Accepts a constant, field, or accessor. |
| `strokeDasharray` | Constant or per-feature `[dash length, gap length]` in CSS pixels. Both lengths must be finite and positive. Use `null` for a solid feature. Defaults to solid. |
| `strokeAnimation` | Optional `{ duration: number, delay?: number }`. A highlight loops along the path. The cycle length and initial delay are in milliseconds. |
| `elevationScale`, `transitions.elevationScale` | See [`column`](#column). The multiplier applies to path vertex elevations. |
| `glow` | Optional outer glow. See [Outer glow](#outer-glow). |
| `strokeLinecap` | Path endpoint shape. `butt` (default), `square`, or `round`. |
| `strokeLinejoin` | Path corner shape. `miter` (default, length bounded), `bevel`, or `round`. |

The dash pattern continues across bends and restarts at the start of each path in a `MultiLineString`. Caps apply to path endpoints. Picking a dashed line hits only the drawn parts.

```typescript
await map.addLayer({
  id: 'line-example',
  type: 'line',
  data: '/example-data/rivers.geojson',
  strokeWidth: 2,
  strokeDasharray: [5, 5],
});
```

### `arc`

`ArcLayerConfig`

| Field | Constraints and default |
| --- | --- |
| `data` | Required. `LineString` or `MultiLineString`. Consecutive points are joined along great circles. A third coordinate sets waypoint elevation in meters and defaults to 0. |
| `arcHeight` | Midpoint lift above the linearly interpolated endpoint elevations, in meters. Defaults to 0. |
| `arcHeightScale` | Relative height multiplier matching deck.gl `getHeight` in great-circle mode. Accepts a nonnegative number, field, or function. Takes precedence over `arcHeight`. Zero interpolates linearly between endpoint elevations. |
| `elevationScale`, `transitions.elevationScale` | See [`column`](#column). The multiplier applies to waypoint and arc elevations. |
| `strokeWidth` | Same as [`line`](#line). Defaults to 1 CSS pixel. |
| `stroke` | Same as [`line`](#line). Defaults to `#1890ff`. |
| `strokeEnd` | Same as [`line`](#line). |
| `strokeDasharray` | Same as [`line`](#line). Defaults to a solid line. |
| `strokeAnimation` | Same as [`line`](#line). |
| `glow` | Optional outer glow. See [Outer glow](#outer-glow). |
| `strokeLinecap`, `strokeLinejoin` | Same as [`line`](#line). |

Tilt the camera in Mercator to see the height. On the globe, the arc rises radially from the surface.

With equal endpoint elevations, `arcHeightScale: 1` lifts the midpoint by half the great-circle distance. Both height modes work in Mercator and standalone Globe.

```typescript
await map.addLayer({
  id: 'arc-example',
  type: 'arc',
  arcHeightScale: 0.5,
  data: { type: 'FeatureCollection', features: [{ geometry: { type: 'LineString', coordinates: [[120.15, 30.25], [139.69, 35.69]] } }] },
});
```

### Outer glow

Point, line, and arc layers support `glow: { radius: 6, color: '#ffb45a', opacity: 0.6 }` in 2D and Globe. The radius is the distance beyond the point or stroke edge in CSS pixels and accepts a constant, field, or accessor. A radius of 0 disables glow for that feature. The color defaults to the point fill or line stroke. The opacity starts at 0.5 by default and fades to zero at the outer edge. Picking uses the original point or stroke geometry.

### `polygon`

`PolygonLayerConfig`

| Field | Constraints and default |
| --- | --- |
| `data` | Required. `Polygon` or `MultiPolygon`. |
| `fill` | Fill color. Defaults to `#1890ff`. |
| `strokeWidth`, `stroke` | Outline width in CSS pixels and color for flat polygons, including holes. Defaults to width 0 and black. |
| `fillPatternUrl`, `fillPatternSize` | Image URL and optional repeat size `[width, height]` in CSS pixels for flat polygons. Defaults to the image dimensions. The pattern repeats in screen space and uses `fill` as a tint when supplied. |
| `elevation` | Top elevation in meters. The base is fixed at `Z=0`. Defaults to 0. |
| `extruded` | Whether to draw tops and walls. Enabled by default when `elevation` is specified. |

Picking uses the roofs and walls of extruded polygons. In Globe, edges crossing the antimeridian follow the shorter longitude span, and holes are unwrapped together with the outer ring.

```typescript
await map.addLayer({
  id: 'polygon-example',
  type: 'polygon',
  data: '/example-data/countries.geojson',
  fill: '#65a98d',
});
```

### `icon`

`IconLayerConfig`

| Field | Constraints and default |
| --- | --- |
| `data` | Required. `Point`. |
| `iconUrl` | Single-icon URL. Use either this or `iconAtlasUrl`. |
| `iconAtlasUrl` | Sprite atlas URL. Requires a non-empty `iconMapping`. |
| `iconMapping` | Each entry takes pixel values `x`, `y`, `width`, `height`, and optional `anchorX` and `anchorY`. |
| `iconKey` | Selects a mapping key. Defaults to the first entry. |
| `height` | Icon height on screen. Defaults to 16 CSS pixels. |
| `tint` | Multiplicative tint. Defaults to white. |
| `anchor` | Normalized `[x, y]` anchor from `[0, 0]` at the top left to `[1, 1]` at the bottom right. Defaults to the atlas anchor, or the center for a single image. |
| `offset` | `[x, y]` offset in CSS pixels. Positive values move right and down. Defaults to `[0, 0]`. |
| `rotation` | Clockwise rotation in degrees about the anchor. Defaults to 0. |
| `collision` | Hide overlapping icons in this layer. Defaults to `false`. |
| `collisionGroup` | Share collision placement with icon and text layers using the same name. Enables collision. |
| `collisionPriority` | Higher values place first. Defaults to 0. Ties follow layer and feature order. |

```typescript
await map.addLayer({
  id: 'icon-example',
  type: 'icon',
  data: '/example-data/airports.geojson',
  iconUrl: '/example-data/airport-icon.png',
});
```

### `text`

`TextLayerConfig`

| Field | Constraints and default |
| --- | --- |
| `data` | Required. `Point` or `MultiPoint` for point placement. `LineString` or `MultiLineString` for line placement. |
| `placement` | `point` (default) or `line`. Line placement follows the longest visible path section and hides labels that do not fit. |
| `text` | Required. Supplies the label string. |
| `fontSize` | Font size. Defaults to 14 CSS pixels. |
| `fontFamily` | Font family. Defaults to `sans-serif`. |
| `fontWeight` | Font weight. Defaults to `normal`. |
| `fill` | Text color. Defaults to `#333333`. |
| `haloColor` | Outline color. Defaults to transparent. |
| `background` | Optional point label background. Set `color`, `padding` ([horizontal, vertical]), `borderRadius`, `borderColor`, and `borderWidth`. Padding, radius, and width use CSS pixels. The padded bounds participate in collision and picking. |
| `anchor` | Normalized `[x, y]` anchor for the label. `[0, 0]` aligns its top left to the point and `[0.5, 0.5]` centers it by default. |
| `offset` | `[x, y]` offset in CSS pixels. Positive values move right and down. Defaults to `[0, 0]`. |
| `collision` | Hides overlapping labels within the layer. Defaults to `false`. |
| `wrapWidth`, `lineHeight` | Point labels preserve newlines. A maximum width in CSS pixels enables wrapping. Baseline spacing defaults to 1.2 times the font size. |
| `anchorCandidates` | Extra normalized anchors for point labels, tried in order after the primary anchor collides. Enables collision. |
| `collisionGroup` | Share placement with icon and text layers using the same name. Enables collision. |
| `collisionPriority` | Higher values place first when collision is enabled. Defaults to `0`. Ties follow data order. |

Symbols in the same collision group with the same GeoJSON feature ID and point coordinates are placed as a unit. The pair uses the highest priority among its symbols. See [Airport icons and codes](/examples/icon-text-airports/).

Line placement centers one line of text along the path. The vertical anchor sets its baseline relative to the path. Offsets follow the local path direction.

```typescript
await map.addLayer({
  id: 'text-example',
  type: 'text',
  data: '/example-data/cities.geojson',
  text: { field: 'name' },
});
```

### `mask`

`MaskLayerConfig`

| Field | Constraints and default |
| --- | --- |
| `data` | Required. `Polygon` or `MultiPolygon`. |
| `targetLayerIds` | IDs of layers to clip. Omit to draw a veil outside the area. |
| `clipMode` | Keeps the `inside` (default) or `outside`. |
| `overlayColor` | Veil color. Defaults to `#00000080`. |

```typescript
await map.addLayer({
  id: 'mask-example',
  type: 'mask',
  data: '/example-data/countries.geojson',
});
```

## Spatial aggregation

See the [spatial aggregation guide](/documentation/layers/aggregation/).

### `heatmap`

`HeatmapLayerConfig`

| Field | Constraints and default |
| --- | --- |
| `data` | Required. `Point`. |
| `radiusPixels` | Heat point radius. Defaults to 30 CSS pixels. |
| `intensity` | Density multiplier. Defaults to 0.05. |
| `weight` | Point weight. Defaults to 1. |
| `colorRamp` | Color ramp from low to high. Defaults to transparent through blue, cyan, green, yellow, and red. |

```typescript
await map.addLayer({
  id: 'heatmap-example',
  type: 'heatmap',
  data: '/example-data/cities.geojson',
  radiusPixels: 25,
});
```

### `grid`

`GridLayerConfig`

| Field | Constraints and default |
| --- | --- |
| `data` | Required. `Point`. |
| `cellSizeMeters` | Cell side in Mercator meters. Defaults to 50000. |
| `weight` | Input point weight. Defaults to 1. |
| `fill` | Colors cells by `count` or `weightSum`. Defaults to `#1890ff`. |

```typescript
await map.addLayer({
  id: 'grid-example',
  type: 'grid',
  data: '/example-data/cities.geojson',
  cellSizeMeters: 100000,
});
```

### `hexagon`

`HexagonLayerConfig`

| Field | Constraints and default |
| --- | --- |
| `data` | Required. `Point`. |
| `radiusMeters` | Circumscribed radius in Mercator meters. Defaults to 50000. |
| `weight` | Same as [`grid`](#grid). Defaults to 1. |
| `fill` | Same as [`grid`](#grid). Defaults to `#1890ff`. |

```typescript
await map.addLayer({
  id: 'hexagon-example',
  type: 'hexagon',
  data: '/example-data/cities.geojson',
  radiusMeters: 100000,
});
```

### `cluster`

`ClusterLayerConfig`

| Field | Constraints and default |
| --- | --- |
| `data` | Required. `Point`. |
| `clusterRadiusPixels` | Radius on a 512-pixel tile grid. Defaults to 40. |
| `minPoints` | Minimum points per cluster. Defaults to 2. |
| `maxClusterZoom` | Highest zoom for clustering. Defaults to 16. |
| `radius` | Point radius. Defaults to 5 CSS pixels. Can read `isCluster` or `pointCount`. |
| `fill` | Fill color. Defaults to `#3873d9` and can read the same properties. |

```typescript
await map.addLayer({
  id: 'cluster-example',
  type: 'cluster',
  data: '/example-data/cities.geojson',
  clusterRadiusPixels: 50,
});
```

## Imagery and tiles

See the [imagery and tiles guide](/documentation/layers/imagery/).

### `bitmap`

`BitmapLayerConfig`

| Field | Constraints and default |
| --- | --- |
| `image` | Required. Image URL or data URL. |
| `bounds` | Required. `[west, south, east, north]` or named corners `topLeft`, `topRight`, `bottomRight`, and `bottomLeft`. |

```typescript
await map.addLayer({
  id: 'bitmap-example',
  type: 'bitmap',
  image: '/example-data/alps-relief.png',
  bounds: [6.6796875, 45.583289756, 7.03125, 46.073230625],
});
```

### `raster-tile`

`RasterTileLayerConfig`

| Field | Constraints and default |
| --- | --- |
| `data` | Required. An XYZ URL template with `{z}`, `{x}`, and `{y}`, or an array of templates. Also accepts a loader returning `HTMLImageElement \| ImageBitmap \| null`. |
| `minTileZoom` | Minimum tile level. Defaults to 0. Tiles are skipped below this level. |
| `maxTileZoom` | Maximum tile level. Defaults to 20. Its tiles can stay visible as the map zooms further in. |
| `maxCacheSize` | Tile cache size. Defaults to 128. |

```typescript
await map.addLayer({
  id: 'raster-tile-example',
  type: 'raster-tile',
  data: '/tiles/{z}/{x}/{y}.png',
});
```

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

### `mvt`

`MvtLayerConfig`

| Field | Constraints and default |
| --- | --- |
| `data` | Required. XYZ PBF URL template. Also accepts a loader returning `ArrayBuffer \| Uint8Array \| null`. |
| `sourceLayer` | A source-layer name or array. Includes all by default. |
| `promoteId` | Property name for stable IDs, or a map of source-layer names to properties. Defaults to the tile feature ID. |
| `minTileZoom` | Minimum tile level. Defaults to 0. |
| `maxTileZoom` | Maximum tile level. Defaults to 20. |
| `maxCacheSize` | Tile cache size. Defaults to 64. |
| `pointRadius` | Point radius. Defaults to 3 CSS pixels. |
| `pointFill` | Point color. Defaults to `#3873d9`. |
| `lineStrokeWidth` | Line width. Defaults to 1 CSS pixel. |
| `lineStroke` | Line color. Defaults to `#667788`. |
| `polygonFill` | Polygon fill. Defaults to `#6f8faf`. |
| `polygonStroke`, `polygonStrokeWidth` | Polygon outline color and width in CSS pixels. Set a width to enable outlines. |

Use `PickInfo.featureId` to update MVT feature state. The ID combines the source layer name and the original ID. Features without a stable ID can still be picked.

```typescript
await map.addLayer({
  id: 'mvt-example',
  type: 'mvt',
  data: '/tiles/{z}/{x}/{y}.pbf',
  sourceLayer: 'roads',
  lineStroke: '#45748b',
});
```

A custom tile loader passed to `map.addLayer()` receives canonical XYZ coordinates and an `AbortSignal`. Forward the signal to tile requests. Return `null` for a missing tile. L7 caches that result and uses loaded ancestor imagery for raster tiles when available. JSON `LayerSpec` uses URL templates for `data`.

```typescript
await map.addLayer({
  id: 'roads',
  type: 'mvt',
  async data({ z, x, y }, signal) {
    const response = await fetch(`/tiles?z=${z}&x=${x}&y=${y}`, { signal });
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(response.statusText);
    return response.arrayBuffer();
  },
});
```

### `cog`

`CogLayerConfig`

| Field | Constraints and default |
| --- | --- |
| `data` | Required. A WGS84 COG URL, `CogImageData`, or `CogRasterData`. Both in-memory formats include `bounds`, `width`, and `height`, plus RGBA byte `pixels` or `bands`, respectively. |
| `maxSize` | Caps the longer side when decoding URLs. Defaults to 2048 pixels. |
| `bounds` | Overrides the display extent in `[west, south, east, north]` order. |
| `analysis` | Computes band operations. See [`queryPixel`](#querypixel) for options and results. |

```typescript
await map.addLayer({
  id: 'cog-example',
  type: 'cog',
  data: '/example-data/alps-relief.tif',
});
```

### `queryPixel`

`layer.queryPixel(coordinates: [number, number]): CogPixel | null`

`analysis` accepts `band`, or a two-band operation `add`, `subtract`, `multiply`, `divide`, or `normalizedDifference`. `bands` uses zero-based indices. `domain` defaults to `[-1, 1]` for normalized difference and `[0, 255]` otherwise.

Queries a decoded pixel using map coordinates. Returns zero-based `column` and `row`, plus byte `rgba`. Analysis also returns raw `bands` and the computed `value`. Outside the extent it returns `null`. Invalid cells have a `null` value.

```typescript
const raster = await map.addLayer({
  id: 'ndvi',
  type: 'cog',
  data: '/example-data/landsat-8-vegetation.tif',
  analysis: { operation: 'normalizedDifference', bands: [2, 1] },
});
console.log(raster.queryPixel([130.565, 47.004])?.value);
```

## 3D layers

See the [3d layers guide](/documentation/layers/3d/).

### `column`

`ColumnLayerConfig`

| Field | Constraints and default |
| --- | --- |
| `data` | Required. `Point`. |
| `shape` | `square` (default) or `cylinder`. |
| `elevation` | Column top elevation in meters. The base is fixed at `Z=0`. Defaults to 100 meters. |
| `elevationScale` | Layer-wide elevation multiplier. Defaults to 1. |
| `transitions.elevationScale` | Optional `{ duration: number, from?: number }`. Set `from` to animate from that multiplier on first draw. Updates via `map.updateLayer` transition from the last drawn multiplier. Duration is in milliseconds. |
| `radius` | Distance from the center of a square base to an edge, or radius of a circular base, in meters. Defaults to 50 meters. |
| `fill` | Fill color. Defaults to `#1890ff`. |

```typescript
await map.addLayer({
  id: 'column-example',
  type: 'column',
  data: '/example-data/cities.geojson',
  elevation: 5000,
  transitions: { elevationScale: { from: 0, duration: 1200 } },
  radius: 2500,
});
```

### `terrain`

`TerrainLayerConfig`

| Field | Constraints and default |
| --- | --- |
| `data` | Required. A WGS84 DEM COG URL or `TerrainData` containing `bounds`, `width`, `height`, and `elevations` in meters. |
| `elevationScale` | Elevation multiplier. Defaults to 1. |
| `maxSize` | Long-side COG sampling limit. Defaults to 128. |
| `image` | Texture URL or `TerrainImageData` with `width`, `height`, and RGBA `pixels`. |
| `fill` | Color without a texture. Defaults to `#6c9f5d`. |

```typescript
await map.addLayer({
  id: 'terrain-example',
  type: 'terrain',
  data: '/example-data/alps-dem.tif',
  image: '/example-data/alps-relief.png',
});
```

### `terrain-tile`

`TerrainTileLayerConfig` renders XYZ terrain meshes in the built-in Globe and Web Mercator views.

| Field | Constraints and default |
| --- | --- |
| `data` | Required. Terrarium PNG URL template with `{z}`, `{x}`, and `{y}`. |
| `image` | Optional imagery URL template in the same XYZ grid. |
| `maxTileZoom` | Highest tile level supported by both sources. Defaults to 15. |
| `elevationScale` | Elevation multiplier. Defaults to 1. |
| `fill` | Color without imagery. Defaults to `#6c9f5d`. |
| `depthWrite` | Defaults to `true`. Set to `false` to draw later layers over the terrain. |
| `centerOnTerrain` | Defaults to `false`. Use the elevation of the rendered terrain at the camera center as the vertical reference. |

After adding the layer, call `layer.setElevationScale(scale)` to change the elevation multiplier in place. Set it to 0 to keep the imagery flat.

`layer.queryElevation([longitude, latitude])` returns the raw elevation in meters from the currently rendered mesh, or `null` when no rendered tile covers the position. It does not apply the multiplier or vertical reference, and it does not request tiles.

### `model`

`ModelLayerConfig`

| Field | Constraints and default |
| --- | --- |
| `data` | Required. A glTF or GLB URL, or `ModelData` with `primitives` containing `positions` and optional `indices` and `color`. |
| `coordinates` | Required. `[longitude, latitude, altitude?]` with altitude in meters. |
| `scale` | Defaults to 1 meter per model unit. Can specify XYZ values. |
| `rotation` | Rotation in degrees on the model’s XYZ axes. Defaults to zero. |
| `tint` | Multiplicative tint. Defaults to white. |
| `animation` | Loops a named glTF animation. |

```typescript
await map.addLayer({
  id: 'model-example',
  type: 'model',
  data: '/example-data/airplane.glb',
  coordinates: [120.148, 30.249],
});
```

### `point-cloud`

`PointCloudLayerConfig`

| Field | Constraints and default |
| --- | --- |
| `data` | Required. A PLY, LAS, or LAZ URL, or `PointCloudData`. In-memory `positions` are east, north, and up coordinates in meters. Optional `colors` are RGB or RGBA bytes per point. |
| `coordinates` | Required. `[longitude, latitude, altitude?]` of the local origin. |
| `pointDiameter` | Point diameter. Defaults to 2 CSS pixels. |
| `fill` | Fallback when per-point colors are absent. Defaults to `#61dafb`. |
| `lod` | Draws fewer points at a distance. Defaults to `false`. |

```typescript
await map.addLayer({
  id: 'point-cloud-example',
  type: 'point-cloud',
  data: '/example-data/alps-cloud.ply',
  coordinates: [6.855, 45.828],
});
```

## Trips and wind

See the [trips and wind guide](/documentation/layers/animation/).

### `trips`

`TripsLayerConfig`

| Field | Constraints and default |
| --- | --- |
| `data` | Required. `LineString`. |
| `timestamps` | Defaults to an increasing `timestamps` array with one value per coordinate. |
| `strokeWidth` | Line width. Defaults to 2 CSS pixels. |
| `stroke` | Line color. Defaults to `#47a3ff`. |
| `trailDuration` | Trail duration in timestamp units. Defaults to 20% of the total duration. |
| `speed` | Timestamp units advanced per second. Defaults to 1. |
| `currentTime` | Freezes at the specified time. Omit to loop playback. |

```typescript
await map.addLayer({
  id: 'trips-example',
  type: 'trips',
  data: '/example-data/nyc-trips.geojson',
  speed: 2,
});
```

### `wind`

`WindLayerConfig`

| Field | Constraints and default |
| --- | --- |
| `data` | Required. `Point` samples on a longitude/latitude grid. |
| `u` | Eastward wind in m/s. Defaults to property `u`. |
| `v` | Northward wind in m/s. Defaults to property `v`. |
| `strokeWidth` | Particle width. Defaults to 2 CSS pixels. |
| `stroke` | Particle color. Defaults to `#47a3ff`. |
| `speedFactor` | Simulation time multiplier. Defaults to 10000. |
| `trailLengthPixels` | Particle trail length. Defaults to 12 CSS pixels. |
| `particleCount` | Particle count. Defaults to 1200. |

```typescript
await map.addLayer({
  id: 'wind-example',
  type: 'wind',
  data: '/example-data/wind-pacific.geojson',
  particleCount: 800,
});
```
