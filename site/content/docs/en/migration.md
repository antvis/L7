# Migrate from L7 2.x

L7 3.0 uses `Map` to manage the camera, layers, and components. Start by migrating a point or polygon layer with a small dataset. Confirm rendering and interaction before moving the rest of the map.

## Common changes

| 2.x | 3.0 |
| --- | --- |
| `new Scene({ id, map })` | `new Map({ container, map })`. See the [quick start](/documentation/quickstart/). |
| `scene.on('loaded', callback)` | Await `map.ready` for camera operations. `map.addLayer` and `map.addComponent` already await initialization. |
| `new PointLayer().source(...).shape(...).size(...).color(...)` | `await map.addLayer({ id, type: 'point', data, radius, fill })`. See the [layer catalog](/documentation/layers/) for other geometries and styles. |
| Point clustering with `source(data, { cluster: true })` and `point_count` | Use a [`type: 'cluster'` layer](/documentation/layers/configuration/#cluster), not `type: 'point'` with `cluster: true`. Map `radius` or `fill` to `pointCount`. Unclustered points do not have this generated field, so specify a `fallback`, for example `radius: { field: 'pointCount', fallback: 5 }`. |
| `source(data, { parser: ... })` | Prepare inputs as described in [the data guide](/documentation/data/geojson/). Convert CSV and JSON rows to GeoJSON first. |
| `layer.setData(...)`, `layer.hide()`, `layer.show()` | For configuration-based layers, use `map.setData(id, data)` or `map.updateLayer(id, { visible })`. |
| `layer.on('click', handler)` | Use `onClick` and `onHover` for [picking](/documentation/advanced/picking/). |
| Basemap adapter classes | Pass the SDK instance or a factory as shown in [basemap providers](/documentation/basemaps/). |
| `scene.addPopup(...)`, `scene.addControl(...)` | Use `map.addComponent`. See [map components](/documentation/components/). |
| `scene.addMarker(...)`, `marker.setLnglat(...)` | Add a `type: 'marker'` component and update `coordinates` with `map.updateComponent`. See [Marker configuration](/documentation/components/configuration/#marker). |

Here is the minimal 3.0 version of creating a map and adding points. `points` is a nonempty GeoJSON point collection.

```javascript
import { Map } from '@antv/l7';

const map = new Map({ container: 'map' });
await map.addLayer({ id: 'places', type: 'point', data: points, radius: 5 });
```

## Verify before rolling out

Check container dimensions and the coordinate system first, then compare layer colors, sizes, and opacity. Use `zIndex` to stack layers. Layers with the same value follow their add order. Call `map.destroy()` when the UI component unmounts and manage external basemap instances in your application.

Check the [Map API overview](/documentation/map/#api-overview), [layer options](/documentation/layers/configuration/), and [component configuration](/documentation/components/configuration/) against the methods and options your project uses.
