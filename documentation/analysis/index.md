# Spatial analysis

Measure, buffer, clip, and summarize GeoJSON with the L7 3.0 spatial analysis API. Run it without a map in the browser or Node.js, or use the results as layer data.

Use `analyze` to select an operator by `type`, or import an operator by name. See the [spatial analysis operator API](https://l7.antv.vision/documentation/analysis/operators/index.md) for both forms and their results.

Try [station buffers](https://l7.antv.vision/examples/analysis-station-buffer/index.md) and [station counts by borough](https://l7.antv.vision/examples/analysis-stations-within/index.md) with New York City transit data.

## Draw a 500-meter buffer

Using `places` and `map` from the [quick start](https://l7.antv.vision/documentation/quickstart/index.md), buffer the West Lake point and display the result as a [polygon layer](https://l7.antv.vision/documentation/layers/configuration/index.md#polygon).

```javascript
import { analyze } from '@antv/l7/analysis';

const { data } = await analyze({
  type: 'buffer',
  source: { data: places },
  distance: 500,
});

await map.addLayer({
  id: 'west-lake-buffer',
  type: 'polygon',
  data,
  fill: '#13a88c',
  opacity: 0.35,
});
```

## Inputs and results

- Wrap each dataset in `{ data }`. Pass a GeoJSON `FeatureCollection`, a fetchable URL, or a UTF-8 `Uint8Array`. Use WGS84 `[longitude, latitude]`; measurements ignore altitude.
- `analyze(spec)` returns `{ data, summary }`. `data` is a `FeatureCollection`, and `summary.count` counts output features. If the output contains only points, lines, or polygons, pass it to the matching layer.
- For a plain `<script>` tag, load `dist/l7-analysis.min.js` from the npm package and call `L7Analysis.analyze` or a named operator such as `L7Analysis.buffer`. The analysis bundle does not need `l7.min.js`.

Topology operations and DBSCAN do not wrap across the antimeridian. Raster and terrain analysis and routing are not supported.

## Operator list

<div class="docs-table docs-operator-list" tabindex="0">
<table>
  <thead>
    <tr><th scope="col">Category</th><th scope="col">Operator</th><th scope="col">Usage and notes</th></tr>
  </thead>
  <tbody>
    <tr><th scope="rowgroup" rowspan="4">Measurements and buffers</th><td><a href="./operators/#distance"><code>distance</code></a></td><td>Measure the distance between two points.</td></tr>
    <tr><td><a href="./operators/#length"><code>length</code></a></td><td>Measure line length or polygon perimeter.</td></tr>
    <tr><td><a href="./operators/#area"><code>area</code></a></td><td>Measure polygon area.</td></tr>
    <tr><td><a href="./operators/#buffer"><code>buffer</code></a></td><td>Build a buffer around features at a given distance.</td></tr>
  </tbody>
  <tbody>
    <tr><th scope="rowgroup" rowspan="6">Spatial queries and joins</th><td><a href="./operators/#filter-within"><code>filter-within</code></a></td><td>Keep points that fall within the given polygons.</td></tr>
    <tr><td><a href="./operators/#intersects"><code>intersects</code></a></td><td>Test whether a source feature touches or overlaps a target.</td></tr>
    <tr><td><a href="./operators/#contains"><code>contains</code></a></td><td>Test whether a source feature contains a target.</td></tr>
    <tr><td><a href="./operators/#within"><code>within</code></a></td><td>Test whether a source feature is within a target.</td></tr>
    <tr><td><a href="./operators/#spatial-join"><code>spatial-join</code></a></td><td>Attach target attributes to source features based on their spatial relationship.</td></tr>
    <tr><td><a href="./operators/#nearest"><code>nearest</code></a></td><td>Find the closest target point and its distance.</td></tr>
  </tbody>
  <tbody>
    <tr><th scope="rowgroup" rowspan="5">Clipping and overlay</th><td><a href="./operators/#clip"><code>clip</code></a></td><td>Clip points, lines, or polygons to a polygon mask.</td></tr>
    <tr><td><a href="./operators/#intersection"><code>intersection</code></a></td><td>Extract the overlap between source and target polygons.</td></tr>
    <tr><td><a href="./operators/#difference"><code>difference</code></a></td><td>Subtract target areas from source polygons.</td></tr>
    <tr><td><a href="./operators/#union"><code>union</code></a></td><td>Merge all input polygons into one feature.</td></tr>
    <tr><td><a href="./operators/#dissolve"><code>dissolve</code></a></td><td>Merge polygons by a shared attribute.</td></tr>
  </tbody>
  <tbody>
    <tr><th scope="rowgroup" rowspan="4">Summaries and clustering</th><td><a href="./operators/#summarize-within"><code>summarize-within</code></a></td><td>Summarize points within each polygon.</td></tr>
    <tr><td><a href="./operators/#summarize-nearby"><code>summarize-nearby</code></a></td><td>Summarize points within a radius of each center.</td></tr>
    <tr><td><a href="./operators/#bin"><code>bin</code></a></td><td>Summarize points in square or hexagonal cells.</td></tr>
    <tr><td><a href="./operators/#cluster"><code>cluster</code></a></td><td>Group points and label noise with DBSCAN.</td></tr>
  </tbody>
  <tbody>
    <tr><th scope="rowgroup" rowspan="3">Density, interpolation, and contours</th><td><a href="./operators/#density"><code>density</code></a></td><td>Estimate points per square kilometer around each target.</td></tr>
    <tr><td><a href="./operators/#interpolate"><code>interpolate</code></a></td><td>Estimate target values by inverse distance weighting.</td></tr>
    <tr><td><a href="./operators/#contour"><code>contour</code></a></td><td>Extract contour lines from a regular point grid.</td></tr>
  </tbody>
</table>
</div>
