# GeoJSON and tabular data

Use GeoJSON for places, roads, and boundaries. Each feature has `geometry` for its location and shape and `properties` for fields such as names, categories, and counts.

## API list

| API or input | Usage |
| --- | --- |
| [`addLayer({ data })`](#data) | Adds a layer and supplies its data. |
| [`tableFromGeoJSON`](#tablefromgeojson) | Synchronously builds a reusable `DataTable`. |
| [`setData`](#setdata) | Replaces data on an existing layer. |
| [`updateLayer`](#setdata) | Updates layer options such as visibility. |

## Check coordinates and geometry

Geographic coordinates are in WGS84 decimal degrees, ordered `[longitude, latitude]`, for example `[120.148, 30.249]`. In a `cartesian` view, that pair is a planar `[x, y]` coordinate. See [built-in views](/documentation/basemaps/).

| Geometry | Coordinate structure | Common layers |
| --- | --- | --- |
| `Point` | One coordinate pair | `point`, `icon`, `text`, aggregation layers, `column`, `wind` |
| `LineString` | One path with at least two points | `line`, `arc`, `trips` |
| `MultiLineString` | Multiple paths | `line`, `arc` |
| `Polygon` | An outer ring and optional interior rings for holes | `polygon`, `mask` |
| `MultiPolygon` | Multiple polygons | `polygon`, `mask` |

Supply a `FeatureCollection`. It can be empty; otherwise, use one geometry type per collection. If your roads mix `LineString` with `MultiLineString`, wrap each single path in a `MultiLineString` with one path. You can do the same for `Polygon` and `MultiPolygon`. Split `MultiPoint` into individual `Point` features and keep the properties you need on each. The first and last coordinates of a polygon ring should match.

## Convert rows to points

If your rows have city names or administrative codes but no coordinates, see the [sample China city coordinates](/documentation/data/china-city-coordinates/).

After reading rows from JSON or CSV, convert coordinates to finite numbers and put the fields you want to use in `properties`. Use `points` below as the `data` in the [quick start](/documentation/quickstart/).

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

Use `radius: { field: 'visits' }` to read the raw number, or use [a scale](/documentation/layers/style/) to map visits to a useful range of pixel sizes.

## Load from a file and refresh data

### `data`

Layers that support GeoJSON take `DataInput`. The examples use `map` from the [quick start](/documentation/quickstart/) and `points` from the row conversion above.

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

[`tableFromGeoJSON(collection)`](/api/#tablefromgeojson) synchronously returns an Apache Arrow table. Share it between layers that use the same geometry.

```javascript
import { tableFromGeoJSON } from '@antv/l7';

const table = tableFromGeoJSON(points);
await map.addLayer({ id: 'from-table', type: 'point', data: table });
```

### `setData`

[`map.setData(id, data)`](/api/layers/#setdata) replaces the data on a config-based layer. Pass the filter result even if it is empty: this clears the previous features and keeps the layer configuration. This example uses the quick start’s `places` layer.

```javascript
const filtered = { ...points, features: points.features.filter(f => f.properties.visits >= 60) };
await map.setData('places', filtered);
```

See [data formats](/documentation/data/formats/) for additional inputs or the [GeoJSON to GeoArrow example](/examples/geoarrow/) for the full conversion flow.
