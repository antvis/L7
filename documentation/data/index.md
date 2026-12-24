# Data formats

Choose an L7 layer for GeoJSON, raster or vector tiles, GeoTIFF, elevation grids, glTF models, and point clouds. Find required fields and loader imports.

## Choose a layer by format

| Format | Input | Layer configuration |
| --- | --- | --- |
| [GeoJSON](#geojson) | Points, lines, and polygons | [`point`](https://l7.antv.vision/documentation/layers/configuration/index.md#point) |
| [Bitmap](#bitmap) | PNG, JPEG, and other images | [`bitmap`](https://l7.antv.vision/documentation/layers/configuration/index.md#bitmap) |
| [XYZ](#xyz) | XYZ raster tiles | [`raster-tile`](https://l7.antv.vision/documentation/layers/configuration/index.md#raster-tile) |
| [MVT](#mvt) | MVT vector tiles | [`mvt`](https://l7.antv.vision/documentation/layers/configuration/index.md#mvt) |
| [COG](#cog) | COG imagery aligned with the basemap | [`cog`](https://l7.antv.vision/documentation/layers/configuration/index.md#cog) |
| [DEM](#dem) | Elevation COG or regular elevation grid | [`terrain`](https://l7.antv.vision/documentation/layers/configuration/index.md#terrain) |
| [glTF / GLB](#gltf-glb) | 3D model | [`model`](https://l7.antv.vision/documentation/layers/configuration/index.md#model) |
| [PLY / LAS / LAZ](#ply-las-laz) | Point cloud | [`point-cloud`](https://l7.antv.vision/documentation/layers/configuration/index.md#point-cloud) |

The snippets use `map` from the [quick start](https://l7.antv.vision/documentation/quickstart/index.md). Replace `/tiles/` with your tile service. Use [`fitBounds`](https://l7.antv.vision/documentation/map/index.md#fitbounds) or [`setCenter`](https://l7.antv.vision/documentation/map/index.md#setcenter) to view the loaded data.

### Optional file loaders

Neither the main `@antv/l7` entry nor the standalone UMD bundle (`l7.min.js`) includes specialized file loaders such as `geotiff` and `@loaders.gl/*`. The glTF rendering backend is also outside the main bundle.

The `model` layer always requires its extension, including for in-memory meshes. The other layers below require a loader only for matching file URLs. When using modules, install the listed dependencies and import the matching entry once before adding the layer. With UMD `<script>` tags, load `l7.min.js` first, then the loader file you need, and add the layer afterward. The UMD files are in `dist/` in the `@antv/l7` npm package; use files from the same version.

| Layer `type` | `data` that requires a loader | Module dependencies | Module import | UMD loader file |
| --- | --- | --- | --- | --- |
| [`cog`](https://l7.antv.vision/documentation/layers/configuration/index.md#cog) | COG imagery URL | `geotiff` | `import '@antv/l7/loaders/cog';` | `l7-loaders-cog.min.js` |
| [`terrain`](https://l7.antv.vision/documentation/layers/configuration/index.md#terrain) | DEM COG URL | `geotiff` | `import '@antv/l7/loaders/cog';` | `l7-loaders-cog.min.js` |
| [`model`](https://l7.antv.vision/documentation/layers/configuration/index.md#model) | glTF / GLB URL or in-memory mesh | `@loaders.gl/core`, `@loaders.gl/gltf` | `import '@antv/l7/loaders/model';` | `l7-loaders-model.min.js` |
| [`point-cloud`](https://l7.antv.vision/documentation/layers/configuration/index.md#point-cloud) | PLY / LAS / LAZ URL | `@loaders.gl/core`, `@loaders.gl/las`, `@loaders.gl/ply` | `import '@antv/l7/loaders/point-cloud';` | `l7-loaders-point-cloud.min.js` |

### GeoJSON

`data` accepts a GeoJSON object, URL, UTF-8 bytes, or `DataTable`. Use `point`, `line`, or `polygon` depending on the geometry. Match the input geometry to the layer.

See [supported GeoJSON geometry](https://l7.antv.vision/documentation/data/geojson/index.md#check-coordinates-and-geometry) for mixed single and multi geometries and empty collections.

> L7 does not validate input coordinates. Invalid values such as `NaN` or non-numeric coordinates pass through to rendering and only surface as rendering errors — validate data quality upstream.

```javascript
await map.addLayer({
  id: 'point-data',
  type: 'point',
  data: 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr',
});
```

### Bitmap

`image` is the image URL, and `bounds` is `[west, south, east, north]`. Use named corners to align a rotated image.

```javascript
await map.addLayer({
  id: 'bitmap-data',
  type: 'bitmap',
  image: 'https://mdn.alipayobjects.com/afts/file/LVABTphrpZAAAAAAR5AAAAgAetugAQFr',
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

`data.tiles` is an XYZ PBF URL template. `sourceLayer` selects a layer inside the tile. Pass the same `data` object to multiple drawing layers to share loaded tiles. Use the layer’s `onClick` for interaction.

```javascript
await map.addLayer({
  id: 'mvt-data',
  type: 'mvt',
  data: { tiles: '/tiles/{z}/{x}/{y}.pbf' }, sourceLayer: 'roads',
});
```

### COG

`data` accepts a COG URL, decoded RGBA pixels, or decoded band data. Use the basemap’s longitude/latitude coordinate system for the raster grid. `maxSize` caps the long side of imagery decoded from a URL and defaults to 2048 pixels.

```javascript
await map.addLayer({
  id: 'cog-data',
  type: 'cog',
  data: 'https://mdn.alipayobjects.com/afts/file/6mT-SaNkjVcAAAAAT3AAAAgAetugAQFr',
});
```

### DEM

`data` accepts a WGS84 DEM COG URL or `{ bounds, width, height, elevations }`, with elevations in meters. Use `image` to drape a texture of the same area.

```javascript
await map.addLayer({
  id: 'terrain-data',
  type: 'terrain',
  data: 'https://mdn.alipayobjects.com/afts/file/JaG-Qavs7MkAAAAAS0AAAAgAetugAQFr',
});
```

### glTF / GLB

`data` is a glTF or GLB URL. `coordinates` is `[longitude, latitude, altitude?]`. If a glTF file references external buffers or textures, preserve their relative paths when serving it.

```javascript
await map.addLayer({
  id: 'model-data',
  type: 'model',
  data: 'https://mdn.alipayobjects.com/afts/file/_0KlToIkzzIAAAAAgBAAAAgAetugAQFr',
  coordinates: [120.148, 30.249],
});
```

### PLY / LAS / LAZ

All three file formats use `point-cloud`. `data` is the file URL, and `coordinates` locates the file’s local origin on the map. Use `{ positions, colors? }` for in-memory data.

```javascript
await map.addLayer({
  id: 'point-cloud-data',
  type: 'point-cloud',
  data: 'https://mdn.alipayobjects.com/afts/file/jdYHRrJadRIAAAAARTAAAAgAetugAQFr',
  coordinates: [6.855, 45.828],
});
```

## Make data accessible from the browser

Put local files in your application’s public assets directory. For remote URLs, verify that the server returns the expected content and allows cross-origin reads from your site (CORS). Tile templates need `{z}`, `{x}`, and `{y}`. For partial reads from a remote COG, the file server needs to support HTTP Range requests.

If a GeoJSON file takes too long to download or parse, simplify the geometry, split it by region, or generate MVT tiles on a server. The `mvt` layer reads pre-generated tiles. See [`tableFromGeoJSON`](https://l7.antv.vision/documentation/data/geojson/index.md#tablefromgeojson) for conversion in the browser and [troubleshooting](https://l7.antv.vision/documentation/faq/index.md) for loading problems.
