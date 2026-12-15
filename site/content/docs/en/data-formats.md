# Data formats

Choose a `map.addLayer` type based on the input format. The sections below show required fields and a minimal example for each format.

## Choose a layer by format

| Format | Input | Layer configuration |
| --- | --- | --- |
| [GeoJSON](#geojson) | Points, lines, and polygons | [`point`](/api/layer-types/#point) |
| [Bitmap](#bitmap) | PNG, JPEG, and other images | [`bitmap`](/api/layer-types/#bitmap) |
| [XYZ](#xyz) | XYZ raster tiles | [`raster-tile`](/api/layer-types/#raster-tile) |
| [MVT](#mvt) | MVT vector tiles | [`mvt`](/api/layer-types/#mvt) |
| [COG](#cog) | WGS84 COG imagery | [`cog`](/api/layer-types/#cog) |
| [DEM](#dem) | Elevation COG or regular elevation grid | [`terrain`](/api/layer-types/#terrain) |
| [glTF / GLB](#gltf-glb) | 3D model | [`model`](/api/layer-types/#model) |
| [PLY / LAS / LAZ](#ply-las-laz) | Point cloud | [`point-cloud`](/api/layer-types/#point-cloud) |

The snippets use `map` from the [quick start](/documentation/quickstart/). Get `/example-data/` assets from the [examples](/examples/) and replace `/tiles/` with your tile service. Use [`fitBounds`](/api/map/#fitbounds) or [`setCenter`](/api/map/#setcenter) to view the loaded data.

### Optional file loaders

L7 separates specialized file loaders such as `geotiff` and `@loaders.gl/*` from layer rendering. Neither the main `@antv/l7` entry nor the standalone UMD bundle (`l7.min.js`) includes these dependencies. This keeps applications that only draw GeoJSON or tiles from downloading parsers they do not use.

The layers below need a loader **only when `data` is a matching file URL**. Decoded inputs do not need a loader. When using modules, import the matching loader entry once before adding the layer. With UMD `<script>` tags, load `l7.min.js` first, then the loader file you need, and add the layer afterward. The UMD files are in `dist/` in the `@antv/l7` npm package; use files from the same version.

| Layer `type` | `data` that requires a loader | Module import | UMD loader file |
| --- | --- | --- | --- |
| [`cog`](/api/layer-types/#cog) | COG imagery URL | `import '@antv/l7/loaders/cog';` | `l7-loaders-cog.min.js` |
| [`terrain`](/api/layer-types/#terrain) | DEM COG URL | `import '@antv/l7/loaders/cog';` | `l7-loaders-cog.min.js` |
| [`model`](/api/layer-types/#model) | glTF / GLB URL | `import '@antv/l7/loaders/model';` | `l7-loaders-model.min.js` |
| [`point-cloud`](/api/layer-types/#point-cloud) | PLY / LAS / LAZ URL | `import '@antv/l7/loaders/point-cloud';` | `l7-loaders-point-cloud.min.js` |

### GeoJSON

`data` accepts a GeoJSON object, URL, UTF-8 bytes, or `DataTable`. Use `point`, `line`, or `polygon` depending on the geometry. Match the input geometry to the layer.

GeoJSON `MultiPoint` expands to one row per coordinate. Each point inherits the feature's ID and properties.

A collection can mix `LineString` with `MultiLineString` or `Polygon` with `MultiPolygon`. Conversion preserves feature order and IDs. Layers such as `line`, `polygon`, `point`, and `text` also accept an empty `FeatureCollection`.

```javascript
await map.addLayer({
  id: 'point-data',
  type: 'point',
  data: '/example-data/cities.geojson',
});
```

### Bitmap

`image` is the image URL, and `bounds` is `[west, south, east, north]`. Use named corners to align a rotated image.

```javascript
await map.addLayer({
  id: 'bitmap-data',
  type: 'bitmap',
  image: '/example-data/alps-relief.png',
  bounds: [6.6796875, 45.583289756, 7.03125, 46.073230625],
});
```

### XYZ

`data` is a URL template with `{z}`, `{x}`, and `{y}`. Use `minTileZoom` and `maxTileZoom` to match the levels available from your tile server.

```javascript
await map.addLayer({
  id: 'raster-tile-data',
  type: 'raster-tile',
  data: '/tiles/{z}/{x}/{y}.png',
});
```

### MVT

`data` is an XYZ PBF URL template. `sourceLayer` selects a layer inside the tile. Use the layer’s `onClick` for interaction.

```javascript
await map.addLayer({
  id: 'mvt-data',
  type: 'mvt',
  data: '/tiles/{z}/{x}/{y}.pbf', sourceLayer: 'roads',
});
```

### COG

`data` accepts a WGS84 COG URL, decoded RGBA pixels, or decoded band data. `maxSize` caps the long side of imagery decoded from a URL and defaults to 2048 pixels.

```javascript
await map.addLayer({
  id: 'cog-data',
  type: 'cog',
  data: '/example-data/alps-relief.tif',
});
```

### DEM

`data` accepts a WGS84 DEM COG URL or `{ bounds, width, height, elevations }`, with elevations in meters. Use `image` to drape a texture of the same area.

```javascript
await map.addLayer({
  id: 'terrain-data',
  type: 'terrain',
  data: '/example-data/alps-dem.tif',
});
```

### glTF / GLB

`data` is a glTF or GLB URL. `coordinates` is `[longitude, latitude, altitude?]`. If a glTF file references external buffers or textures, preserve their relative paths when serving it.

```javascript
await map.addLayer({
  id: 'model-data',
  type: 'model',
  data: '/example-data/airplane.glb', coordinates: [120.148, 30.249],
});
```

### PLY / LAS / LAZ

All three file formats use `point-cloud`. `data` is the file URL, and `coordinates` locates the file’s local origin on the map. Use `{ positions, colors? }` for in-memory data.

```javascript
await map.addLayer({
  id: 'point-cloud-data',
  type: 'point-cloud',
  data: '/example-data/alps-cloud.ply', coordinates: [6.855, 45.828],
});
```

## Make data accessible from the browser

Put local files in your application’s public assets directory. For remote URLs, verify that the server returns the expected content and allows cross-origin reads from your site (CORS). Tile templates need `{z}`, `{x}`, and `{y}`. For partial reads from a remote COG, the file server needs to support HTTP Range requests.

If a GeoJSON file takes too long to download or parse, simplify the geometry, split it by region, or generate MVT tiles on a server. The `mvt` layer reads pre-generated tiles. See [`tableFromGeoJSON`](/api/#tablefromgeojson) for conversion in the browser and [troubleshooting](/documentation/faq/) for loading problems.
