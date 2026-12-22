# Layer overview

Compare the 22 built-in L7 layer types, from points and heatmaps to vector tiles and terrain. Pick a layer based on what you want to draw.

## Choose a layer

| Layer | What it draws | When to use it |
| --- | --- | --- |
| [`point`](/documentation/layers/configuration/#point) | Screen-sized markers | Store locations, stops, or observations |
| [`line`](/documentation/layers/configuration/#line) | Solid or dashed paths | Roads, rivers, or routes along known waypoints |
| [`arc`](/documentation/layers/configuration/#arc) | Great-circle arcs with optional height | Flights or flows between distant places |
| [`polygon`](/documentation/layers/configuration/#polygon) | Filled or extruded areas | Administrative boundaries, land use, or building footprints |
| [`s2`](/documentation/layers/configuration/#s2) | Cells from precomputed S2 IDs | Style spatial indexes for service regions or geofences |
| [`icon`](/documentation/layers/configuration/#icon) | Image symbols at points | Differentiate categories such as amenities or transit stops |
| [`text`](/documentation/layers/configuration/#text) | Labels on points or paths | Label places or roads and avoid overlapping text |
| [`mask`](/documentation/layers/configuration/#mask) | Clipped layers or a shaded outside region | Isolate a study area or highlight a selected region |
| [`heatmap`](/documentation/layers/configuration/#heatmap) | A smooth density surface | Spot clusters of activity without individual markers |
| [`grid`](/documentation/layers/configuration/#grid) | Square cells with point totals or weights | Compare counts or weights across a rectangular grid |
| [`hexagon`](/documentation/layers/configuration/#hexagon) | Hexagonal cells with point totals or weights | Compare spatial aggregates in a hexagon grid |
| [`cluster`](/documentation/layers/configuration/#cluster) | Zoom-dependent groups of nearby points | Keep dense point maps legible while zooming |
| [`bitmap`](/documentation/layers/configuration/#bitmap) | One georeferenced image | Place a floor plan, scanned map, or single image |
| [`raster-tile`](/documentation/layers/configuration/#raster-tile) | XYZ raster imagery | Load large imagery or thematic rasters tile by tile |
| [`mvt`](/documentation/layers/configuration/#mvt) | Points, lines, and polygons from vector tiles | Style or pick features from large tiled datasets |
| [`cog`](/documentation/layers/configuration/#cog) | COG imagery and raster band results | Display remote sensing imagery or query pixel values |
| [`column`](/documentation/layers/configuration/#column) | 3D columns at point locations | Compare quantities using column heights |
| [`terrain`](/documentation/layers/configuration/#terrain) | Terrain from one elevation dataset | Render relief from a local elevation grid or DEM file |
| [`terrain-tile`](/documentation/layers/configuration/#terrain-tile) | Terrain assembled from elevation tiles | Browse wide-area terrain across zoom levels |
| [`model`](/documentation/layers/configuration/#model) | 3D models at map locations | Place buildings, vehicles, or glTF assets |
| [`point-cloud`](/documentation/layers/configuration/#point-cloud) | Individual 3D samples | View LiDAR surveys or scans without meshing |
| [`trips`](/documentation/layers/configuration/#trips) | Moving trails along timestamped paths | Replay vehicle journeys or other timed tracks |
| [`wind`](/documentation/layers/configuration/#wind) | Particles moving through a wind field | Show wind direction and speed across an area |

## Work with layers

With `map` from the [quick start](/documentation/quickstart/), use `map.addLayer({ id, type, ...options })` to draw a point at West Lake. Each layer needs a unique `id` within the map.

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

- [Layer configuration](/documentation/layers/configuration/): minimal examples, complete options, and specialized methods for every built-in layer.
- [Map methods for layers](/documentation/map/#map-methods-for-layers): add, look up, update, pick, and remove layers.
- [Data-driven styling](/documentation/layers/style/): map data fields to visual properties.
- [Picking and layer interaction](/documentation/advanced/picking/): respond to pointer hits on features.
- [Serializable layer configurations](/documentation/advanced/layer-spec/): save and restore a layer as JSON.
