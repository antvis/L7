# GeoJSON and tabular data

Use GeoJSON for places, roads, and boundaries. Each feature has `geometry` for its location and shape and `properties` for fields such as names, categories, and counts.

## Check coordinates and geometry

Geographic coordinates are in WGS84 decimal degrees, ordered `[longitude, latitude]`, for example `[120.148, 30.249]`. In a `simple` view, that pair is a planar `[x, y]` coordinate. See [built-in views](/documentation/basemaps/).

| Geometry | Coordinate structure | Common layers |
| --- | --- | --- |
| `Point` | One coordinate pair | `point`, `icon`, `text`, aggregation layers, `column`, `wind` |
| `LineString` | One path with at least two points | `line`, `arc`, `trips` |
| `MultiLineString` | Multiple paths | `line`, `arc` |
| `Polygon` | An outer ring and optional interior rings for holes | `polygon`, `mask` |
| `MultiPolygon` | Multiple polygons | `polygon`, `mask` |

Supply a nonempty `FeatureCollection` with one geometry type. If your roads mix `LineString` with `MultiLineString`, wrap each single path in a `MultiLineString` with one path. You can do the same for `Polygon` and `MultiPolygon`. Split `MultiPoint` into individual `Point` features and keep the properties you need on each. The first and last coordinates of a polygon ring should match.

## Convert rows to points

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

Use `getRadius: { field: 'visits' }` to read the raw number, or use [a scale](/documentation/layers/style/) to map visits to a useful range of pixel sizes.

## Load from a file and refresh data

Layers that support GeoJSON accept a `FeatureCollection`, a browser-accessible GeoJSON URL, a `Uint8Array` containing UTF-8 GeoJSON, or an L7 `DataTable`. For example, put the file at `public/places.geojson` in a Vite project and use `data: '/places.geojson'`.

Use `tableFromGeoJSON(points)` to prepare an Apache Arrow-backed `DataTable` and share it between layers. To replace the data of an existing point layer, use `await map.setData('places', points)`. If filtering produces zero features, set `visible: false` and show the layer again when you have data.

For large datasets, imagery, or 3D files, see [data formats](/documentation/data/formats/).

The [GeoJSON to GeoArrow example](/examples/geoarrow/) shows how to use the resulting table to size points by a property.
