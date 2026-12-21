# WebMCP

WebMCP lets a compatible AI agent operate the map the user already has open. Say, “Color the roads in three speed bands,” and the agent can find the layer, read its field metadata, and apply a style to that same map.

## Connect a map

The page registers tools with `@antv/l7/webmcp`. The browser lets an agent connected to that page discover and call those tools. Registration does not start an MCP server or add a chat box. The application decides which layers, fields, and operations to expose.

Start with `map` from the [quick start](https://l7.antv.vision/documentation/quickstart/index.md), add a sample road, and register the tools:

```typescript
import { registerWebMCP } from '@antv/l7/webmcp';

await map.addLayer({
  id: 'roads',
  type: 'line',
  data: {
    type: 'FeatureCollection',
    features: [{
      type: 'Feature',
      properties: { speed: 24 },
      geometry: { type: 'LineString', coordinates: [[120.14, 30.26], [120.17, 30.27]] },
    }],
  },
  stroke: '#365973',
  strokeWidth: 5,
});
map.fitBounds([[120.135, 30.255], [120.175, 30.275]], { padding: 32 });

const dispose = await registerWebMCP(map, {
  layers: [{
    id: 'roads',
    type: 'line',
    label: 'Roads',
    editable: ['visible', 'stroke'],
    fields: [{ name: 'speed', type: 'number', unit: 'km/h' }],
  }],
});
// When removing the map, call dispose() before map.destroy().
```

This example permits visibility and stroke changes on `roads`, not changes to other layers or their data. `fields` describes the fields the application chooses to expose; it does not discover all fields in the source. Only the latest active registration is kept per `document.modelContext`; calling `dispose()` rejects in-flight async tool calls immediately so stale results are not returned, though already-started host callbacks may still finish. When the browser does not provide `document.modelContext`, registration is a no-op and the map still works.

## Test in Chrome

1. In a Chrome version with WebMCP testing support, enable `chrome://flags/#enable-webmcp-testing` and restart. Open the map on `localhost` or HTTPS.
2. Open **DevTools → Application → WebMCP**. Run `list_layers` with `{}` and check that it lists `roads`.
3. Select `set_layer_style` and run it with the JSON below. The sample road has a speed of 24 km/h, so it should turn red.

```json
{
  "layerId": "roads",
  "property": "stroke",
  "value": {
    "field": "speed",
    "fallback": "#999999",
    "scale": { "type": "threshold", "domain": [30, 50], "range": ["#bb393e", "#b16b16", "#167853"] }
  }
}
```

Entering JSON manually tests the tool itself. If no tools appear, check `document.modelContext` in the console and confirm that the page called `registerWebMCP` and did not already dispose of the tools. See [Chrome's WebMCP debugging guide](https://developer.chrome.com/docs/devtools/agents/webmcp-debugging) for browser setup.

## Let an agent use the map

Connect a WebMCP-capable browser assistant or development tool to the tab with the map. For development, follow the [Chrome DevTools for agents guide](https://developer.chrome.com/docs/devtools/agents/webmcp-debugging). Then try this request in the assistant:

> Find the Roads layer and color it by average speed: red below 30 km/h, orange from 30 to below 50, and green at 50 or above. Leave the other layers unchanged.

The user does not pick a tool or enter JSON. The agent can call `list_layers`, `describe_data`, and `set_layer_style`, then check whether the map changed. A separate chat that is not connected to the map tab cannot discover its tools automatically.

## Tools and permissions

| Category | Tools | Availability |
| --- | --- | --- |
| Map | `get_view`, `set_view` | Read the view. `set_view` is registered only if the camera can be updated. |
| Layers | `list_layers`, `set_layer_visibility`, `set_layer_style` | Limited to exposed layers and properties in `editable`. Styles accept literals and [field mappings](https://l7.antv.vision/documentation/layers/style/index.md). |
| Layers | `set_layer_filter` | The layer provides `setFilter`. `filter: null` clears only the WebMCP display filter. |
| Data | `describe_data`, `query_data` | Describe application-supplied fields. A layer with `query` can return a limited set of authorized records without changing the map. |
| Basemaps | `set_basemap_preset` | The application provides `basemap.presets` and `basemap.setPreset`. |
| Spatial analysis | `run_spatial_analysis` | At least one layer explicitly provides GeoJSON `analysisData`. The tool calls [L7 spatial analysis](https://l7.antv.vision/documentation/analysis/index.md) without reading the map's layer data. |
| Components | `show_popup` | `popupId` points to an existing [Popup](https://l7.antv.vision/documentation/components/configuration/index.md#popup). The tool accepts plain text. |

`analysisData` replaces the `runAnalysis` callback. `buffer` takes a distance in meters and returns `{ data, summary }`; `data` includes buffered geometries and the input feature properties. Only provide data the assistant may read. `count_within` requires `analysisData` on both the point and polygon layers and returns only `{ summary: { count } }`. Each point is counted once, even if it falls within multiple polygons.
