# Data formats

Choose a layer based on the format you have, then supply its `data` or `image` option. `DataInput` is shared by layers that use GeoJSON.

## Choose a layer by format

| Input | Layer | Configuration |
| --- | --- | --- |
| GeoJSON points, lines, or polygons | [Vector layers](/documentation/layers/vector/), [aggregation layers](/documentation/layers/aggregation/), and others | `data: collection` or a GeoJSON URL |
| PNG, JPEG, or other image with known bounds | [`bitmap`](/documentation/layers/imagery/) | `image: '/image.png'` and `bounds` |
| XYZ raster tiles | [`raster-tile`](/documentation/layers/imagery/) | `data: '/tiles/{z}/{x}/{y}.png'` |
| MVT vector tiles | [`mvt`](/documentation/layers/imagery/) | `data: '/tiles/{z}/{x}/{y}.pbf'`, optionally with `sourceLayer` |
| WGS84 COG imagery | [`cog`](/documentation/layers/imagery/) | `data: '/image.tif'` or a decoded RGBA image |
| WGS84 DEM COG or regular elevation grid | [`terrain`](/documentation/layers/3d/) | `data`, optionally with `image` as a texture |
| glTF or GLB | [`model`](/documentation/layers/3d/) | `data` and geographic `coordinates` |
| PLY, LAS, LAZ, or an in-memory point cloud | [`point-cloud`](/documentation/layers/3d/) | `data` and geographic `coordinates` |

If your tiles provide roads or boundaries for the whole map, configure them in the [basemap SDK](/documentation/basemaps/providers/). Use an L7 layer to control opacity and ordering within L7, or to pick features in vector tiles.

## Make data accessible from the browser

Put local files in your application’s public assets directory. For remote URLs, verify that the server returns the expected content and allows cross-origin reads from your site (CORS). Tile templates need `{z}`, `{x}`, and `{y}`. For partial reads from a remote COG, the file server needs to support HTTP Range requests.

If a GeoJSON file takes too long to download or parse, simplify the geometry, split it by region, or generate MVT tiles on a server. The `mvt` layer reads pre-generated tiles. See [`tableFromGeoJSON`](/api/) for conversion in the browser and [troubleshooting](/documentation/faq/) for loading problems.
