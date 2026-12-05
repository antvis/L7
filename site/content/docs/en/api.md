# API reference

Import the L7 3.0 public API from `@antv/l7`. This section lists the core entry points and TypeScript types by use.

## Map, layers, and components

| Task | Main interfaces | Reference |
| --- | --- | --- |
| Create a map and set the view | `Map`, `MapOptions`, `CameraState` | [Map](/api/map/) |
| Connect a basemap or custom camera | `MapInput`, `BasemapFactory`, `CameraProvider`, `tdtStyle` | [Map](/api/map/) |
| Add layers and update data | `Layer`, `LayerConfig`, `LayerUpdate`, `LayerDataInput` | [Layers](/api/layers/) |
| Set styles and pick features | `AccessorValue`, `ChannelSpec`, `ScaleSpec`, `PickInfo` | [Layers](/api/layers/) |
| Add controls, popups, and scale bars | `ControlConfig`, `PopupConfig`, `ScaleConfig` | [Components](/api/components/) |

`version` is the current library version string. `LAYER_TYPES` lists the supported layer `type` values, for example to populate a layer selector.

## Data types

```typescript
import { tableFromGeoJSON } from '@antv/l7';
import type { DataInput, DataTable, FeatureCollection } from '@antv/l7';

const geojson: FeatureCollection = {
  type: 'FeatureCollection',
  features: [{ type: 'Feature', geometry: { type: 'Point', coordinates: [120.148, 30.249] } }],
};
const table: DataTable = tableFromGeoJSON(geojson);
const input: DataInput = table;
```

| API | Purpose |
| --- | --- |
| `FeatureCollection`, `Feature`, `Geometry` | Supported GeoJSON collections, features, and geometries. |
| `DataInput` | GeoJSON collection, GeoJSON URL, UTF-8 GeoJSON bytes, or a `DataTable`. |
| `DataTable` | Read-only `arrow`, optional `geometryColumn`, and row count `length`. |
| `tableFromGeoJSON(collection): DataTable` | Synchronously converts a nonempty collection of one geometry type to a columnar table. |
| `LayerSpec`, `SerializableDataInput` | Types for JSON layer configurations. See [serializable layer configurations](/documentation/advanced/layer-spec/). |

See [`src/index.ts`](https://github.com/antvis/L7/blob/v3/src/index.ts) for all public exports. To get a map running first, see the [quick start](/documentation/quickstart/).
