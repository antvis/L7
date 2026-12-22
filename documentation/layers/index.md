# Layer overview

Compare the 22 built-in L7 layer types, from points and heatmaps to vector tiles and terrain. Pick a layer based on what you want to draw.

## Choose a layer

| Layer | What it draws | When to use it |
| --- | --- | --- |
| [`point`](https://l7.antv.vision/documentation/layers/configuration/index.md#point) | Screen-sized markers | Store locations, stops, or observations |
| [`line`](https://l7.antv.vision/documentation/layers/configuration/index.md#line) | Solid or dashed paths | Roads, rivers, or routes along known waypoints |
| [`arc`](https://l7.antv.vision/documentation/layers/configuration/index.md#arc) | Great-circle arcs with optional height | Flights or flows between distant places |
| [`polygon`](https://l7.antv.vision/documentation/layers/configuration/index.md#polygon) | Filled or extruded areas | Administrative boundaries, land use, or building footprints |
| [`s2`](https://l7.antv.vision/documentation/layers/configuration/index.md#s2) | Cells from precomputed S2 IDs | Style spatial indexes for service regions or geofences |
| [`icon`](https://l7.antv.vision/documentation/layers/configuration/index.md#icon) | Image symbols at points | Differentiate categories such as amenities or transit stops |
| [`text`](https://l7.antv.vision/documentation/layers/configuration/index.md#text) | Labels on points or paths | Label places or roads and avoid overlapping text |
| [`mask`](https://l7.antv.vision/documentation/layers/configuration/index.md#mask) | Clipped layers or a shaded outside region | Isolate a study area or highlight a selected region |
| [`heatmap`](https://l7.antv.vision/documentation/layers/configuration/index.md#heatmap) | A smooth density surface | Spot clusters of activity without individual markers |
| [`grid`](https://l7.antv.vision/documentation/layers/configuration/index.md#grid) | Square cells with point totals or weights | Compare counts or weights across a rectangular grid |
| [`hexagon`](https://l7.antv.vision/documentation/layers/configuration/index.md#hexagon) | Hexagonal cells with point totals or weights | Compare spatial aggregates in a hexagon grid |
| [`cluster`](https://l7.antv.vision/documentation/layers/configuration/index.md#cluster) | Zoom-dependent groups of nearby points | Keep dense point maps legible while zooming |
| [`bitmap`](https://l7.antv.vision/documentation/layers/configuration/index.md#bitmap) | One georeferenced image | Place a floor plan, scanned map, or single image |
| [`raster-tile`](https://l7.antv.vision/documentation/layers/configuration/index.md#raster-tile) | XYZ raster imagery | Load large imagery or thematic rasters tile by tile |
| [`mvt`](https://l7.antv.vision/documentation/layers/configuration/index.md#mvt) | Points, lines, and polygons from vector tiles | Style or pick features from large tiled datasets |
| [`cog`](https://l7.antv.vision/documentation/layers/configuration/index.md#cog) | COG imagery and raster band results | Display remote sensing imagery or query pixel values |
| [`column`](https://l7.antv.vision/documentation/layers/configuration/index.md#column) | 3D columns at point locations | Compare quantities using column heights |
| [`terrain`](https://l7.antv.vision/documentation/layers/configuration/index.md#terrain) | Terrain from one elevation dataset | Render relief from a local elevation grid or DEM file |
| [`terrain-tile`](https://l7.antv.vision/documentation/layers/configuration/index.md#terrain-tile) | Terrain assembled from elevation tiles | Browse wide-area terrain across zoom levels |
| [`model`](https://l7.antv.vision/documentation/layers/configuration/index.md#model) | 3D models at map locations | Place buildings, vehicles, or glTF assets |
| [`point-cloud`](https://l7.antv.vision/documentation/layers/configuration/index.md#point-cloud) | Individual 3D samples | View LiDAR surveys or scans without meshing |
| [`trips`](https://l7.antv.vision/documentation/layers/configuration/index.md#trips) | Moving trails along timestamped paths | Replay vehicle journeys or other timed tracks |
| [`wind`](https://l7.antv.vision/documentation/layers/configuration/index.md#wind) | Particles moving through a wind field | Show wind direction and speed across an area |

## Work with layers

With `map` from the [quick start](https://l7.antv.vision/documentation/quickstart/index.md), use `map.addLayer({ id, type, ...options })` to draw a point at West Lake. Each layer needs a unique `id` within the map.

```typescript
await map.addLayer({
  id: 'west-lake',
  type: 'point',
  data: {
    type: 'FeatureCollection',
    features: [{
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [120.148, 30.249] },
      properties: {},
    }],
  },
});
```

- [Layer configuration](https://l7.antv.vision/documentation/layers/configuration/index.md): minimal examples, complete options, and specialized methods for every built-in layer.
- [Map methods for layers](https://l7.antv.vision/documentation/map/index.md#map-methods-for-layers): add, look up, update, pick, and remove layers.
- [Data-driven styling](https://l7.antv.vision/documentation/layers/style/index.md): map data fields to visual properties.
- [Picking and layer interaction](https://l7.antv.vision/documentation/advanced/picking/index.md): respond to pointer hits on features.
- [Serializable layer configurations](https://l7.antv.vision/documentation/advanced/layer-spec/index.md): save and restore a layer as JSON.
