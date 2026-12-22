# GeoJSON and tabular data

Load GeoJSON in L7, convert CSV or JSON rows to points, reuse a `DataTable`, and refresh layer data with `map.setData()`.

## API list

| API or input | Usage |
| --- | --- |
| [`addLayer({ data })`](#data) | Adds a layer and supplies its data. |
| [`tableFromGeoJSON`](#tablefromgeojson) | Synchronously builds a reusable `DataTable`. |
| [`setData`](#setdata) | Replaces data on an existing layer. |

## Check coordinates and geometry

For built-in geographic views, use WGS84 decimal degrees ordered `[longitude, latitude]`, for example `[120.148, 30.249]`. For SDK basemaps, match the provider's coordinate system. In `cartesian`, the pair is a local `[x, y]` coordinate. See [Basemaps](https://l7.antv.vision/documentation/basemaps/index.md).

Each feature has `geometry` for its position and shape and `properties` for data such as names, categories, and counts.

| Geometry | Coordinate structure | Common layers |
| --- | --- | --- |
| `Point` | One coordinate pair | `point`, `icon`, `text`, aggregation layers, `column`, `wind` |
| `MultiPoint` | Multiple point coordinates | The same layers as `Point` |
| `LineString` | One path with at least two points | `line`, `arc`, `trips` |
| `MultiLineString` | Multiple paths | `line`, `arc` |
| `Polygon` | An outer ring and optional interior rings for holes | `polygon`, `mask` |
| `MultiPolygon` | Multiple polygons | `polygon`, `mask` |

Supply a `FeatureCollection`. A collection can be empty. Otherwise, use one geometry family: points, lines, or polygons. L7 accepts `Point` with `MultiPoint`, `LineString` with `MultiLineString`, or `Polygon` with `MultiPolygon` without manual conversion. Each `MultiPoint` coordinate becomes a separate point row and inherits the feature ID and properties. For lines and polygons, conversion preserves row order and feature IDs. The first and last coordinates of a polygon ring should match.

## Convert rows to points

If your rows have city names or administrative codes but no coordinates, see the [sample China city coordinates](https://l7.antv.vision/documentation/data/china-city-coordinates/index.md).

After reading rows from JSON or CSV, convert coordinates to finite numbers and put the fields you want to use in `properties`. Use `points` below as the `data` in the [quick start](https://l7.antv.vision/documentation/quickstart/index.md).

```javascript
const rows = [
  { lng: '120.148', lat: '30.249', name: 'West Lake', visits: 82 },
  { lng: '120.169', lat: '30.256', name: 'Hubin', visits: 56 },
];

const points = {
  type: 'FeatureCollection',
  features: rows.map(({ lng, lat, name, visits }) => ({
    type: 'Feature',
    geometry: { type: 'Point', coordinates: [Number(lng), Number(lat)] },
    properties: { name, visits },
  })),
};
```

Use `radius: { field: 'visits' }` to read the raw number, or use [a scale](https://l7.antv.vision/documentation/layers/style/index.md) to map visits to a useful range of pixel sizes.

## Load from a file and refresh data

### `data`

Layers that support GeoJSON take `DataInput`. The examples use `map` from the [quick start](https://l7.antv.vision/documentation/quickstart/index.md) and `points` from the row conversion above.

| Input | Usage |
| --- | --- |
| `FeatureCollection` | Pass the collection directly, including `features: []`. |
| `string` | A GeoJSON URL accessible from the browser. |
| `Uint8Array` | GeoJSON encoded as UTF-8 bytes. |
| `DataTable` | A converted columnar table that can be shared by layers. |

Put a GeoJSON file in the application’s static assets and pass its URL directly.

```javascript
await map.addLayer({ id: 'from-url', type: 'point', data: '/places.geojson' });
```

For an existing collection or byte data, pass the object or `Uint8Array` directly.

```javascript
await map.addLayer({ id: 'from-object', type: 'point', data: points });
const bytes = new TextEncoder().encode(JSON.stringify(points));
await map.addLayer({ id: 'from-bytes', type: 'point', data: bytes });
```

### `tableFromGeoJSON`

`tableFromGeoJSON(collection: FeatureCollection): DataTable` synchronously converts a GeoJSON collection. `length` counts rows, `arrow` is the Apache Arrow table, and `geometryColumn` names the geometry column. An empty collection returns a zero-row table without `geometryColumn`. Share the result between compatible layers.

```javascript
import { tableFromGeoJSON } from '@antv/l7';

const table = tableFromGeoJSON(points);
await map.addLayer({ id: 'from-table', type: 'point', data: table });
```

### `setData`

[`map.setData(id, data)`](https://l7.antv.vision/documentation/map/index.md#setdata) replaces the data on a config-based layer. Pass the filter result even if it is empty: this clears the previous features and keeps the layer configuration. This example uses the quick start’s `places` layer.

```javascript
const filtered = { ...points, features: points.features.filter(f => f.properties.visits >= 60) };
await map.setData('places', filtered);
```

See [data formats](https://l7.antv.vision/documentation/data/index.md) for additional inputs or the [GeoJSON to GeoArrow example](https://l7.antv.vision/examples/geoarrow/index.md) for the full conversion flow.
