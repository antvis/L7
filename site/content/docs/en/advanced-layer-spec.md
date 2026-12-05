# Serializable layer configurations

Use `LayerSpec` for a layer configuration that can be written to JSON, for example when saving user settings, loading a configuration from a server, or sharing a view.

## Save and restore a layer

Save this object as `places.json`. `data` points to a GeoJSON file served by your app, and `getFillColor` uses a [field mapping](/documentation/layers/style/).

```json
{
  "id": "saved-places",
  "type": "point",
  "data": "/places.geojson",
  "getRadius": 8,
  "getFillColor": {
    "field": "category",
    "scale": {
      "type": "ordinal",
      "domain": ["park", "station"],
      "range": ["#298d68", "#1677ff"]
    },
    "fallback": "#778899"
  }
}
```

```typescript
import type { LayerSpec } from '@antv/l7';

const response = await fetch('/places.json');
if (!response.ok) throw new Error('Could not load the layer configuration');

const spec: LayerSpec = await response.json();
await map.addLayer(spec);
```

`LayerSpec` is a TypeScript type. The annotation does not validate JSON at runtime. For external input, check `id`, `type`, and the fields required by that layer before adding it. `LAYER_TYPES` lists the types supported by L7.

## Choose LayerSpec or LayerConfig

| Situation | Use |
| --- | --- |
| Write a configuration to JSON | Use `LayerSpec` with constants or `{ field, scale, fallback }` and GeoJSON provided as a URL or inline JSON. |
| Use functions, callbacks, or in-memory input | Use `LayerConfig` for options such as `onClick`, style functions, `DataTable`, `Uint8Array`, and decoded imagery. |
| Save a configuration and handle events | Save a `LayerSpec` and supply [picking callbacks](/documentation/advanced/picking/) in your app after reading it. |

A `LayerSpec` stores one layer. An application can store its [`CameraState`](/api/map/) separately and restore the map and layers in sequence. If you need to manage your own GPU resources, implement the [`Layer` interface](/api/layers/) and use `map.addLayer(instance)` to add it to the same render loop.
