# Advanced usage

## Picking and feature interaction

- On a supported layer, `onClick` and `onHover` enable picking unless `pickable: false` is explicit. Hover receives `null` when the pointer leaves. The map's `onClick` still fires on empty space with `pickInfo: null`.
- For manual `map.pick`, set `pickable: true` and multiply CSS pixels from `map.project()` by the device pixel ratio. `PickInfo.pixel` is CSS pixels; `x` and `y` are physical pixels. Use `properties` for application data and `featureId` when available. A tile, cluster, or cell's hit index does not identify an original input row.
- For a hover tooltip use the map constructor's `tooltip(info)` callback, return plain text, and return `null` to hide it. For color highlights set `hover` and `selection` on a pickable layer. Selection takes precedence on the same feature; clicking it again or hitting empty space clears it. Use a [popup](components.md) for click-driven details or DOM content.
- `map.setFeatureStates(id, updates)` replaces per-feature overrides on `point`, `line`, `arc`, `polygon`, or `mvt`. Use a JavaScript `globalThis.Map` keyed by feature IDs (not the L7 `Map` constructor), with `{ visible, fill, stroke }` as supported by the layer, or `null` to clear an override. MVT IDs come from the hit result; use `promoteId` when the source requires a stable ID field.

## Save a layer as JSON

Use `LayerSpec` for a JSON-safe layer, with constants or field mappings and serializable inputs such as inline GeoJSON or an asset URL. Use `LayerConfig` for function accessors, event callbacks, `DataTable`, and typed arrays. Validate outside JSON for `id`, `type`, and the required options, then call `map.addLayer(spec)`. Save the camera separately and reattach callbacks in the application.

Sources: [Picking](https://l7.antv.vision/documentation/advanced/picking/index.md), [serializable layers](https://l7.antv.vision/documentation/advanced/layer-spec/index.md).

## Expose map tools with WebMCP

Use `registerWebMCP` from `@antv/l7/webmcp` after adding the layers. Expose only the layer IDs, fields, and edits the application intends to grant, and call the returned disposer before destroying the map. Registration does not provide an assistant. Verify the tools in a supported browser, then test natural language through an agent connected to that map tab. See the [WebMCP guide](https://l7.antv.vision/documentation/advanced/webmcp/index.md) for a runnable setup and test inputs.
