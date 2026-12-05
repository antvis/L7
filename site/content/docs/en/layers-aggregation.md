# Spatial aggregation

When points overlap, use a heatmap to see density, a grid or hexagons to compare area statistics, or clusters to merge nearby points as you zoom out.

## Choose an aggregation

| `type` | Output | Common options |
| --- | --- | --- |
| `heatmap` | Continuous density colors | `radiusPixels` defaults to 30 and `getWeight` to 1. Lower `intensity` for very dense data. `colorRange` runs from low to high. |
| `grid` | Fixed square cells | `cellSizeMeters` sets the edge length in Mercator meters, defaulting to 50,000. |
| `hexagon` | Fixed hexagonal cells | `radiusMeters` sets the outer radius in Mercator meters, defaulting to 50,000. |
| `cluster` | Zoom-dependent clusters and individual points | `clusterRadiusPixels` defaults to 40 on a 512-pixel tile grid. `minPoints` defaults to 2. Above `maxZoom`, which defaults to 16, points are shown individually. |

All four take [GeoJSON point data](/documentation/data/). For a city grid, try a cell size of a few hundred or a few thousand meters.

## Style by cell statistics

For `grid` and `hexagon`, `getWeight` reads each original point’s weight, defaulting to 1. `getFillColor` reads aggregated cell properties instead. `count` is the number of points and `weightSum` is their total weight. Both are available when a cell is picked.

```javascript
await map.addLayer({
  id: 'visit-grid',
  type: 'grid',
  data: points,
  cellSizeMeters: 1000,
  getWeight: { field: 'visits', fallback: 0 },
  getFillColor: {
    field: 'weightSum',
    scale: { type: 'threshold', domain: [50, 100], range: ['#deebf7', '#6baed6', '#08519c'] },
  },
  onClick: ({ properties }) => console.log(properties),
});
```

Here `points` comes from [converting rows to GeoJSON](/documentation/data/). In a cluster layer, use `isCluster` and `pointCount` in `getRadius` or `getFillColor` to distinguish groups from individual points. Individual points retain their source properties. A cluster’s `pointCount` is the number of points it contains. See [data-driven styling](/documentation/layers/style/) for other channel forms.

To try a heatmap, open the [city heatmap example](/examples/density/) and experiment with the weights or radius.
