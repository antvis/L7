**English** | [简体中文](./README.zh-CN.md)

<div align="center">
  <h1>L7, Bring Geospatial Data to Life 🌍</h1>
  <p>A high-performance engine for geospatial visual analytics, built for compliance, simplicity, and clarity.</p>

  <a href="https://github.com/antvis/L7/actions/workflows/build.yml?query=branch%3Av3"><img src="https://github.com/antvis/L7/actions/workflows/build.yml/badge.svg?branch=v3" alt="v3 build status" /></a>
  <a href="https://coveralls.io/github/antvis/L7?branch=v3"><img src="https://coveralls.io/repos/github/antvis/L7/badge.svg?branch=v3" alt="v3 test coverage" /></a>
  <a href="https://www.npmjs.com/package/@antv/l7?activeTab=versions"><img src="https://img.shields.io/npm/v/@antv/l7?style=flat&amp;label=npm%20latest" alt="Latest version on npm" /></a>
  <a href="https://www.npmjs.com/package/@antv/l7"><img src="https://img.shields.io/npm/dm/@antv/l7?style=flat" alt="Monthly npm downloads" /></a>
  <a href="https://github.com/antvis/L7/blob/master/LICENSE.md"><img src="https://img.shields.io/badge/license-MIT-green?style=flat" alt="MIT license" /></a>
  <a href="https://l7.antv.vision/llms.txt"><img src="https://img.shields.io/badge/AI-llms.txt-blue?style=flat" alt="llms.txt documentation index for AI" /></a>
  <a href="https://l7.antv.vision/documentation/skill/"><img src="https://img.shields.io/badge/Agent%20Skill-antv--l7-blue?style=flat" alt="antv-l7 Agent Skill" /></a>
</div>

L7 is AntV’s open-source geospatial visualization engine. Use WebGL 2 to bring vector features, satellite imagery, and 3D data together on a map in the browser.

In L7, L stands for Location and 7 represents the seven continents, reflecting its ability to provide visual analytics for location data around the world.

<p align="center">
  <img src=".github/assets/readme/l7-map.webp" width="100%" alt="Eleven light and dark L7 map examples, including 3D buildings, a 3D aircraft, migration arcs, a heatmap, and wind particles" />
</p>

<p align="center">
  <a href="https://l7.antv.vision/documentation/">Documentation</a> ·
  <a href="https://l7.antv.vision/documentation/advanced/api/">API</a> ·
  <a href="https://l7.antv.vision/examples/">Examples</a> ·
  <a href="https://l7.antv.vision/documentation/skill/">Agent Skill</a> ·
  <a href="https://l7.antv.vision/documentation/advanced/webmcp/">WebMCP</a>
</p>

## ✨ Features

<table width="100%">
  <tr>
    <td width="33%" valign="top">
      <h4>🗺️ Map compliance in China</h4>
      <p>Connect to official map services like AMap and Tianditu to help meet local compliance requirements for projects in China.</p>
      <a href="https://l7.antv.vision/documentation/basemaps/">Explore basemaps and built-in views →</a>
    </td>
    <td width="33%" valign="top">
      <h4>🛰️ Multiple spatial data sources</h4>
      <p>Load GeoJSON and vector or raster tiles, read COG imagery and LiDAR point clouds directly, and combine them on one map.</p>
      <a href="https://l7.antv.vision/documentation/data/">Explore data sources →</a>
    </td>
    <td width="33%" valign="top">
      <h4>🎨 Combine basemaps and layers</h4>
      <p>Choose a street, satellite, or terrain basemap. Overlay points, lines, and polygons, animate wind, or replay vehicle routes.</p>
      <a href="https://l7.antv.vision/documentation/layers/">Explore layers →</a>
    </td>
  </tr>
  <tr>
    <td width="33%" valign="top">
      <h4>📊 Spatial analysis</h4>
      <p>Buffer, clip, and spatially join GeoJSON, or summarize points by area. Display the results on a map.</p>
      <a href="https://l7.antv.vision/documentation/analysis/">Explore spatial analysis →</a>
    </td>
    <td width="33%" valign="top">
      <h4>⛰️ Terrain and 3D data</h4>
      <p>Build terrain from elevation data and drape satellite imagery over it. Place glTF models or display point clouds from laser scans.</p>
      <a href="https://l7.antv.vision/documentation/layers/">Explore 3D layers →</a>
    </td>
    <td width="33%" valign="top">
      <h4>🖱️ Picking and controls</h4>
      <p>Click or hover to read a feature’s attributes and show its name or value in a popup. Add zoom buttons and a scale bar to the map.</p>
      <a href="https://l7.antv.vision/documentation/advanced/picking/">Learn about feature picking →</a>
    </td>
  </tr>
