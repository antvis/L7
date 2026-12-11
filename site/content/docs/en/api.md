# API reference

Import the public API from `@antv/l7`. Each entry shows its signature, return value, and minimal usage.

## Map, layers, and components

| API | Reference |
| --- | --- |
| `Map`, `MapOptions`, `MapInput`, `CameraProvider`, `tdtStyle` | [Map and camera](/api/map/) |
| `addLayer`, `getLayer`, `updateLayer`, `setData`, `removeLayer`, `pick` | [Layer methods](/api/layers/) |
| `*LayerConfig` | [Layer configurations](/api/layer-types/) |
| `addComponent`, `getComponent`, `updateComponent`, `removeComponent` | [Component methods and configurations](/api/components/) |
| `version`, `tableFromGeoJSON` | [Version](#version) and [data conversion](#tablefromgeojson) |

### `version`

`version: string`

Reads the version of the loaded package. Include it when reporting a reproducible issue.

```typescript
import { version } from '@antv/l7';

console.log(version);
```

## Data types

### `tableFromGeoJSON`

`tableFromGeoJSON(collection: FeatureCollection): DataTable`

Synchronously converts a `FeatureCollection` to an Apache Arrow table. A collection with features must use one geometry type. `length` is the row count, `arrow` is the underlying table, and `geometryColumn` names the geometry column. An empty collection returns a zero-row table with no `geometryColumn`. Reuse the same table as `data` for compatible layers.

```typescript
import { tableFromGeoJSON, type FeatureCollection } from '@antv/l7';

const collection: FeatureCollection = {
  type: 'FeatureCollection',
  features: [{ type: 'Feature', geometry: { type: 'Point', coordinates: [120.148, 30.249] } }],
};
const table = tableFromGeoJSON(collection);
console.log(table.length); // 1
```

### `DataInput`

`DataInput` accepts a GeoJSON object, a GeoJSON URL, UTF-8 GeoJSON in a `Uint8Array`, or a `DataTable`. A `FeatureCollection` contains an array of `Feature` objects. `Geometry` supports `Point`, `LineString`, `MultiLineString`, `Polygon`, and `MultiPolygon`. See [layer configurations](/api/layer-types/) for input constraints by layer.

```typescript
import type { DataInput } from '@antv/l7';

const data: DataInput = '/places.geojson';
```
