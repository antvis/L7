# Data and layers

## Prepare the input

- GeoJSON-backed layers accept a collection object, a fetchable URL, UTF-8 `Uint8Array`, or a `DataTable`. Use `tableFromGeoJSON(collection)` to share parsed data across compatible layers.
- Convert CSV or JSON rows to GeoJSON first. Parse coordinate columns to finite numbers and keep the fields used for labels, styling, and picking in `properties`. Split mixed geometry collections or normalize compatible single and multi geometries. Explode `MultiPoint` into `Point` features and close polygon rings.
- Pass the filtered `FeatureCollection` to `map.setData(id, data)` even if `features` is empty. This clears old features without changing layer visibility. For a large vector dataset, consider simplifying it or serving pre-generated MVT tiles.
- Use real URLs or put local assets in the application's static directory. Paths such as `/example-data/…` belong to the example site until those files are copied into the application. Verify CORS on remote data and HTTP Range support for partial COG reads. [Data formats](https://l7.antv.vision/documentation/data/)

## Register optional file loaders

File parsers are optional peer dependencies. When layer data is one of these file URLs, include the matching install command and side-effect import before `map.addLayer`. Decoded and in-memory inputs do not need them.

| File URL | Install | Import in the application entry |
| --- | --- | --- |
| COG, DEM COG | `npm install geotiff` | `import '@antv/l7/loaders/cog';` |
| glTF, GLB | `npm install @loaders.gl/core @loaders.gl/gltf` | `import '@antv/l7/loaders/model';` |
| PLY, LAS, LAZ | `npm install @loaders.gl/core @loaders.gl/las @loaders.gl/ply` | `import '@antv/l7/loaders/point-cloud';` |

### Plot points from parsed rows

Run this with the `map` from the quick start. The sample rows represent parsed CSV records.

```javascript
const rows = [
  { lng: '120.148', lat: '30.249', name: 'West Lake', visits: '82' },
  { lng: '120.169', lat: '30.256', name: 'Hubin', visits: '56' },
];

const points = {
  type: 'FeatureCollection',
  features: rows.map(({ lng, lat, name, visits }) => ({
    type: 'Feature',
    geometry: { type: 'Point', coordinates: [Number(lng), Number(lat)] },
    properties: { name, visits: Number(visits) },
  })),
};

await map.addLayer({ id: 'visit-points', type: 'point', data: points, radius: 6 });
```

## Match geometry or format to `type`

| `type` | Input and options to check |
| --- | --- |
| `point` | `Point`. Use `radius`, `fill`, and optional [inset strokes](styling-and-interaction.md#style-points-icons-and-labels). |
| `line`, `arc` | `LineString` or `MultiLineString`. Use `strokeWidth` and `stroke`. `arc` joins consecutive points along great circles. For dashes, see [line styling](styling-and-interaction.md#style-dashed-lines). |
| `polygon` | `Polygon` or `MultiPolygon`. Use `fill`. Set `elevation` in meters to extrude the footprint from `Z=0`. Use `extruded: false` for a flat fill. |
| `icon`, `text` | `Point`. Specify `iconUrl` or `iconAtlasUrl` with `iconMapping` for icons, and `text` for labels. See [symbol layout](styling-and-interaction.md#style-points-icons-and-labels). |
| `mask` | `Polygon` or `MultiPolygon`. `targetLayerIds` clips layers by ID with `clipMode: 'inside'` or `'outside'`. Omit `targetLayerIds` for a veil outside the area. |
| `heatmap` | `Point`. Density uses `radiusPixels`, `weight`, and `colorRamp`. |
| `grid`, `hexagon` | `Point`. Fixed cells use `cellSizeMeters` or `radiusMeters` in Mercator meters. `weight` reads input points. The cell's `fill` reads statistics such as `count` and `weightSum`. |
| `cluster` | `Point`. Groups nearby points by zoom. Style using rendered attributes such as `isCluster` and `pointCount`. |
| `bitmap` | One georeferenced image. Pass `image` and `bounds` as `[west, south, east, north]` or named corners. |
| `raster-tile`, `mvt` | XYZ templates in `data` with `{z}`, `{x}`, `{y}`. Use a Web Mercator or built-in globe view. For vector PBF tiles, `sourceLayer` selects the internal layer and `pointFill`, `lineStroke`, and `polygonFill` style the geometries. |
| `cog` | WGS84 COG URL or decoded raster data. Configure `analysis` for band operations. Call `queryPixel([lng, lat])` on the layer returned by `await map.addLayer(config)`. Band indices are zero-based. |
| `column` | `Point`. Square columns start at `Z=0` and end at `elevation` in meters. `radius` is the base center-to-edge distance in meters, not the pixel radius of `point`. |
| `terrain` | WGS84 DEM COG or `{ bounds, width, height, elevations }` in meters. Add `image` for a coextensive texture. |
| `model`, `point-cloud` | glTF/GLB mesh or PLY/LAS/LAZ point cloud URL, or the corresponding in-memory data. Set `coordinates: [lng, lat, altitude?]` to anchor the local origin. |
| `trips` | `LineString` with one increasing timestamp per vertex. Use `properties.timestamps` or `timestamps`. `trailDuration` uses timestamp units, `speed` advances timestamp units per second, and `currentTime` freezes playback at a specified time. |
| `wind` | Gridded `Point` samples with eastward `u` and northward `v` in m/s. Supply at least one grid cell with all four corners and use `u`/`v` for alternate field names. |

Tile `minTileZoom` and `maxTileZoom` describe available tile levels. Use `minVisibleZoom` and `maxVisibleZoom` to control when an entire layer is drawn. For exact options and layer-specific examples, see [Layer configurations](https://l7.antv.vision/documentation/layers/configuration/).

### Use XYZ tiles on a globe

Use the same Web Mercator XYZ URLs for `raster-tile` imagery and `mvt` vector data in both projections. L7 selects tiles for the visible side of the globe and reprojects them; no globe-specific tile service is required. Polar coverage is limited by the tile source. A view zoom below `0` still uses tile level `0` when `minTileZoom` is `0`. To switch the view without re-adding tile layers, use [`setProjection`](map.md#switch-geographic-projections).

### Aggregate points into hexagons

Reuse `points` from the row conversion. Each sample contributes its visit count, and each cell is colored by the sum of those visits.

```javascript
await map.addLayer({
  id: 'visits-by-area',
  type: 'hexagon',
  data: points,
  radiusMeters: 1000,
  weight: { field: 'visits', fallback: 0 },
  fill: {
    field: 'weightSum',
    scale: { type: 'threshold', domain: [50, 75], range: ['#deebf7', '#6baed6', '#08519c'] },
  },
  onClick: ({ properties }) => console.log(properties?.weightSum),
});
```