</table>

## 🚀 Quick start

Plot Natural Earth port locations on an OpenFreeMap basemap using MapLibre GL JS.

```js
import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

const map = new Map({
  container: 'map',
  map: (container) => new MapLibreMap({
    container,
    style: 'https://tiles.openfreemap.org/styles/dark',
    center: [14, 48],
    zoom: 3.2,
  }),
});

await map.addLayer({
  id: 'ports',
  type: 'point',
  data: '/example-data/ports.geojson',
  radius: 3.5,
  fill: '#8be1cc',
});
```

## 🤖 Using in AI

> [!TIP]
> L7 has done extensive optimization for AI Agent friendliness and performs excellently in terms of generation accuracy across various tasks. It is highly recommended—install the Skill and use AI to quickly build your own map application.

Install the L7 3.x skill in your project directory.

```sh
npx skills add https://github.com/antvis/L7/tree/v3/skills/antv-l7
```

Try asking your coding agent, “Use `$antv-l7` to plot this GeoJSON and show a popup on click.”

## 📖 Get to know L7

### Map

[`Map`](https://l7.antv.vision/documentation/map/) is the entry point for an L7 map. It initializes the view, manages layers and components, and lets you update data and styles without rebuilding the map. Use `fitBounds` to frame your data, `flyTo` to animate the camera, `pick` to find features under the pointer, and `exportImage` to export a PNG.

### Basemaps

A [basemap](https://l7.antv.vision/documentation/basemaps/) gives your data geographic context, such as streets, satellite imagery, or terrain. L7 supports **7+ widely used basemap services and SDKs** and keeps its layers in sync with the basemap camera. You can also draw a map using a built-in view without a basemap SDK.

> [!WARNING]
> **Basemap compliance in China:** L7 connects to the AMap, Baidu Maps, and Tencent Maps SDKs and supports Tianditu through MapLibre. Projects in China can choose a basemap that meets their requirements and overlay their own data. Integrating a basemap does not make an application compliant on its own. Before publishing, check the service terms, attribution, and any applicable map review requirements.

- **Built-in views:** Web Mercator without a basemap (`none`), a local XY plane for floor plans (`cartesian`), and an interactive globe for global data (`globe`).
- **Other integrations:** MapLibre GL JS, Mapbox GL JS, and Google Maps. You can also use custom XYZ tiles through MapLibre or supply your own `CameraProvider`.

<p>
  <a href="https://l7.antv.vision/examples/camera-globe-cities/"><img src="./site/public/examples/camera-globe-cities.webp" width="360" alt="U.S. state boundaries and city routes on the globe" /></a>
  <a href="https://l7.antv.vision/examples/tianditu-terrain/"><img src="./site/public/examples/tianditu-terrain.webp" width="360" alt="Tianditu terrain basemap with city and mountain labels" /></a>
</p>

### Data

L7 supports [10+ widely used GIS data formats](https://l7.antv.vision/documentation/data/), so you can combine vector features, imagery, elevation, and 3D data on the same map. You can reuse a GeoArrow-backed `DataTable` across layers or load large datasets by tile as the user pans and zooms.

- **Features and vector tiles:** GeoJSON objects, URLs, or UTF-8 bytes; GeoArrow-backed `DataTable`; Mapbox Vector Tiles (MVT/PBF).
- **Imagery and elevation:** Georeferenced PNG/JPEG, XYZ raster tiles, Cloud Optimized GeoTIFF (COG), DEM COG, elevation grids, and Terrarium elevation tiles.
- **3D data:** glTF/GLB models and in-memory meshes, plus PLY/LAS/LAZ files and in-memory point clouds. File parsers for imagery and 3D data can be loaded as needed.

### Spatial analysis

L7 includes [22+ spatial analysis operations](https://l7.antv.vision/documentation/analysis/) for GeoJSON. They run independently of the map in browsers or Node.js, and you can draw their results with the corresponding layers.

- **Measurement and buffers:** Measure distance, length, and area, or build a buffer around a feature.
- **Spatial queries and joins:** Find the nearest point, test containment or intersection, and attach attributes using spatial relationships.
- **Clipping and overlay:** Clip to a boundary, compute intersections and differences, or merge polygons.
- **Statistics and clustering:** Summarize points within an area or radius, aggregate into square or hexagonal bins, and find clusters with DBSCAN.
- **Density, interpolation, and contours:** Estimate point density, interpolate values with inverse distance weighting (IDW), or extract contour lines from a regular grid.

Using the map from Quick start, draw a 25 km buffer around the Port of Rotterdam:

```js
import { buffer } from '@antv/l7/analysis';

const port = {
  type: 'FeatureCollection',
  features: [{
    type: 'Feature',
    geometry: { type: 'Point', coordinates: [4.14, 51.95] },
    properties: {},
  }],
};

const { data } = await buffer({ source: { data: port }, distance: 25_000 });

await map.addLayer({ id: 'port-buffers', type: 'polygon', data, fill: '#13a88c', opacity: 0.35 });
```

### Layers

[Layers](https://l7.antv.vision/documentation/layers/) turn data into marks on the map. L7 has **23+ built-in layer types** that you can combine, style from data fields, and, where supported, make interactive on click or hover.

- **Features and labels:** Points, lines, great-circle arcs, polygons, S2 cells, icons, text, and masks.
- **Aggregation:** Heatmaps, square grids, hexbins, and point clusters that change with zoom.
- **Imagery and tiles:** Georeferenced images, raster tiles, MVT vector tiles, and COG imagery.
- **3D and animation:** Columns, terrain, terrain tiles, models, and point clouds, plus animated trip playback and wind particles.

<p>
  <a href="https://l7.antv.vision/examples/scene-nyc-taxi-buildings/"><img src="./site/public/examples/scene-nyc-taxi-buildings.webp" width="360" alt="New York City taxi trips over 3D buildings" /></a>
  <a href="https://l7.antv.vision/examples/scene-typhoon-yagi-replay/"><img src="./site/public/examples/scene-typhoon-yagi-replay.webp" width="360" alt="Replay of Typhoon Yagi's track" /></a>
</p>

### Components

[Components](https://l7.antv.vision/documentation/components/) add controls and interactive tools to the map. Use `map.addComponent` to add zoom, reset, or custom buttons with `control`, show distances with `scale`, and highlight locations or feature details with `marker` and `popup`. The `draw` component lets users draw and edit shapes, measure distance and area, snap to vertices and edges, undo or redo edits, and export GeoJSON.

<p>
  <a href="https://l7.antv.vision/examples/draw-basic/"><img src="./site/public/examples/draw-basic.webp" width="360" alt="Interactive drawing toolbar with shapes and measurements on the map" /></a>
</p>

## 🧩 Who uses L7?

Share what you've built with L7!

- [PrettyMaps](https://prettymaps.hust.cc/) — An online map-making tool.
- [Imperial China Atlas](https://l7.antv.vision/maps/jiangshan/) — An interactive atlas of historical territories, from the Warring States to the Republic of China era.
- [Dongpo Journey Atlas](https://l7.antv.vision/maps/sushi/) — An interactive map of Su Shi's life and travels, with original texts of selected works.
- [Ant Design Charts](https://github.com/ant-design/ant-design-charts) — A React chart library that uses L7 for maps.
- [DataEase](https://github.com/dataease/dataease) — An open-source BI tool for data analysis and dashboard creation.
- [L7 PowerGrid](https://william-xue.github.io/L7-PowerGrid/) — An interactive map of 10,000 simulated power grid sites and their connections in Guangdong.
- [3D Moon Map](https://moon.hust.cc/) — An interactive 3D moon map built with the L7 3.0 globe, rendering NASA imagery and LOLA elevation data with Apollo and Luna landing sites.

## ⚖️ License

[MIT](https://github.com/antvis/L7/blob/master/LICENSE.md)
