# Spatial analysis

- Use `@antv/l7/analysis` in Node.js or the browser without creating a map. Import a named operator such as `buffer(options)` for a known operation, or use `analyze({ type: 'buffer', ...options })` to select it dynamically. Named exports use camel case (`filterWithin` for `filter-within`). For a plain script tag, load the matching version of `dist/l7-analysis.min.js` and use `L7Analysis`.
- Wrap datasets in `{ data }`: a GeoJSON `FeatureCollection`, a fetchable URL, or UTF-8 `Uint8Array`. Use WGS84 `[longitude, latitude]`, not local XY. Distances and radii use meters; areas use square meters. `bin.size` uses Web Mercator projected meters.
- Both forms return `{ data, summary }`. Read per-feature values from `data.features[i].properties`; `summary.count` is the output feature count, not the input count.

| Task | Named operators |
| --- | --- |
| Measure distance, length, or area; build buffers | `distance`, `length`, `area`, `buffer` |
| Filter points by area, test relationships, join properties, or find a closest point | `filterWithin`, `intersects`, `contains`, `within`, `spatialJoin`, `nearest` |
| Change geometry by clipping, overlaying, or merging | `clip`, `intersection`, `difference`, `union`, `dissolve` |
| Summarize points by area, radius, or cell; assign DBSCAN labels | `summarizeWithin`, `summarizeNearby`, `bin`, `cluster` |
| Estimate point density or values; generate lines from a regular point grid | `density`, `interpolate`, `contour` |

Use `clip` to produce clipped GeoJSON; use the `mask` layer only to hide parts of a visualization. Use analysis `bin` or `cluster` to keep computed results, or rendering layers for on-map aggregation and zoom-dependent clustering. Raster analysis, terrain analysis, and routing are outside this API.

Given a `stations` FeatureCollection, compute a buffer and pass it to a polygon layer only when the user needs a map:

```javascript
import { buffer } from '@antv/l7/analysis';

const { data, summary } = await buffer({ source: { data: stations }, distance: 500 });
// With an existing L7 map:
await map.addLayer({ id: 'station-buffers', type: 'polygon', data });
```

Match the layer to the output geometry (`point`, `line`, or `polygon`); split mixed outputs by geometry family first. Check the count and a representative feature before rendering.

Sources: [Spatial analysis guide](https://l7.antv.vision/documentation/analysis/index.md), [operator parameters and examples](https://l7.antv.vision/documentation/analysis/operators/index.md).
