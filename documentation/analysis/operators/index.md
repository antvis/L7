# Spatial analysis operator API

Look up the options, results, and examples for each L7 spatial operator. To display a result on a map, see the [spatial analysis guide](https://l7.antv.vision/documentation/analysis/index.md).

## Call an operator

Import a named operator from `@antv/l7/analysis`. To select an operator dynamically, use `analyze(spec: AnalysisSpec): Promise<AnalysisResult>` and set `spec.type` to the corresponding section title. Named calls omit `type`.

Each dataset parameter takes an `AnalysisInput`: `{ data }` wrapping a GeoJSON `FeatureCollection`, a URL, or a UTF-8 `Uint8Array`. Results contain `data` (the output collection) and `summary` (including the output feature `count`). Feature properties described below are in `data.features[i].properties`.

## Sample data

This block prepares synthetic GeoJSON; it does not run any analysis. To run an example that uses `sites`, `road`, or the other variables below, put this block and the operator snippet in the same JavaScript module. No map or network requests are needed.

- `sites` contains four sample points with a `value` property. `centers` contains one point for nearby queries or estimates.
- `west` and `east` are two overlapping rectangles. `districts` contains both rectangles.
- `road` is a line that crosses both areas.

To analyze your own data, replace the example variables with `{ data: yourGeoJSON }` and skip this setup block.

```javascript
const input = (...features) => ({ data: { type: 'FeatureCollection', features } });
const point = (x, y, properties = {}) => ({
  type: 'Feature', geometry: { type: 'Point', coordinates: [x, y] }, properties,
});
const rectangle = (x0, x1, name) => ({
  type: 'Feature',
  geometry: {
    type: 'Polygon',
    coordinates: [[[x0, -0.001], [x1, -0.001], [x1, 0.003], [x0, 0.003], [x0, -0.001]]],
  },
  properties: { name, region: 'A' },
});
const sites = input(
  point(0, 0, { value: 10 }), point(0.002, 0, { value: 30 }),
  point(0, 0.002, { value: 10 }), point(0.002, 0.002, { value: 30 }),
);
const centers = input(point(0.0005, 0.0005));
const west = input(rectangle(-0.001, 0.0015, 'West'));
const east = input(rectangle(0.0005, 0.003, 'East'));
const districts = input(...west.data.features, ...east.data.features);
const road = input({
  type: 'Feature',
  geometry: { type: 'LineString', coordinates: [[-0.002, 0.001], [0.004, 0.001]] },
  properties: {},
});
```

## Measurements and buffers

Use WGS84 coordinates. Measurements ignore altitude. Distances are in meters and areas in square meters.

### `distance`

Returns the line connecting two points. The distance is in the `distance` property and `summary.distance`.

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `from` | `[longitude, latitude, altitude?]` | - | Required. Start point. |
| `to` | `[longitude, latitude, altitude?]` | - | Required. End point. |

```javascript
import { distance } from '@antv/l7/analysis';

console.log(await distance({ from: [0, 0], to: [0.002, 0] }));
```

### `length`

Measures line lengths or polygon perimeters, including holes. Writes `length` per feature and the total in `summary.length`.

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | Required. Lines or polygons. |

```javascript
import { length } from '@antv/l7/analysis';

console.log(await length({ source: road }));
```

### `area`

Measures each polygon's `area` and returns the total in `summary.area`.

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | Required. Polygons. |

```javascript
import { area } from '@antv/l7/analysis';

console.log(await area({ source: districts }));
```

### `buffer`

Builds a buffer area around each input feature and omits empty results.

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | Required. Points, lines, or polygons. |
| `distance` | `number` | - | Required. Finite distance in meters. A negative value shrinks polygons. |

```javascript
import { buffer } from '@antv/l7/analysis';

console.log(await buffer({ source: sites, distance: 100 }));
```

## Spatial queries and joins

### `filter-within`

Keeps points that fall within at least one polygon, returning each matching point only once.

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `points` | `AnalysisInput` | - | Required. Points to filter. |
| `polygons` | `AnalysisInput` | - | Required. Areas to filter against. |
| `includeBoundary` | `boolean` | `true` | Whether to keep points on polygon boundaries. |

```javascript
import { filterWithin } from '@antv/l7/analysis';

console.log(await filterWithin({ points: sites, polygons: west }));
```

### `intersects`

Adds a boolean `intersects` property to each source feature, true when it touches or overlaps any target.

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | Required. Features to label. |
| `target` | `AnalysisInput` | - | Required. Features to test for intersection. |

```javascript
import { intersects } from '@antv/l7/analysis';

console.log(await intersects({ source: road, target: west }));
```

### `contains`

Adds a boolean `contains` property to each source feature, true when it contains at least one complete target.

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | Required. Features to label. |
| `target` | `AnalysisInput` | - | Required. Features to test as possible contents. |

```javascript
import { contains } from '@antv/l7/analysis';

console.log(await contains({ source: districts, target: sites }));
```

### `within`

Adds a boolean `within` property to each source feature, true when it is within at least one target.

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | Required. Features to label. |
| `target` | `AnalysisInput` | - | Required. Features to test as possible containers. |

```javascript
import { within } from '@antv/l7/analysis';

console.log(await within({ source: sites, target: west }));
```

### `spatial-join`

Adds the first matching target's index (`joinIndex`) and properties (`joined`) to each source feature. Both are `null` when unmatched.

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | Required. Features to retain. |
| `target` | `AnalysisInput` | - | Required. Features whose properties can be joined. |
| `predicate` | `'intersects' \| 'contains' \| 'within'` | `'intersects'` | Relationship from the source to the target. |

```javascript
import { spatialJoin } from '@antv/l7/analysis';

console.log(await spatialJoin({ source: sites, target: west, predicate: 'within' }));
```

### `nearest`

Adds the closest target's `nearestIndex` and `distance` in meters to each source point. Both are `null` when there are no targets.

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | Required. Query points. |
| `target` | `AnalysisInput` | - | Required. Candidate points. |

```javascript
import { nearest } from '@antv/l7/analysis';

console.log(await nearest({ source: centers, target: sites }));
```

## Clipping and overlay

### `clip`

Clips features to the combined mask, preserving source properties.

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | Required. Points, lines, or polygons to clip. |
| `mask` | `AnalysisInput` | - | Required. Polygons that define the clipping area. |

```javascript
import { clip } from '@antv/l7/analysis';

console.log(await clip({ source: road, mask: west }));
```

### `intersection`

Returns the overlap of each source and target pair, with `sourceIndex`, `targetIndex`, and `joined` (the target properties).

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | Required. Source polygons. |
| `target` | `AnalysisInput` | - | Required. Polygons to intersect with the source. |

```javascript
import { intersection } from '@antv/l7/analysis';

console.log(await intersection({ source: west, target: east }));
```

### `difference`

Subtracts the combined target area from each source polygon and omits empty results.

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | Required. Polygons to subtract from. |
| `target` | `AnalysisInput` | - | Required. Polygons to subtract. |

```javascript
import { difference } from '@antv/l7/analysis';

console.log(await difference({ source: west, target: east }));
```

### `union`

Merges all input polygons into one polygon or multipolygon without retaining source properties.

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | Required. Polygons to merge. |

```javascript
import { union } from '@antv/l7/analysis';

console.log(await union({ source: districts }));
```

### `dissolve`

Merges polygons into one feature per group. If given a grouping field, it retains only that property.

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | Required. Polygons to merge. |
| `field` | `string` | - | Grouping property. Omit to merge all polygons as one group. |

```javascript
import { dissolve } from '@antv/l7/analysis';

console.log(await dissolve({ source: districts, field: 'region' }));
```

## Summaries and clustering

`aggregates` is an array of `Aggregate` objects. Use `{ op: 'count', as: 'total' }` to count features, or add `field` to count non-null values of that property. For `sum`, `mean`, `min`, and `max`, specify `field` and `as`. Numeric operations skip nonnumeric values. For empty groups, `count` and `sum` are `0`, and `mean`, `min`, and `max` are `null`.

### `summarize-within`

Adds point statistics to each polygon's properties. Overlapping polygons are summarized separately.

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `points` | `AnalysisInput` | - | Required. Points to summarize. |
| `polygons` | `AnalysisInput` | - | Required. Areas to summarize by. |
| `aggregates` | `readonly Aggregate[]` | - | Required. Statistics to compute. |
| `includeBoundary` | `boolean` | `true` | Whether to include points on polygon boundaries. |

```javascript
import { summarizeWithin } from '@antv/l7/analysis';

console.log(await summarizeWithin({
  points: sites, polygons: districts, aggregates: [{ op: 'count', as: 'total' }],
}));
```

### `summarize-nearby`

Summarizes points at or within the radius of each center, adding the statistics to the center points.

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | Required. Points to summarize. |
| `around` | `AnalysisInput` | - | Required. Center points. |
| `distance` | `number` | - | Required. Finite, nonnegative radius in meters. |
| `aggregates` | `readonly Aggregate[]` | - | Required. Statistics to compute. |

```javascript
import { summarizeNearby } from '@antv/l7/analysis';

console.log(await summarizeNearby({
  source: sites, around: centers, distance: 150,
  aggregates: [{ op: 'count', as: 'total' }],
}));
```

### `bin`

Groups points into cells. Returns occupied cell polygons with `count` and any requested statistics.

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | Required. Points to group. |
| `size` | `number` | - | Required. Positive square side length or hexagon circumradius in Web Mercator meters. |
| `shape` | `'square' \| 'hexagon'` | `'square'` | Cell shape. |
| `aggregates` | `readonly Aggregate[]` | `[]` | Statistics to compute in addition to the point count. |

```javascript
import { bin } from '@antv/l7/analysis';

console.log(await bin({ source: sites, size: 200 }));
```

### `cluster`

Labels points with a DBSCAN `cluster` ID and `dbscan` status. Noise points have a `null` ID, and `summary.clusters` counts clusters.

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | Required. Points to cluster. |
| `distance` | `number` | - | Required. Positive neighborhood radius in meters. |
| `minPoints` | `number` | `3` | Minimum points in a core point's neighborhood. Must be a positive integer. |

```javascript
import { cluster } from '@antv/l7/analysis';

console.log(await cluster({ source: sites, distance: 320 }));
```

## Density, interpolation, and contours

### `density`

Adds `density` at each target point, in points per square kilometer.

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | Required. Points to count. |
| `targets` | `AnalysisInput` | - | Required. Points where density is estimated. |
| `radius` | `number` | - | Required. Positive radius in meters. |

```javascript
import { density } from '@antv/l7/analysis';

console.log(await density({ source: sites, targets: centers, radius: 200 }));
```

### `interpolate`

Adds an inverse-distance-weighted estimate to `field` at each target point. When no numeric samples exist, the value is `null`.

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | Required. Sample points. |
| `targets` | `AnalysisInput` | - | Required. Points where values are estimated. |
| `field` | `string` | - | Required. Numeric property to interpolate. |
| `power` | `number` | `2` | Positive weighting exponent. Higher values favor closer points. |

```javascript
import { interpolate } from '@antv/l7/analysis';

console.log(await interpolate({ source: sites, targets: centers, field: 'value' }));
```

### `contour`

Extracts contour lines from a point grid, writing each line's level to the `field` property.

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `source` | `AnalysisInput` | - | Required. Complete, evenly spaced grid of at least 2 × 2 points. |
| `field` | `string` | - | Required. Numeric property on the grid points. |
| `levels` | `readonly number[]` | - | Required. Contour levels in the same unit as `field`. |

```javascript
import { contour } from '@antv/l7/analysis';

console.log(await contour({ source: sites, field: 'value', levels: [20] }));
```
