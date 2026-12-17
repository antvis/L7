# Experimental spatial analysis

`@antv/l7/analysis` has one runtime export, `analyze`. It runs without a map in
Node.js or a browser. For classic script tags, use `dist/l7-analysis.min.js`
and call `L7Analysis.analyze`. No renderer or Arrow table is required.

```ts
import { analyze } from '@antv/l7/analysis';

const result = await analyze({
  type: 'buffer',
  source: { data: '/stations.geojson' },
  distance: 500, // meters
});

// result.data is a GeoJSON FeatureCollection.
```

Each input accepts a GeoJSON `FeatureCollection`, an HTTP URL, or UTF-8 bytes.
The output contains `data` (a `FeatureCollection`) and `summary` (at least
the feature count). A homogeneous result can be used as the `data` of a matching
L7 layer. Use longitude/latitude in WGS84; measurements ignore altitude.

| Operation | Output |
| --- | --- |
| `distance`, `length`, `area` | Geodesic length in meters or area in square meters; the measurement is also in `summary`. |
| `buffer` | One area per nonempty point, line, or polygon buffer. |
| `filter-within`, `summarize-within` | Matching points or one row per polygon. Boundary points count by default; overlapping polygons count separately. |
| `summarize-nearby` | One row per center, with statistics inside an inclusive meter radius. |
| `intersects`, `contains`, `within` | One boolean flag per source feature, true if at least one target matches. |
| `spatial-join`, `nearest` | One row per source with the first matching target's properties, or the nearest point's index and meter distance. Unmatched values are null. |
| `clip`, `intersection`, `union`, `difference`, `dissolve` | Point, line, or polygon clipping to a polygon mask; polygon-to-polygon overlay and merging. |
| `bin` | Occupied square or hexagonal polygons and their point statistics. `size` is the side length or circumradius in projected meters. |
| `cluster` | DBSCAN cluster IDs and status per point; noise has a null cluster ID. |
| `density`, `interpolate`, `contour` | Point density per square kilometer at targets, IDW estimates at targets, or isolines over a complete regular point grid. |

For summaries, `count` and `sum` are zero for empty groups, and
`mean`, `min`, and `max` are null. Numeric summaries skip nonnumeric values.
Topology and DBSCAN do not wrap across the antimeridian in this experiment.
Raster, terrain, and routing analysis are out of scope.
