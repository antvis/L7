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

Use [Map](https://l7.antv.vision/documentation/map/) to create a map, set the view, and bring your data layers and interactive tools together.

### Basemaps

L7 supports [7+ widely used basemap services and SDKs](https://l7.antv.vision/documentation/basemaps/). Choose a street, satellite, or terrain basemap, or use a built-in view for global routes or indoor floor plans.

> [!WARNING]
> **Basemap compliance in China:** L7 supports AMap, Tianditu, Baidu Maps, and Tencent Maps. Before publishing, check the service terms, attribution, and any applicable map review requirements.

<p>
  <a href="https://l7.antv.vision/examples/camera-globe-cities/"><img src="./site/public/examples/camera-globe-cities.webp" width="360" alt="U.S. state boundaries and city routes on the globe" /></a>
  <a href="https://l7.antv.vision/examples/tianditu-terrain/"><img src="./site/public/examples/tianditu-terrain.webp" width="360" alt="Tianditu terrain basemap with city and mountain labels" /></a>
</p>

### Data

L7 supports [10+ widely used GIS data formats](https://l7.antv.vision/documentation/data/), so you can combine locations, boundaries, satellite imagery, and 3D models on the same map.

- **Vector:** GeoJSON, GeoArrow (`DataTable`), and Mapbox Vector Tiles (MVT/PBF).
- **Imagery and elevation:** PNG, JPEG, XYZ raster tiles, Cloud Optimized GeoTIFF (COG), DEM COG, elevation grids, and Terrarium elevation tiles.
- **3D:** glTF, GLB, PLY, LAS, LAZ, and in-memory meshes and point clouds.

### Spatial analysis

Use [22+ spatial analysis tools](https://l7.antv.vision/documentation/analysis/) to find the nearest station, count events by district, or identify hotspots, then show the results on the map.

### Layers

Choose from [23+ built-in layer types](https://l7.antv.vision/documentation/layers/) to map places, routes, and regions, show distributions with heatmaps, display 3D terrain, replay vehicle trips, or animate wind.

<p>
  <a href="https://l7.antv.vision/examples/scene-nyc-taxi-buildings/"><img src="./site/public/examples/scene-nyc-taxi-buildings.webp" width="360" alt="New York City taxi trips over 3D buildings" /></a>
  <a href="https://l7.antv.vision/examples/scene-typhoon-yagi-replay/"><img src="./site/public/examples/scene-typhoon-yagi-replay.webp" width="360" alt="Replay of Typhoon Yagi's track" /></a>
</p>

### Components

Add [map components](https://l7.antv.vision/documentation/components/) such as zoom controls, scale bars, and popups. Let users draw shapes and measure distances and areas right on the map.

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

Submit a PR to share your project, and we'll recommend standout projects to the AntV community.

## ⚖️ License

[MIT](https://github.com/antvis/L7/blob/master/LICENSE.md)
