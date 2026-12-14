# 3D layers

Use columns or extruded polygons to represent values with height. For ground surfaces, real objects, and surveyed points, use terrain, models, or point clouds.

## Columns and extruded polygons

`column` draws a square column at each `Point`. Set `shape: 'cylinder'` for a cylindrical column with a circular base. The base is fixed at `Z=0`, and `elevation` sets the top elevation in meters (default 100). `radius` is the distance from the center of the square base to an edge, in meters (default 50). For example, `radius: 35` gives a 70-by-70-meter base. To extrude a building footprint instead, set `elevation` on a [`polygon`](/documentation/layers/vector/) layer.

```javascript
await map.ready;
map.setPitch(45);
await map.addLayer({
  id: 'visit-columns',
  type: 'column',
  data: points,
  elevation: ({ properties }) => Number(properties.visits) * 5,
  radius: 35,
  fill: '#1677ff',
});
```

The example uses `points` from the [GeoJSON guide](/documentation/data/). Pitching the camera reveals the sides. Choose a height scale that fits your data.

## Terrain

`terrain` accepts a WGS84 elevation COG URL or `{ bounds, width, height, elevations }` as `data`. Supply `elevations` in meters, one row at a time from north to south and west to east within each row. The array has `width * height` values. `elevationScale` defaults to 1. `maxSize` defaults to 128 and caps the long side when sampling a COG.

Before using a DEM COG URL, install `geotiff` and add `import '@antv/l7/loaders/cog';` once in the application entry. In-memory elevation grids do not need it.

Use `image` to drape imagery of the same area, or `fill` for a solid mesh. The texture can be a URL or decoded `{ width, height, pixels }` RGBA data. Ordinary vector overlays keep their own coordinates and heights.

This example uses the Alps DEM and imagery files included with the site.

```javascript
await map.addLayer({
  id: 'alps-dem',
  type: 'terrain',
  data: '/example-data/alps-dem.tif',
  image: '/example-data/alps-relief.png',
});
```

`terrain-tile` loads tiles for the camera in L7's built-in Mercator and Globe views. Use a Terrarium PNG XYZ URL template for `data` and an optional satellite imagery template in the same XYZ grid for `image`. `maxTileZoom` defaults to 15 and is the highest tile level supported by both sources. See [Mont Blanc in 3D with satellite imagery](/examples/terrain-relief-texture/).

Use `layer.projectOnTerrain([longitude, latitude], offset)` to position custom DOM or SVG overlays in CSS pixels relative to the map container. The optional offset adds meters above the rendered surface. The projection uses the rendered elevation scale and vertical reference and returns `null` when no rendered terrain covers the location. The Hangzhou roadbook uses it to position the route and playback marker.

## Models and point clouds

| `type` | Input and location | Display options |
| --- | --- | --- |
| `model` | glTF or GLB URL or a triangle mesh. `coordinates` is `[longitude, latitude, altitude?]`. | `scale` gives meters per model unit, optionally per axis. `rotation` gives local XYZ rotation in degrees. `animation` loops a named clip from the model. |
| `point-cloud` | PLY, LAS, LAZ URL or `{ positions, colors? }`, with the same `coordinates` anchor. | `pointDiameter` is the diameter, defaulting to 2 CSS pixels. `fill` is used when no point colors are provided. `lod: true` draws fewer points at a distance. |

URL file inputs need the matching loader registered in the application entry:

- glTF and GLB: install `@loaders.gl/core` and `@loaders.gl/gltf`, then import `@antv/l7/loaders/model`.
- PLY, LAS, and LAZ: install `@loaders.gl/core`, `@loaders.gl/las`, and `@loaders.gl/ply`, then import `@antv/l7/loaders/point-cloud`.

Triangle meshes and in-memory point clouds do not need these optional dependencies. See [data formats](/documentation/data/formats/) for the complete mapping.

For in-memory point clouds, flatten local east, north, and up meter offsets into XYZ `positions`. Optional `colors` contains per-point RGB or RGBA channels from 0 to 255. When loading a point-cloud file, L7 recenters XY on the file’s bounds and uses the lowest Z as the base. Use the geographic position of that local origin as `coordinates`. See [data formats](/documentation/data/formats/) and the [layer API](/api/layers/) for more about inputs.

```javascript
await map.addLayer({
  id: 'airplane',
  type: 'model',
  data: '/example-data/airplane.glb',
  coordinates: [120.148, 30.249, 200],
});
```
