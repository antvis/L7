# Layers

## Create and update

Use configuration objects and stable, unique IDs. With `map` and `center` from [Map](map.md), add a point:

```typescript
await map.addLayer({
  id: 'places',
  type: 'point',
  data: {
    type: 'FeatureCollection',
    features: [{
      type: 'Feature',
      geometry: { type: 'Point', coordinates: center },
      properties: { name: 'West Lake' },
    }],
  },
  radius: 8,
  fill: '#1677ff',
});
```

- `await map.setData(id, data)` replaces input; `await map.updateLayer(id, patch)` updates options. Patches are shallow, so replace nested values in full. Updates can replace the layer instance; use the returned instance or `getLayer(id)` to read it again. Use `map.removeLayer(id)` to remove it.
- Set `visible`, `opacity`, `zIndex`, and `minVisibleZoom`/`maxVisibleZoom` directly on the config as needed. The second argument to `addLayer` is only for custom `Layer` instances. Higher `zIndex` draws above lower; ties follow add order. Visible zoom limits affect the layer, whereas `minTileZoom`/`maxTileZoom` describe source tile availability.

## Vector layers and labels

Choose one recipe to pass to `await map.addLayer(config)`. `points` and `namedPoints` are GeoJSON Point collections, `paths` contains line features, and `areas` contains polygons. Provide `properties.name` for labels and an accessible image for `markerUrl`.

```typescript
import type { LayerConfig } from '@antv/l7';

const vectorRecipes = {
  point: { id: 'points', type: 'point', data: points, radius: 6, fill: '#1677ff' },
  line: { id: 'routes', type: 'line', data: paths, stroke: '#165dff', strokeWidth: 3 },
  arc: { id: 'arcs', type: 'arc', data: paths, stroke: '#d97706', strokeWidth: 2 },
  polygon: { id: 'areas', type: 'polygon', data: areas, fill: '#228b70', stroke: '#124438', strokeWidth: 1 },
  s2: { id: 'cells', type: 's2', data: [{ token: '80858004', color: '#1677ff' }], field: 'token', fill: { field: 'color' } },
  icon: { id: 'markers', type: 'icon', data: points, iconUrl: markerUrl, height: 24 },
  text: { id: 'labels', type: 'text', data: namedPoints, text: { field: 'name' }, fontSize: 14, offset: [0, -16] },
  mask: { id: 'clip', type: 'mask', data: areas, targetLayerIds: ['routes'], clipMode: 'inside' },
} satisfies Record<string, LayerConfig>;
```

- Use `line` for known paths and `arc` for great-circle connections. Set `arcHeight` to lift the arc in proportion to the great-circle distance.
- Use `s2` for rows with precomputed S2 Cell IDs, not to aggregate points or compute a region covering. `field` is a column name or a runtime `(row, index) => cellId` callback. Strings default to hex tokens; use `idFormat: 'uint64'` for decimal strings. For JSON use a column name, and keep large IDs as strings. Style and pick the rendered cells like `polygon`.
- Use `iconUrl` for both single icons and sprite atlases. Omit `iconMapping` to use the entire image; for an atlas, provide a non-empty `iconMapping` and use `iconKey` to choose a sprite per feature.
- Use `elevation: { field: 'heightMeters', fallback: 0 }` and a pitched camera for extruded polygons such as buildings. For flat polygons, `fillPatternUrl` adds a repeating pattern, with a white default `fill` instead of `#1890ff`.
- A layer matched by several visible masks uses only the one with the lowest `zIndex`; ties go to the first added mask. The `mask` recipe needs the `routes` layer.

## Aggregation and animation

Use Point GeoJSON for `points`, line features with `properties.timestamps` for `tracks`, and a regular grid of Point features with `properties.u` and `properties.v` for `windGrid`.

```typescript
import type { LayerConfig } from '@antv/l7';

const analysisRecipes = {
  heatmap: { id: 'density', type: 'heatmap', data: points, radius: 25 },
  grid: { id: 'counts', type: 'grid', data: points, cellSizeMeters: 10000 },
  hexagon: { id: 'hex-counts', type: 'hexagon', data: points, radius: 5000 },
  cluster: { id: 'clusters', type: 'cluster', data: points, radius: 6, clusterRadius: 45 },
  trips: { id: 'replay', type: 'trips', data: tracks, trailDuration: 30, speed: 2 },
  wind: { id: 'wind', type: 'wind', data: windGrid, particleCount: 600 },
} satisfies Record<string, LayerConfig>;
```

