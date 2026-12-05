# Migrate from L7 2.x

L7 3.0 uses `Map` to manage the camera, layers, and components. Start by migrating a point or polygon layer with a small dataset. Confirm rendering and interaction before moving the rest of the map.

## Common changes

| 2.x | 3.0 |
| --- | --- |
| `new Scene({ id, map })` | `new Map({ container, map })`. See the [quick start](/documentation/quickstart/). |
| `scene.on('loaded', callback)` | Await `map.ready` for camera operations. `map.addLayer` and `map.addComponent` already await initialization. |
| `new PointLayer().source(...).shape(...).size(...).color(...)` | `await map.addLayer({ id, type: 'point', data, getRadius, getFillColor })`. See the [layer catalog](/documentation/layers/) for other geometries and styles. |
| `source(data, { parser: ... })` | Prepare inputs as described in [the data guide](/documentation/data/). Convert CSV and JSON rows to GeoJSON first. |
| `layer.setData(...)`, `layer.hide()`, `layer.show()` | For configuration-based layers, use `map.setData(id, data)` or `map.updateLayer(id, { visible })`. |
| `layer.on('click', handler)` | Use `onClick` and `onHover` for [picking](/documentation/advanced/picking/). |
| Basemap adapter classes | Pass the SDK instance or a factory as shown in [basemap providers](/documentation/basemaps/providers/). |
| `scene.addPopup(...)`, `scene.addControl(...)` | Use `map.addComponent`. See [map components](/documentation/components/). |

## Verify before rolling out

Check container dimensions and the coordinate system first, then compare layer colors, sizes, and opacity. Add layers in display order. Style updates preserve that order. Call `map.destroy()` when the UI component unmounts and manage external basemap instances in your application.

Review your usage of 2.x legends, DOM markers, chainable styles, and layer effects individually. For pages that still depend on them, keep using the [2.x docs](https://l7.antv.antgroup.com/). For migrated code, use the [3.0 public API](/api/) and [layer options](/api/layers/) as your reference.
