# Data

## GeoJSON and rows

- Use a GeoJSON `FeatureCollection` with one geometry family: points, lines, or polygons. Single and multi geometries of the same family can mix, and `MultiPoint` becomes one row per coordinate. Close polygon rings. Empty collections can clear old features via `map.setData`.
- Built-in geographic views take WGS84 `[longitude, latitude]`; local views take `[x, y]`. Check the source CRS before converting. For CSV or JSON rows, parse finite numeric coordinates, reject missing coordinates instead of coercing them to zero, and put fields used for labels, joins, styles, and interactions in `properties`.
- GeoJSON-backed layers accept a collection, a fetchable URL, UTF-8 `Uint8Array`, or `DataTable`. `tableFromGeoJSON(collection)` converts once for reuse across compatible layers. Add a stable feature `id` if the application needs to track a feature across updates.

## Files and tiles

| Input | What the layer expects |
| --- | --- |
| One image | `bitmap` gets `image` and `[west, south, east, north]` bounds or named corners. |
| XYZ raster tiles | `raster-tile` gets a `{z}/{x}/{y}` URL template. |
| MVT vector tiles | Set `data.tiles` to an XYZ PBF template. Pass the same `data` object to multiple layers to share loaded tiles. Use `sourceLayer` to select the layer inside the tile. |
| COG or DEM | `cog` or `terrain` accepts a WGS84 COG URL or decoded raster or grid data as appropriate. `terrain-tile` takes Terrarium elevation PNG tiles. |
| Mesh or point cloud | `model` accepts glTF or GLB; `point-cloud` accepts PLY, LAS, or LAZ. Put the local origin at `coordinates` and preserve relative paths for external glTF resources. |

Use application-served assets instead of assuming `/example-data/` exists. For remote assets, check HTTP responses and CORS. Remote COG sources should support HTTP Range requests.

For a 2 x 1 root grid with linear longitude and latitude (EPSG:4326), use `tileScheme: 'geodetic'` with a `globe` or `cartesian` view. In `cartesian`, longitude and latitude are used directly as X and Y, without world copies. Keep the default scheme for Web Mercator XYZ sources. See the [Moon example](https://l7.antv.vision/examples/scene-moon/).

### Optional loaders

For the inputs below, install the matching peer dependencies and import the entry once before adding the layer. The model entry also enables rendering, so it is required for in-memory meshes. Other decoded inputs do not need a loader. With the standalone UMD bundle, load the matching script from the same version after `l7.min.js`.

| Input | Peer dependencies | ES module import | UMD script |
| --- | --- | --- | --- |
| COG or DEM COG | `geotiff` | `@antv/l7/loaders/cog` | `l7-loaders-cog.min.js` |
| glTF, GLB, or in-memory mesh | `@loaders.gl/core`, `@loaders.gl/gltf` | `@antv/l7/loaders/model` | `l7-loaders-model.min.js` |
| PLY, LAS, or LAZ | `@loaders.gl/core`, `@loaders.gl/las`, `@loaders.gl/ply` | `@antv/l7/loaders/point-cloud` | `l7-loaders-point-cloud.min.js` |

Sources: [GeoJSON and tabular data](https://l7.antv.vision/documentation/data/geojson/index.md), [data formats](https://l7.antv.vision/documentation/data/index.md).