- Use heatmaps for continuous density, grid and hexagon for comparable cells, and cluster for point groups that split as users zoom in. Grid and hexagon `fill` can read `count` or `weightSum`; `weight` reads the source points. Cluster styles can read `isCluster` and `pointCount`.
- For heatmap `colorRamp`, pass at least two evenly spaced colors or `{ position, color }` stops. Positions must increase strictly within `[0, 1]`; they represent density after applying `intensity`, not raw density. Outside the stops, the nearest color applies.
- Heatmap and point (including MVT and cluster points) use CSS pixels for `radius`. Hexagon `radius` uses projected Mercator meters. `clusterRadius` controls grouping on a 512-pixel tile grid, not drawn size.
- Trips require one increasing timestamp per vertex. Normalize tracks to a shared origin. `trailDuration` uses the same units as the timestamps. Update `currentTime` to scrub and set it to `undefined` to resume playback.
- Wind needs at least one complete grid cell and eastward `u` and northward `v` values in m/s. Scattered observations are not a wind grid.

## Imagery, tiles, and 3D

Use the files, tiles, and loader rules in [Data](data.md). `imageBounds` is `[west, south, east, north]`; `anchor` is `[longitude, latitude, altitude?]`. The URL and template names refer to assets the application serves.

```typescript
import type { LayerConfig } from '@antv/l7';

const imageryRecipes = {
  bitmap: { id: 'overlay', type: 'bitmap', image: imageUrl, bounds: imageBounds },
  'raster-tile': { id: 'imagery', type: 'raster-tile', data: rasterTemplate },
  mvt: { id: 'vectors', type: 'mvt', data: { tiles: vectorTemplate }, sourceLayer, line: { stroke: '#186ba8' } },
  cog: { id: 'geotiff', type: 'cog', data: cogUrl },
  column: { id: 'columns', type: 'column', data: points, radius: 200, elevation: 1000 },
  terrain: { id: 'terrain', type: 'terrain', data: demUrl },
  'terrain-tile': { id: 'terrain-tiles', type: 'terrain-tile', data: terrariumTemplate },
  model: { id: 'model', type: 'model', data: modelUrl, coordinates: anchor },
  'point-cloud': { id: 'cloud', type: 'point-cloud', data: cloudUrl, coordinates: anchor, radius: 2 },
} satisfies Record<string, LayerConfig>;
```

Frame image and tile coverage. Add pitch to show relief or columns; column radius and elevation use meters. Point-cloud radius is in CSS pixels. For a point-cloud file the anchor places its XY bounds center and minimum Z; decoded in-memory points are not recentered. Use the return value of `addLayer` for COG `queryPixel` or terrain tile methods such as `queryElevation`.

## Data-driven styling

Use a constant, `{ value }`, a function `({ properties, index }) => value`, or `{ field, scale?, fallback? }` on an option that supports `AccessorValue`. Use a path relative to `feature.properties` for `field`, such as `name` or `stats.count`. Colors accept hex or normalized RGBA tuples. Functions are runtime-only; use constants or mappings when saving [JSON configurations](advanced.md#save-a-layer-as-json).

| Scale | Choose it for |
| --- | --- |
| `identity`, the default | Use the property directly. |
| `linear`, `sqrt`, `log` | Map numbers to continuous values. Specify a domain or infer it. Log requires a positive domain. |
| `quantize` | Divide a numeric span into equal intervals. |
| `threshold` | Use explicit breaks. `domain` must increase strictly; `range` must have one extra value. |
| `ordinal` | Map categories to values. Set the domain explicitly when stable category colors matter. |

For a choropleth, join values to polygons by a stable region ID. Use matching legend breaks and reserve a separate color for missing values. L7 uses `fallback` before `scale.unknown`.

```typescript
await map.updateLayer('areas', {
  fill: {
    field: 'value',
    scale: { type: 'threshold', domain: [20, 50], range: ['#dbeafe', '#60a5fa', '#1d4ed8'] },
    fallback: '#94a3b8',
  },
});
```

Sources: [Layer overview](https://l7.antv.vision/documentation/layers/index.md), [configuration and defaults](https://l7.antv.vision/documentation/layers/configuration/index.md), [data-driven styling](https://l7.antv.vision/documentation/layers/style/index.md).
