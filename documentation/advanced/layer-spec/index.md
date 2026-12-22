# Serializable layer configurations

Use `LayerSpec` for a layer configuration that can be written to JSON, for example when saving user settings, loading a configuration from a server, or sharing a view.

## Save and restore a layer

Save this object as `places.json`. `data` points to a GeoJSON file served by your app, and `fill` uses a [field mapping](https://l7.antv.vision/documentation/layers/style/index.md).

```json
{
  "id": "saved-places",
  "type": "point",
  "data": "/places.geojson",
  "radius": 8,
  "fill": {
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

`LayerSpec` is a TypeScript type. For external JSON, check `id`, `type`, and the fields required by that layer before adding it. See [layer configuration](https://l7.antv.vision/documentation/layers/configuration/index.md) for supported types and fields.

## Choose LayerSpec or LayerConfig

| Situation | Use |
| --- | --- |
| Write a configuration to JSON | Use `LayerSpec` with constants or `{ field, scale, fallback }` and GeoJSON provided as a URL or inline JSON. |
| Use functions, callbacks, or in-memory input | Use `LayerConfig` for options such as `onClick`, style functions, `DataTable`, `Uint8Array`, and decoded imagery. |
| Save a configuration and handle events | Save a `LayerSpec` and supply [picking callbacks](https://l7.antv.vision/documentation/advanced/picking/index.md) in your app after reading it. |
| Save an S2 layer | Use [`S2LayerSpec`](https://l7.antv.vision/documentation/layers/configuration/index.md#s2) with inline rows, a column name for `field`, and string IDs for 64-bit values. |

A `LayerSpec` stores one layer. An application can store its [`CameraState`](https://l7.antv.vision/documentation/map/index.md) separately and restore the map and layers in sequence.
