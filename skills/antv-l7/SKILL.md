---
name: antv-l7
description: >-
  Build, update, and troubleshoot interactive web maps with AntV L7 3.x (@antv/l7).
  Use when choosing basemaps and projections, preparing GeoJSON or tabular data,
  or visualizing vector tiles, raster imagery, terrain, 3D data, and animated routes.
  Covers data-driven styling, feature picking, popups, map controls, React and Vue
  integration, and saving layer configurations as JSON.
---

# AntV L7 3.x

## Load L7 3.x

L7 3.x is in alpha. To use ES module imports, install the `alpha` tag and use the named `Map` export as shown in the quick start.

```sh
npm install @antv/l7@alpha
```

To load the UMD bundle directly in a browser, place these scripts after the map container. The bundle exposes the same API on `window.L7`.

```html
<script src="https://unpkg.com/@antv/l7@alpha/dist/l7.min.js"></script>
<script type="module">
  const map = new window.L7.Map({ container: 'map' });
  await map.ready;
</script>
```

Optional file parsers are not embedded in the UMD bundle. For npm-based code that passes a COG or DEM COG, glTF or GLB, or PLY, LAS, or LAZ URL to a layer, include the matching optional peer dependencies and side-effect loader import. Standalone UMD applications can use decoded or in-memory inputs instead. Use the mapping in [Data and layers](references/layers.md).

## Choose the view deliberately

- Use a real basemap when the user expects roads, place names, imagery, or geographic context. Prefer the provider the user names and use supplied credentials without repeating them in generated explanations or logs.
- Use `none` for credential-free layer rendering, isolated visual tests, or applications that intentionally provide no geographic background. State that choice when a conventional map was requested or might be expected.
- Use `simple` only for local XY coordinates such as floor plans and diagrams. It is not a substitute for a geographic basemap.
- For a gallery or stress test, vary both basemap styles and L7 layer capabilities. Keep only a small visible page of SDK-backed maps mounted at once and destroy the previous page before mounting the next.

## Start with a visible layer

Mount a browser container with nonzero width and height, for example `<div id="map" style="height: 400px"></div>`. Run this JavaScript module in a WebGL 2-capable browser. The built-in `none` view keeps the example independent of tile servers and credentials.

```javascript
import { Map } from '@antv/l7';

const coordinates = [120.148, 30.249];
const places = {
  type: 'FeatureCollection',
  features: [{
    type: 'Feature',
    geometry: { type: 'Point', coordinates },
    properties: { name: 'West Lake', visits: 82 },
  }],
};
const map = new Map({
  container: 'map',
  map: { type: 'none', center: coordinates, zoom: 12 },
});

await map.addLayer({
  id: 'places', type: 'point', data: places,
  getRadius: 8, getFillColor: '#1677ff',
});
```

- Await layer and component additions and updates. `addLayer` and `addComponent` wait for initialization internally. Use `await map.ready` before camera calls. Destroy the map with `map.destroy()` on unmount.
- Match the layer to its input. For GeoJSON inputs, use a nonempty `FeatureCollection` with one supported geometry type. Coordinates are `[longitude, latitude]` in geographic views and `[x, y]` in `simple`. Use `properties` for fields read by styles and interactions.
- If the map is blank, check container size, WebGL 2, rejected setup or layer promises, and whether the camera covers the data. Then check asset responses and CORS, layer visibility and zoom bounds, and mask or layer order.

## Read only the reference relevant to the task

- Basemap SDKs, coordinate systems, camera, framework lifecycle, and image export. [Map setup](references/map.md)
- Data preparation, layer selection, tiles, imagery, aggregation, 3D, and animation. [Data and layers](references/layers.md)
- Style mappings, layer updates, JSON configuration, and picking. [Styling and interaction](references/styling-and-interaction.md)
- Controls, scale bars, popups, and component updates. [Map components](references/components.md)

For exact option names, use the installed TypeScript declarations. In the L7 repo, see `src/index.ts` for public exports, `src/layer/factory.ts` for layer inputs, and `site/demos/` for runnable code. [API reference](https://l7.antv.vision/api/) · [Live examples](https://l7.antv.vision/examples/)
